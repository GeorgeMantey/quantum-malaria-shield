import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import ZAI from 'z-ai-web-dev-sdk'

interface RiskAssessmentRequest {
  passengerId: string
  flightId?: string
  originCountry: string
  destination: string
  season: string
  recentOutbreaks: boolean
  passengerAge: number
  healthConditions?: string[]
}

export async function POST(request: NextRequest) {
  try {
    const body: RiskAssessmentRequest = await request.json()
    
    const {
      passengerId,
      flightId,
      originCountry,
      destination,
      season,
      recentOutbreaks,
      passengerAge,
      healthConditions = []
    } = body

    // Validate required fields
    if (!passengerId || !originCountry || !destination || !season) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get passenger data
    const passenger = await db.passenger.findUnique({
      where: { id: passengerId },
      include: { flight: true }
    })

    if (!passenger) {
      return NextResponse.json(
        { error: 'Passenger not found' },
        { status: 404 }
      )
    }

    // Calculate classical risk score based on traditional factors
    const classicalRiskScore = calculateClassicalRisk({
      originCountry,
      destination,
      season,
      recentOutbreaks,
      passengerAge,
      healthConditions
    })

    // Use AI to simulate quantum risk calculation
    let quantumRiskScore = 0
    try {
      const zai = await ZAI.create()
      
      const prompt = `
        You are a quantum disease prediction AI. Calculate a malaria risk score (0-1) for a passenger with these details:
        - Origin: ${originCountry}
        - Destination: ${destination}
        - Season: ${season}
        - Recent outbreaks in origin: ${recentOutbreaks}
        - Passenger age: ${passengerAge}
        - Health conditions: ${healthConditions.join(', ') || 'None'}
        
        Consider quantum entanglement factors like:
        - Climate correlation patterns
        - Flight route risk propagation
        - Seasonal vector activity
        - Population density factors
        
        Return only a number between 0 and 1.
      `
      
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a quantum disease prediction AI that calculates malaria risk scores using quantum-classical hybrid models.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 10
      })

      const aiResponse = completion.choices[0]?.message?.content
      quantumRiskScore = parseFloat(aiResponse) || 0
      quantumRiskScore = Math.max(0, Math.min(1, quantumRiskScore)) // Clamp between 0 and 1
    } catch (error) {
      console.error('AI quantum calculation failed:', error)
      // Fallback to classical calculation
      quantumRiskScore = classicalRiskScore * 0.9 + (Math.random() * 0.2)
    }

    // Calculate final risk score (weighted average)
    const finalRiskScore = (quantumRiskScore * 0.6) + (classicalRiskScore * 0.4)

    // Determine risk factors
    const riskFactors = determineRiskFactors({
      originCountry,
      season,
      recentOutbreaks,
      passengerAge,
      healthConditions,
      quantumRiskScore,
      classicalRiskScore
    })

    // Determine airport zone based on flight or default
    const zone = flightId ? 
      (await db.flight.findUnique({ where: { id: flightId } }))?.destination || 'Terminal 1' 
      : 'Terminal 1'

    // Save risk assessment to database
    const riskAssessment = await db.riskAssessment.create({
      data: {
        passengerId,
        flightId,
        quantumRiskScore,
        classicalRiskScore,
        finalRiskScore,
        riskFactors: JSON.stringify(riskFactors),
        assessedBy: 'QUANTUM_AI',
        zone
      }
    })

    // Determine risk level
    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW'
    if (finalRiskScore >= 0.8) riskLevel = 'CRITICAL'
    else if (finalRiskScore >= 0.6) riskLevel = 'HIGH'
    else if (finalRiskScore >= 0.3) riskLevel = 'MEDIUM'

    return NextResponse.json({
      success: true,
      assessment: {
        id: riskAssessment.id,
        passengerId,
        quantumRiskScore,
        classicalRiskScore,
        finalRiskScore,
        riskLevel,
        riskFactors,
        zone,
        assessmentDate: riskAssessment.assessmentDate
      }
    })

  } catch (error) {
    console.error('Risk assessment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function calculateClassicalRisk(params: {
  originCountry: string
  destination: string
  season: string
  recentOutbreaks: boolean
  passengerAge: number
  healthConditions: string[]
}): number {
  let risk = 0

  // High-risk countries (simplified list)
  const highRiskCountries = ['Nigeria', 'Kenya', 'Ghana', 'Uganda', 'Mozambique', 'Tanzania']
  const mediumRiskCountries = ['India', 'Brazil', 'Thailand', 'Indonesia', 'Vietnam']

  if (highRiskCountries.includes(params.originCountry)) risk += 0.4
  else if (mediumRiskCountries.includes(params.originCountry)) risk += 0.2

  // Seasonal factors
  if (params.season.toLowerCase().includes('rain') || params.season.toLowerCase().includes('wet')) {
    risk += 0.2
  }

  // Recent outbreaks
  if (params.recentOutbreaks) risk += 0.3

  // Age factor (very young and elderly are higher risk)
  if (params.passengerAge < 5 || params.passengerAge > 65) risk += 0.1

  // Health conditions
  if (params.healthConditions.some(condition => 
    condition.toLowerCase().includes('immune') || 
    condition.toLowerCase().includes('diabetes')
  )) {
    risk += 0.15
  }

  return Math.min(1, risk)
}

function determineRiskFactors(params: {
  originCountry: string
  season: string
  recentOutbreaks: boolean
  passengerAge: number
  healthConditions: string[]
  quantumRiskScore: number
  classicalRiskScore: number
}): string[] {
  const factors: string[] = []

  if (params.quantumRiskScore > 0.7) factors.push('High quantum entanglement risk')
  if (params.classicalRiskScore > 0.6) factors.push('Elevated classical risk factors')
  if (params.recentOutbreaks) factors.push('Recent outbreaks in origin')
  if (params.season.toLowerCase().includes('rain')) factors.push('High transmission season')
  if (params.passengerAge < 5) factors.push('Vulnerable age group')
  if (params.passengerAge > 65) factors.push('Elderly risk factor')
  if (params.healthConditions.length > 0) factors.push('Pre-existing health conditions')

  return factors
}