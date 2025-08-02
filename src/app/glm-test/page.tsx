"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { LanguageToggle } from '@/components/language-toggle'
import { ThemeToggle } from '@/components/theme-toggle'
import { useTranslation } from '@/lib/i18n'
import { 
  Brain, 
  Zap, 
  Shield, 
  Globe, 
  MessageSquare, 
  Loader2,
  CheckCircle,
  AlertCircle,
  Copy,
  Download
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function GLMTestPage() {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [testType, setTestType] = useState('general')
  const [targetLanguage, setTargetLanguage] = useState('ar')
  const [connectionStatus, setConnectionStatus] = useState<'unknown' | 'connected' | 'error'>('unknown')
  const { t, language } = useTranslation()

  const testPrompts = {
    general: "Explain the importance of AI in disease prevention systems.",
    health: "Patient presents with fever, headache, and muscle pain after traveling to a malaria-endemic region.",
    quantum: "Analyze malaria outbreak patterns using quantum computing principles for Dubai Airport.",
    threat: "Provide threat intelligence assessment for malaria transmission in Gulf region.",
    translation: "Hello, welcome to the Quantum Malaria Shield system."
  }

  const testConnection = async () => {
    try {
      setConnectionStatus('unknown')
      const response = await fetch('/api/glm-test', {
        method: 'GET'
      })
      const data = await response.json()
      
      if (data.success) {
        setConnectionStatus('connected')
      } else {
        setConnectionStatus('error')
        setError(data.error || 'Connection failed')
      }
    } catch (error) {
      setConnectionStatus('error')
      setError('Network error')
    }
  }

  const generateResponse = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setError('')
    setResponse('')

    try {
      const body: any = { prompt, type: testType }
      if (testType === 'translation') {
        body.targetLanguage = targetLanguage
      }

      const response = await fetch('/api/glm-test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (data.success) {
        setResponse(data.response)
      } else {
        setError(data.error || 'Failed to generate response')
      }
    } catch (error) {
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(response)
  }

  const downloadResponse = () => {
    const blob = new Blob([response], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `glm-response-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="border-b bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm dark:shadow-gray-900/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-75 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                  <Brain className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <div>
                <motion.h1 
                  className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  GLM 4.5 API Test
                </motion.h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Test the GLM 4.5 AI integration</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center space-x-2">
                {connectionStatus === 'connected' && (
                  <Badge className="bg-green-500 text-white">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Connected
                  </Badge>
                )}
                {connectionStatus === 'error' && (
                  <Badge className="bg-red-500 text-white">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Error
                  </Badge>
                )}
                {connectionStatus === 'unknown' && (
                  <Badge className="bg-gray-500 text-white">
                    Unknown
                  </Badge>
                )}
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={testConnection}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Test Connection'}
              </Button>
              <LanguageToggle />
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Input Configuration
                </CardTitle>
                <CardDescription>
                  Configure your GLM 4.5 API test parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Test Type</label>
                  <Select value={testType} onValueChange={setTestType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4" />
                          General AI
                        </div>
                      </SelectItem>
                      <SelectItem value="health">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Health Analysis
                        </div>
                      </SelectItem>
                      <SelectItem value="quantum">
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4" />
                          Quantum Prediction
                        </div>
                      </SelectItem>
                      <SelectItem value="threat">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Threat Intelligence
                        </div>
                      </SelectItem>
                      <SelectItem value="translation">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4" />
                          Translation
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {testType === 'translation' && (
                  <div>
                    <label className="text-sm font-medium mb-2 block">Target Language</label>
                    <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ar">العربية (Arabic)</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium mb-2 block">Prompt</label>
                  <Textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter your prompt here..."
                    className="min-h-32"
                  />
                </div>

                <div className="flex gap-2">
                  <Button 
                    onClick={generateResponse}
                    disabled={!prompt.trim() || loading}
                    className="flex-1"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      'Generate Response'
                    )}
                  </Button>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <div className="flex items-center gap-2 text-red-700">
                      <AlertCircle className="h-4 w-4" />
                      <span className="text-sm">{error}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Test Prompts */}
            <Card>
              <CardHeader>
                <CardTitle>Sample Prompts</CardTitle>
                <CardDescription>
                  Click to use these pre-configured test prompts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue={testType} className="w-full">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="health">Health</TabsTrigger>
                    <TabsTrigger value="quantum">Quantum</TabsTrigger>
                    <TabsTrigger value="threat">Threat</TabsTrigger>
                    <TabsTrigger value="translation">Translation</TabsTrigger>
                  </TabsList>
                  <TabsContent value="general" className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setPrompt(testPrompts.general)}
                    >
                      <span className="text-sm">{testPrompts.general}</span>
                    </Button>
                  </TabsContent>
                  <TabsContent value="health" className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setPrompt(testPrompts.health)}
                    >
                      <span className="text-sm">{testPrompts.health}</span>
                    </Button>
                  </TabsContent>
                  <TabsContent value="quantum" className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setPrompt(testPrompts.quantum)}
                    >
                      <span className="text-sm">{testPrompts.quantum}</span>
                    </Button>
                  </TabsContent>
                  <TabsContent value="threat" className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setPrompt(testPrompts.threat)}
                    >
                      <span className="text-sm">{testPrompts.threat}</span>
                    </Button>
                  </TabsContent>
                  <TabsContent value="translation" className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setPrompt(testPrompts.translation)}
                    >
                      <span className="text-sm">{testPrompts.translation}</span>
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    GLM 4.5 Response
                  </div>
                  {response && (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={copyToClipboard}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadResponse}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </CardTitle>
                <CardDescription>
                  AI-generated response from GLM 4.5 model
                </CardDescription>
              </CardHeader>
              <CardContent>
                {response ? (
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg min-h-64">
                    <div className="whitespace-pre-wrap text-sm">{response}</div>
                  </div>
                ) : (
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg min-h-64 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Enter a prompt and click "Generate Response" to see GLM 4.5 in action</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* API Info */}
            <Card>
              <CardHeader>
                <CardTitle>API Information</CardTitle>
                <CardDescription>
                  GLM 4.5 API integration details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Model Version:</span>
                  <Badge>GLM 4.5</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Status:</span>
                  <Badge className={connectionStatus === 'connected' ? 'bg-green-500' : connectionStatus === 'error' ? 'bg-red-500' : 'bg-gray-500'}>
                    {connectionStatus === 'connected' ? 'Connected' : connectionStatus === 'error' ? 'Error' : 'Unknown'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Current Language:</span>
                  <Badge>{language === 'ar' ? 'العربية' : 'English'}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Test Type:</span>
                  <Badge variant="outline">{testType}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}