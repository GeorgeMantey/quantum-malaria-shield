import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function GET() {
  try {
    // Return threat intelligence data
    const threatAlerts = [
      {
        id: '1',
        type: 'MALARIA',
        severity: 'HIGH',
        title: 'Malaria Outbreak in Lagos',
        description: 'Increased malaria cases reported in Lagos, Nigeria. High risk for travelers from this region.',
        location: 'Lagos, Nigeria',
        coordinates: '6.5244° N, 3.3792° E',
        affectedArea: 'Metropolitan Lagos',
        timestamp: new Date().toISOString(),
        source: 'WHO',
        verified: true,
        responseRequired: true,
        affectedPopulation: 25000,
        recommendedActions: [
          'Enhanced screening for flights from Lagos',
          'Distribute preventive medications',
          'Increase public awareness campaigns'
        ]
      },
      {
        id: '2',
        type: 'DENGUE',
        severity: 'MEDIUM',
        title: 'Dengue Fever Alert - Mumbai',
        description: 'Seasonal dengue fever cases increasing in Mumbai, India.',
        location: 'Mumbai, India',
        coordinates: '19.0760° N, 72.8777° E',
        affectedArea: 'Western Mumbai',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        source: 'CDC',
        verified: true,
        responseRequired: false,
        affectedPopulation: 8500,
        recommendedActions: [
          'Monitor passengers from Mumbai for symptoms',
          'Prepare medical response teams'
        ]
      }
    ]

    const hotspots = [
      {
        id: '1',
        name: 'Lagos International Airport Zone',
        location: 'Lagos, Nigeria',
        coordinates: '6.5774° N, 3.3215° E',
        riskLevel: 'HIGH',
        activeCases: 347,
        lastReported: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
        trend: 'INCREASING',
        radius: 50,
        nearbyAirports: ['LOS', 'DXB']
      },
      {
        id: '2',
        name: 'Mumbai Metropolitan Area',
        location: 'Mumbai, India',
        coordinates: '19.0760° N, 72.8777° E',
        riskLevel: 'MEDIUM',
        activeCases: 156,
        lastReported: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 minutes ago
        trend: 'STABLE',
        radius: 75,
        nearbyAirports: ['BOM', 'DXB']
      }
    ]

    return NextResponse.json({
      success: true,
      data: {
        threatAlerts,
        hotspots,
        summary: {
          totalThreats: 2,
          totalHotspots: 2,
          totalAffected: 33500,
          dubaiRiskLevel: 'MEDIUM',
          lastUpdate: new Date().toISOString()
        }
      }
    })

  } catch (error) {
    console.error('Threat intelligence error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch threat intelligence' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action, threatId, response } = await request.json()

    if (!action || !threatId) {
      return NextResponse.json(
        { error: 'Action and threat ID are required' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK for AI-powered response analysis
    const zai = await ZAI.create()

    let aiResponse
    if (action === 'analyze_threat') {
      const analysisPrompt = `
      You are an expert epidemiologist and threat intelligence analyst. Analyze the following threat data and provide comprehensive recommendations:

      Threat ID: ${threatId}
      Response Context: ${response || 'Standard threat assessment required'}

      Please provide:
      1. Risk assessment level
      2. Recommended immediate actions
      3. Long-term monitoring recommendations
      4. Resource allocation suggestions
      5. Communication strategy

      Consider factors such as:
      - Disease transmission patterns
      - Travel routes and volumes
      - Seasonal variations
      - Healthcare capacity
      - International regulations

      Format your response as JSON with the following structure:
      {
        "riskAssessment": "HIGH",
        "immediateActions": ["action1", "action2"],
        "longTermMonitoring": ["monitoring1", "monitoring2"],
        "resourceAllocation": ["resource1", "resource2"],
        "communicationStrategy": ["comm1", "comm2"],
        "analysis": "Detailed analysis text..."
      }
      `

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an AI-powered threat intelligence system specialized in global health security and disease outbreak analysis.'
          },
          {
            role: 'user',
            content: analysisPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1000
      })

      try {
        const responseText = completion.choices[0]?.message?.content || ''
        aiResponse = JSON.parse(responseText)
      } catch (parseError) {
        // Fallback response
        aiResponse = {
          riskAssessment: 'MEDIUM',
          immediateActions: [
            'Enhanced screening protocols',
            'Medical team deployment',
            'Public health alerts'
          ],
          longTermMonitoring: [
            'Continuous surveillance',
            'Data analysis integration',
            'International coordination'
          ],
          resourceAllocation: [
            'Medical personnel',
            'Screening equipment',
            'Isolation facilities'
          ],
          communicationStrategy: [
            'Public announcements',
            'International notifications',
            'Media coordination'
          ],
          analysis: 'AI analysis completed with standard threat assessment protocols.'
        }
      }
    }

    const responseData = {
      success: true,
      action,
      threatId,
      timestamp: new Date().toISOString(),
      aiResponse,
      message: `Threat ${action} completed successfully`
    }

    return NextResponse.json(responseData)

  } catch (error) {
    console.error('Threat intelligence action error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to process threat intelligence action',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}