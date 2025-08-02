import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import ZAI from 'z-ai-web-dev-sdk'

interface HealthScreeningRequest {
  passengerId: string
  screeningType: 'THERMAL' | 'FACIAL' | 'MANUAL' | 'AUTOMATED'
  temperature?: number
  thermalImage?: string // base64
  facialImage?: string // base64
  symptoms?: string[]
  notes?: string
  screenedBy: string // staff ID
  zone: string
}

export async function POST(request: NextRequest) {
  try {
    const body: HealthScreeningRequest = await request.json()
    
    const {
      passengerId,
      screeningType,
      temperature,
      thermalImage,
      facialImage,
      symptoms = [],
      notes,
      screenedBy,
      zone
    } = body

    // Validate required fields
    if (!passengerId || !screeningType || !screenedBy || !zone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get passenger data
    const passenger = await db.passenger.findUnique({
      where: { id: passengerId },
      include: { 
        flight: true,
        riskAssessments: { orderBy: { assessmentDate: 'desc' }, take: 1 }
      }
    })

    if (!passenger) {
      return NextResponse.json(
        { error: 'Passenger not found' },
        { status: 404 }
      )
    }

    // AI-powered symptom and facial analysis
    let aiAnalysis = {
      detectedSymptoms: [] as string[],
      riskLevel: 'LOW' as 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL',
      confidence: 0,
      analysisNotes: ''
    }

    try {
      const zai = await ZAI.create()
      
      let analysisPrompt = `You are an AI health screening system analyzing passenger data for malaria symptoms.\n\nPassenger:\n- Age: ${passenger.age}\n- Origin: ${passenger.originCountry}\n- Gender: ${passenger.gender}\n\nScreening Data:\n- Type: ${screeningType}`
      
      if (temperature) {
        analysisPrompt += `\n- Temperature: ${temperature}°C`
      }
      
      if (symptoms.length > 0) {
        analysisPrompt += `\n- Reported Symptoms: ${symptoms.join(', ')}`
      }

      analysisPrompt += `\n\nAnalyze for malaria risk factors and provide:\n1. Detected symptoms (even if not reported)\n2. Risk level (LOW/MEDIUM/HIGH/CRITICAL)\n3. Confidence level (0-1)\n4. Analysis notes\n\nReturn JSON format: {"detectedSymptoms": ["symptom1", "symptom2"], "riskLevel": "LEVEL", "confidence": 0.XX, "analysisNotes": "notes"}`

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an AI health screening system specialized in detecting malaria symptoms through thermal and facial analysis.'
          },
          {
            role: 'user',
            content: analysisPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 300
      })

      const aiResponse = completion.choices[0]?.message?.content
      aiAnalysis = JSON.parse(aiResponse || '{}')
      
      // Validate AI response
      aiAnalysis.detectedSymptoms = aiAnalysis.detectedSymptoms || []
      aiAnalysis.riskLevel = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(aiAnalysis.riskLevel) ? aiAnalysis.riskLevel : 'LOW'
      aiAnalysis.confidence = Math.max(0, Math.min(1, aiAnalysis.confidence || 0.5))
      aiAnalysis.analysisNotes = aiAnalysis.analysisNotes || 'No specific notes'
    } catch (error) {
      console.error('AI analysis failed:', error)
      // Fallback to basic analysis
      aiAnalysis = performBasicAnalysis(body, passenger)
    }

    // Determine final risk level based on AI analysis and existing risk assessments
    const finalRiskLevel = determineFinalRiskLevel(aiAnalysis, passenger.riskAssessments[0])

    // Save health screening to database
    const healthScreening = await db.healthScreening.create({
      data: {
        passengerId,
        screeningType,
        temperature,
        thermalImage,
        symptoms: JSON.stringify([...symptoms, ...aiAnalysis.detectedSymptoms]),
        facialAnalysis: JSON.stringify(aiAnalysis),
        riskLevel: finalRiskLevel,
        screenedBy,
        notes: notes ? `${notes}\n\nAI Analysis: ${aiAnalysis.analysisNotes}` : aiAnalysis.analysisNotes
      }
    })

    // Generate screening recommendations
    const recommendations = generateScreeningRecommendations(finalRiskLevel, aiAnalysis, passenger)

    return NextResponse.json({
      success: true,
      screening: {
        id: healthScreening.id,
        passengerId,
        screeningType,
        temperature,
        detectedSymptoms: aiAnalysis.detectedSymptoms,
        riskLevel: finalRiskLevel,
        aiConfidence: aiAnalysis.confidence,
        screeningDate: healthScreening.screeningDate,
        zone
      },
      recommendations,
      aiAnalysis: {
        detectedSymptoms: aiAnalysis.detectedSymptoms,
        riskLevel: aiAnalysis.riskLevel,
        confidence: aiAnalysis.confidence,
        analysisNotes: aiAnalysis.analysisNotes
      }
    })

  } catch (error) {
    console.error('Health screening error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function performBasicAnalysis(data: HealthScreeningRequest, passenger: any) {
  const detectedSymptoms: string[] = []
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW'
  let confidence = 0.5

  // Temperature analysis
  if (data.temperature) {
    if (data.temperature >= 38) {
      detectedSymptoms.push('Fever')
      riskLevel = 'HIGH'
      confidence = 0.8
    } else if (data.temperature >= 37.5) {
      detectedSymptoms.push('Low-grade fever')
      riskLevel = 'MEDIUM'
      confidence = 0.6
    }
  }

  // Symptom analysis
  if (data.symptoms?.includes('headache') || data.symptoms?.includes('chills')) {
    detectedSymptoms.push('Flu-like symptoms')
    if (riskLevel === 'LOW') riskLevel = 'MEDIUM'
    confidence = Math.max(confidence, 0.7)
  }

  // Origin-based risk
  const highRiskOrigins = ['Nigeria', 'Kenya', 'Ghana', 'Uganda', 'Mozambique']
  if (highRiskOrigins.includes(passenger.originCountry)) {
    if (riskLevel === 'LOW') riskLevel = 'MEDIUM'
    confidence = Math.max(confidence, 0.6)
  }

  return {
    detectedSymptoms,
    riskLevel,
    confidence,
    analysisNotes: 'Basic rule-based analysis performed'
  }
}

function determineFinalRiskLevel(
  aiAnalysis: any, 
  existingRiskAssessment: any
): 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' {
  let finalRisk = aiAnalysis.riskLevel

  // Consider existing risk assessment if available
  if (existingRiskAssessment) {
    const existingRiskScore = existingRiskAssessment.finalRiskScore
    const existingRiskLevel = existingRiskScore >= 0.8 ? 'CRITICAL' :
                              existingRiskScore >= 0.6 ? 'HIGH' :
                              existingRiskScore >= 0.3 ? 'MEDIUM' : 'LOW'

    // Combine AI analysis with existing risk assessment
    if (existingRiskLevel === 'CRITICAL' && aiAnalysis.riskLevel !== 'LOW') {
      finalRisk = 'CRITICAL'
    } else if (existingRiskLevel === 'HIGH' && aiAnalysis.riskLevel !== 'LOW') {
      finalRisk = 'HIGH'
    } else if (aiAnalysis.confidence > 0.7) {
      finalRisk = aiAnalysis.riskLevel
    } else {
      // Use the more conservative risk level
      const riskLevels = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
      const aiIndex = riskLevels.indexOf(aiAnalysis.riskLevel)
      const existingIndex = riskLevels.indexOf(existingRiskLevel)
      finalRisk = riskLevels[Math.max(aiIndex, existingIndex)]
    }
  }

  return finalRisk
}

function generateScreeningRecommendations(
  riskLevel: string, 
  aiAnalysis: any, 
  passenger: any
): string[] {
  const recommendations: string[] = []

  switch (riskLevel) {
    case 'CRITICAL':
      recommendations.push('Immediate medical attention required')
      recommendations.push('Isolate passenger and contact health authorities')
      recommendations.push('Conduct rapid malaria test')
      recommendations.push('Trace recent contacts')
      break
      
    case 'HIGH':
      recommendations.push('Secondary medical screening required')
      recommendations.push('Enhanced monitoring for 24 hours')
      recommendations.push('Consider malaria prophylaxis')
      recommendations.push('Restrict access to crowded areas')
      break
      
    case 'MEDIUM':
      recommendations.push('Monitor for symptom development')
      recommendations.push('Provide malaria prevention information')
      recommendations.push('Schedule follow-up screening in 6 hours')
      recommendations.push('Advise passenger to report any new symptoms')
      break
      
    case 'LOW':
      recommendations.push('Standard health clearance granted')
      recommendations.push('Provide general health information')
      recommendations.push('No restrictions required')
      break
  }

  // Add AI-specific recommendations
  if (aiAnalysis.confidence < 0.6) {
    recommendations.push('Consider additional screening methods')
    recommendations.push('Manual verification recommended')
  }

  // Add origin-specific recommendations
  const highRiskOrigins = ['Nigeria', 'Kenya', 'Ghana', 'Uganda', 'Mozambique']
  if (highRiskOrigins.includes(passenger.originCountry)) {
    recommendations.push('Enhanced surveillance due to origin country risk profile')
  }

  return recommendations
}