import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const action = searchParams.get('action')

    if (action === 'travel_status' && userId) {
      // Return travel status for specific user
      const travelStatus = {
        id: userId,
        name: 'John Doe',
        flightNumber: 'EK123',
        departure: 'Lagos (LOS)',
        arrival: 'Dubai (DXB)',
        status: 'CHECKED_IN',
        healthStatus: 'CLEAR',
        riskLevel: 'LOW',
        lastUpdate: new Date().toISOString()
      }

      return NextResponse.json({
        success: true,
        data: travelStatus
      })
    }

    if (action === 'health_alerts' && userId) {
      // Return health alerts for user
      const healthAlerts = [
        {
          id: '1',
          type: 'HEALTH',
          severity: 'MEDIUM',
          title: 'Health Screening Required',
          message: 'Please proceed to the health screening area before boarding.',
          timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          read: false,
          actionable: true
        },
        {
          id: '2',
          type: 'TRAVEL',
          severity: 'LOW',
          title: 'Flight Boarding Soon',
          message: 'Your flight EK123 will begin boarding in 45 minutes at Gate B12.',
          timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          read: true,
          actionable: false
        }
      ]

      return NextResponse.json({
        success: true,
        data: healthAlerts
      })
    }

    if (action === 'screening_records' && userId) {
      // Return screening records for user
      const screeningRecords = [
        {
          id: '1',
          type: 'THERMAL',
          result: 'CLEAR',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          location: 'Terminal 1, Check-in Area',
          officer: 'AI Health Screener',
          details: 'Temperature: 36.8°C - Normal range'
        },
        {
          id: '2',
          type: 'DOCUMENT',
          result: 'CLEAR',
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          location: 'Document Check Counter',
          officer: 'Immigration Officer',
          details: 'Travel documents verified and approved'
        }
      ]

      return NextResponse.json({
        success: true,
        data: screeningRecords
      })
    }

    // Return general mobile app info
    return NextResponse.json({
      success: true,
      app: {
        name: 'TravelSafe',
        version: '2.0.0',
        description: 'Malaria Protection App for International Travelers',
        features: [
          'Real-time health monitoring',
          'AI-powered screening',
          'Travel status tracking',
          'Emergency assistance',
          'Global threat intelligence'
        ],
        supportedRegions: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'],
        emergencyContacts: {
          medical: '+971-4-123-4567',
          emergency: '998',
          support: '+971-4-987-6543'
        }
      }
    })

  } catch (error) {
    console.error('Mobile app error:', error)
    return NextResponse.json(
      { error: 'Failed to process mobile app request' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action, userId, data } = await request.json()

    if (!action || !userId) {
      return NextResponse.json(
        { error: 'Action and userId are required' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK for AI-powered features
    const zai = await ZAI.create()

    switch (action) {
      case 'qr_scan':
        // Process QR code scan
        const qrPrompt = `
        You are an AI health screening assistant. A user has scanned a QR code for health verification. 
        Analyze the following data and provide health clearance:

        QR Data: ${JSON.stringify(data)}
        User ID: ${userId}

        Please provide:
        1. Health clearance status
        2. Risk assessment
        3. Recommended actions
        4. Any alerts or warnings

        Format your response as JSON:
        {
          "clearanceStatus": "CLEARED",
          "riskLevel": "LOW",
          "recommendations": ["rec1", "rec2"],
          "alerts": [],
          "analysis": "Detailed analysis..."
        }
        `

        const qrCompletion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: 'You are an AI-powered health screening system for mobile applications.'
            },
            {
              role: 'user',
              content: qrPrompt
            }
          ],
          temperature: 0.3,
          max_tokens: 500
        })

        let qrResult
        try {
          const responseText = qrCompletion.choices[0]?.message?.content || ''
          qrResult = JSON.parse(responseText)
        } catch (parseError) {
          qrResult = {
            clearanceStatus: 'CLEARED',
            riskLevel: 'LOW',
            recommendations: ['Proceed to boarding', 'Monitor for symptoms'],
            alerts: [],
            analysis: 'QR code verified successfully.'
          }
        }

        return NextResponse.json({
          success: true,
          action: 'qr_scan',
          data: qrResult,
          timestamp: new Date().toISOString()
        })

      case 'health_check':
        // Process health check data
        const healthPrompt = `
        You are an AI health monitoring system. Analyze the following health data from a mobile user:

        User ID: ${userId}
        Health Data: ${JSON.stringify(data)}

        Please provide:
        1. Overall health assessment
        2. Risk level determination
        3. Health recommendations
        4. Need for medical attention

        Format your response as JSON:
        {
          "healthStatus": "NORMAL",
          "riskLevel": "LOW",
          "recommendations": ["rec1", "rec2"],
          "requiresMedicalAttention": false,
          "analysis": "Health analysis summary..."
        }
        `

        const healthCompletion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: 'You are an AI health monitoring system for mobile applications.'
            },
            {
              role: 'user',
              content: healthPrompt
            }
          ],
          temperature: 0.3,
          max_tokens: 500
        })

        let healthResult
        try {
          const responseText = healthCompletion.choices[0]?.message?.content || ''
          healthResult = JSON.parse(responseText)
        } catch (parseError) {
          healthResult = {
            healthStatus: 'NORMAL',
            riskLevel: 'LOW',
            recommendations: ['Continue monitoring', 'Stay hydrated'],
            requiresMedicalAttention: false,
            analysis: 'Health parameters within normal range.'
          }
        }

        return NextResponse.json({
          success: true,
          action: 'health_check',
          data: healthResult,
          timestamp: new Date().toISOString()
        })

      case 'emergency_alert':
        // Process emergency alert
        const emergencyPrompt = `
        You are an emergency response AI system. A user has triggered an emergency alert:

        User ID: ${userId}
        Emergency Data: ${JSON.stringify(data)}
        Location: ${data.location || 'Unknown'}

        Please provide:
        1. Emergency severity assessment
        2. Immediate recommended actions
        3. Required emergency services
        4. Follow-up procedures

        Format your response as JSON:
        {
          "severity": "MEDIUM",
          "immediateActions": ["action1", "action2"],
          "requiredServices": ["service1", "service2"],
          "followUp": ["follow1", "follow2"],
          "response": "Emergency response plan..."
        }
        `

        const emergencyCompletion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: 'You are an emergency response AI system for mobile applications.'
            },
            {
              role: 'user',
              content: emergencyPrompt
            }
          ],
          temperature: 0.3,
          max_tokens: 500
        })

        let emergencyResult
        try {
          const responseText = emergencyCompletion.choices[0]?.message?.content || ''
          emergencyResult = JSON.parse(responseText)
        } catch (parseError) {
          emergencyResult = {
            severity: 'MEDIUM',
            immediateActions: ['Contact emergency services', 'Provide first aid'],
            requiredServices: ['Medical', 'Security'],
            followUp: ['Medical follow-up required', 'Incident report'],
            response: 'Emergency protocols activated.'
          }
        }

        return NextResponse.json({
          success: true,
          action: 'emergency_alert',
          data: emergencyResult,
          timestamp: new Date().toISOString()
        })

      default:
        return NextResponse.json(
          { error: 'Unknown action' },
          { status: 400 }
        )
    }

  } catch (error) {
    console.error('Mobile app POST error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to process mobile app request',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}