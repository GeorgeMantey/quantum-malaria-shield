import { NextRequest, NextResponse } from 'next/server'
import { glmApi } from '@/lib/glm-api'

export async function POST(request: NextRequest) {
  try {
    const { prompt, type = 'general' } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // Initialize GLM API if not already initialized
    await glmApi.initialize()

    let response: string

    switch (type) {
      case 'health':
        response = await glmApi.generateHealthAnalysis(prompt, {
          timestamp: new Date().toISOString(),
          source: 'api-test'
        })
        break
      case 'quantum':
        response = await glmApi.generateQuantumPrediction({
          data: prompt,
          timestamp: new Date().toISOString()
        })
        break
      case 'threat':
        response = await glmApi.generateThreatIntelligence({
          threatData: prompt,
          timestamp: new Date().toISOString()
        })
        break
      case 'translation':
        const { targetLanguage = 'ar' } = await request.json()
        response = await glmApi.translateText(prompt, targetLanguage)
        break
      default:
        const messages = [
          {
            role: 'system' as const,
            content: 'You are a helpful assistant for the Quantum Malaria Shield system.'
          },
          {
            role: 'user' as const,
            content: prompt
          }
        ]
        const completion = await glmApi.createCompletion({ messages })
        response = completion.choices[0]?.message?.content || 'No response generated'
    }

    return NextResponse.json({
      success: true,
      response,
      type,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('GLM API Test Error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to process GLM API request',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // Test basic API connectivity
    await glmApi.initialize()
    
    return NextResponse.json({
      success: true,
      message: 'GLM 4.5 API is connected and ready',
      timestamp: new Date().toISOString(),
      version: '4.5'
    })
  } catch (error) {
    console.error('GLM API Connection Test Error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to connect to GLM 4.5 API',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}