import { NextRequest, NextResponse } from 'next/server'
import { glmApi } from '@/lib/glm-api'

export async function POST(request: NextRequest) {
  try {
    const { text, targetLanguage = 'ar' } = await request.json()

    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      )
    }

    if (!targetLanguage || !['en', 'ar'].includes(targetLanguage)) {
      return NextResponse.json(
        { error: 'Target language must be either "en" or "ar"' },
        { status: 400 }
      )
    }

    // Initialize GLM API if not already initialized
    await glmApi.initialize()

    const translatedText = await glmApi.translateText(text, targetLanguage)

    return NextResponse.json({
      success: true,
      originalText: text,
      translatedText,
      targetLanguage,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Translation API Error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to translate text',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}