export interface GLMMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface GLMCompletionOptions {
  messages: GLMMessage[]
  temperature?: number
  max_tokens?: number
  top_p?: number
  frequency_penalty?: number
  presence_penalty?: number
}

export interface GLMCompletionResponse {
  choices: Array<{
    message: GLMMessage
    finish_reason: string
    index: number
  }>
  usage: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
  model: string
}

export class GLMApi {
  private zai: any = null
  private ZAI: any = null

  async initialize(): Promise<void> {
    try {
      // Dynamically import ZAI only on server side
      if (typeof window === 'undefined') {
        this.ZAI = (await import('z-ai-web-dev-sdk')).default
        this.zai = await this.ZAI.create()
        console.log('GLM 4.5 API initialized successfully')
      } else {
        throw new Error('GLM API can only be used on the server side')
      }
    } catch (error) {
      console.error('Failed to initialize GLM 4.5 API:', error)
      throw error
    }
  }

  async createCompletion(options: GLMCompletionOptions): Promise<GLMCompletionResponse> {
    if (!this.zai) {
      await this.initialize()
    }

    try {
      const completion = await this.zai.chat.completions.create({
        messages: options.messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.max_tokens || 1000,
        top_p: options.top_p || 1,
        frequency_penalty: options.frequency_penalty || 0,
        presence_penalty: options.presence_penalty || 0,
        model: 'glm-4.5' // Specify GLM 4.5 model
      })

      return {
        choices: completion.choices.map((choice: any) => ({
          message: {
            role: choice.message.role,
            content: choice.message.content
          },
          finish_reason: choice.finish_reason,
          index: choice.index
        })),
        usage: completion.usage,
        model: completion.model
      }
    } catch (error) {
      console.error('GLM 4.5 API completion error:', error)
      throw error
    }
  }

  async generateHealthAnalysis(symptoms: string, patientData: any): Promise<string> {
    const messages: GLMMessage[] = [
      {
        role: 'system',
        content: `You are an advanced AI health analyst specializing in malaria detection and tropical diseases. 
        Analyze the provided symptoms and patient data to provide a comprehensive health assessment.
        Focus on malaria risk factors, but also consider other potential conditions.
        Provide your analysis in both English and Arabic.`
      },
      {
        role: 'user',
        content: `Patient Data: ${JSON.stringify(patientData)}
        Reported Symptoms: ${symptoms}
        
        Please provide a comprehensive health analysis including:
        1. Risk assessment for malaria and other tropical diseases
        2. Recommended immediate actions
        3. Suggested follow-up procedures
        4. Preventive measures`
      }
    ]

    const response = await this.createCompletion({ messages })
    return response.choices[0]?.message?.content || 'Unable to generate analysis'
  }

  async generateQuantumPrediction(data: any): Promise<string> {
    const messages: GLMMessage[] = [
      {
        role: 'system',
        content: `You are a quantum computing expert specializing in disease outbreak prediction.
        Analyze the provided data using quantum computing principles to predict malaria outbreaks.
        Provide detailed insights and risk assessments in both English and Arabic.`
      },
      {
        role: 'user',
        content: `Quantum Analysis Data: ${JSON.stringify(data)}
        
        Please provide:
        1. Quantum-enhanced outbreak probability assessment
        2. Risk level classification (Low, Medium, High, Critical)
        3. Predicted outbreak timeline
        4. Recommended intervention strategies
        5. Confidence level in predictions`
      }
    ]

    const response = await this.createCompletion({ messages })
    return response.choices[0]?.message?.content || 'Unable to generate prediction'
  }

  async generateThreatIntelligence(threatData: any): Promise<string> {
    const messages: GLMMessage[] = [
      {
        role: 'system',
        content: `You are a global threat intelligence analyst specializing in infectious diseases.
        Analyze the provided threat data to generate comprehensive intelligence reports.
        Focus on malaria threats but consider other infectious diseases as well.
        Provide intelligence in both English and Arabic.`
      },
      {
        role: 'user',
        content: `Threat Intelligence Data: ${JSON.stringify(threatData)}
        
        Please provide:
        1. Current threat level assessment
        2. Geographic risk distribution
        3. Emerging threat identification
        4. Recommended countermeasures
        5. Early warning indicators`
      }
    ]

    const response = await this.createCompletion({ messages })
    return response.choices[0]?.message?.content || 'Unable to generate threat intelligence'
  }

  async translateText(text: string, targetLanguage: 'en' | 'ar'): Promise<string> {
    const messages: GLMMessage[] = [
      {
        role: 'system',
        content: `You are a professional translator. Translate the given text to ${targetLanguage === 'ar' ? 'Arabic' : 'English'}.
        Maintain the original meaning, tone, and context. Provide only the translation without additional commentary.`
      },
      {
        role: 'user',
        content: text
      }
    ]

    const response = await this.createCompletion({ messages })
    return response.choices[0]?.message?.content || text
  }
}

// Export singleton instance
export const glmApi = new GLMApi()