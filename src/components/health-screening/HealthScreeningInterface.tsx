"use client"

import { useState, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { Progress } from '@/components/ui/progress'
import { 
  Thermometer, 
  Camera, 
  User, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Activity,
  MapPin,
  Zap,
  Shield,
  TrendingUp,
  TrendingDown,
  Eye,
  Edit
} from 'lucide-react'
import { motion } from 'framer-motion'

interface Passenger {
  id: string
  name: string
  passportNumber: string
  age: number
  nationality: string
  originCountry: string
  flightNumber?: string
}

interface ScreeningResult {
  id: string
  passengerId: string
  screeningType: string
  temperature?: number
  detectedSymptoms: string[]
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  aiConfidence: number
  screeningDate: string
  zone: string
  recommendations: string[]
  aiAnalysis: {
    detectedSymptoms: string[]
    riskLevel: string
    confidence: number
    analysisNotes: string
  }
}

export default function HealthScreeningInterface() {
  const [passengerId, setPassengerId] = useState('')
  const [passenger, setPassenger] = useState<Passenger | null>(null)
  const [loading, setLoading] = useState(false)
  const [screeningResult, setScreeningResult] = useState<ScreeningResult | null>(null)
  const [screeningData, setScreeningData] = useState({
    screeningType: 'THERMAL',
    temperature: '',
    symptoms: [] as string[],
    notes: '',
    zone: 'Terminal 1'
  })
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)

  const symptomOptions = [
    'Fever', 'Chills', 'Headache', 'Nausea', 'Fatigue', 
    'Muscle pain', 'Sweating', 'Loss of appetite'
  ]

  const handlePassengerSearch = async () => {
    if (!passengerId) return

    setLoading(true)
    try {
      setTimeout(() => {
        const mockPassenger: Passenger = {
          id: passengerId,
          name: 'John Doe',
          passportNumber: 'AB123456',
          age: 35,
          nationality: 'Nigerian',
          originCountry: 'Nigeria',
          flightNumber: 'EK123'
        }
        setPassenger(mockPassenger)
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error fetching passenger:', error)
      setLoading(false)
    }
  }

  const toggleSymptom = (symptom: string) => {
    setScreeningData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }))
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
    }
  }

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
      videoRef.current.srcObject = null
      setCameraActive(false)
    }
  }

  const captureThermalImage = () => {
    const mockTemperature = 37.2 + (Math.random() * 2 - 1)
    setScreeningData(prev => ({
      ...prev,
      temperature: mockTemperature.toFixed(1)
    }))
  }

  const performScreening = async () => {
    if (!passenger) return

    setLoading(true)
    setAnalysisProgress(0)

    // Simulate analysis progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + 10
      })
    }, 200)

    try {
      setTimeout(() => {
        clearInterval(progressInterval)
        setAnalysisProgress(100)
        
        setTimeout(() => {
          const mockResult: ScreeningResult = {
            id: 'screening_' + Date.now(),
            passengerId: passenger.id,
            screeningType: screeningData.screeningType,
            temperature: screeningData.temperature ? parseFloat(screeningData.temperature) : undefined,
            detectedSymptoms: ['Fever', 'Headache'],
            riskLevel: 'HIGH',
            aiConfidence: 0.87,
            screeningDate: new Date().toISOString(),
            zone: screeningData.zone,
            recommendations: [
              'Immediate medical attention required',
              'Isolate passenger and contact health authorities',
              'Conduct rapid malaria test',
              'Trace recent contacts'
            ],
            aiAnalysis: {
              detectedSymptoms: ['Fever', 'Headache', 'Elevated temperature'],
              riskLevel: 'HIGH',
              confidence: 0.87,
              analysisNotes: 'AI analysis indicates high probability of malaria infection based on elevated temperature, reported symptoms, and origin country risk profile.'
            }
          }
          setScreeningResult(mockResult)
          setLoading(false)
          setAnalysisProgress(0)
        }, 500)
      }, 2000)
    } catch (error) {
      console.error('Error performing screening:', error)
      setLoading(false)
      setAnalysisProgress(0)
    }
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'LOW': return 'bg-emerald-100 text-emerald-800 border-emerald-200'
      case 'MEDIUM': return 'bg-amber-100 text-amber-800 border-amber-200'
      case 'HIGH': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'CRITICAL': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'LOW': return <CheckCircle className="h-5 w-5 text-emerald-600" />
      case 'MEDIUM': return <Clock className="h-5 w-5 text-amber-600" />
      case 'HIGH': return <AlertTriangle className="h-5 w-5 text-orange-600" />
      case 'CRITICAL': return <AlertTriangle className="h-5 w-5 text-red-600" />
      default: return <Activity className="h-5 w-5 text-gray-600" />
    }
  }

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'LOW': return 'from-emerald-500 to-cyan-500'
      case 'MEDIUM': return 'from-amber-500 to-yellow-500'
      case 'HIGH': return 'from-orange-500 to-red-500'
      case 'CRITICAL': return 'from-red-500 to-pink-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  if (screeningResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <div className="relative inline-block mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur-lg opacity-75"></div>
                <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-full">
                  {getRiskIcon(screeningResult.riskLevel)}
                </div>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
                Screening Complete
              </h1>
              <p className="text-gray-600">
                Passenger: {passenger?.name} • ID: {passenger?.passportNumber}
              </p>
            </div>

            {/* Risk Level Card */}
            <Card className="mb-8 overflow-hidden border-0 shadow-2xl">
              <div className={`bg-gradient-to-r ${getRiskBg(screeningResult.riskLevel)} p-1`}>
                <Card className="bg-white border-0">
                  <CardHeader className="text-center pb-4">
                    <div className="flex items-center justify-center space-x-3 mb-2">
                      {getRiskIcon(screeningResult.riskLevel)}
                      <CardTitle className="text-2xl">Risk Assessment</CardTitle>
                    </div>
                    <div className="flex items-center justify-center space-x-4">
                      <Badge className={`${getRiskColor(screeningResult.riskLevel)} text-lg px-4 py-2 shadow-lg`}>
                        {screeningResult.riskLevel} RISK
                      </Badge>
                      <div className="text-sm text-gray-600">
                        AI Confidence: {(screeningResult.aiConfidence * 100).toFixed(0)}%
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Risk Level</span>
                        <span>{(screeningResult.aiConfidence * 100).toFixed(0)}%</span>
                      </div>
                      <Progress value={screeningResult.aiConfidence * 100} className="h-3" />
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">Screening Type</div>
                        <div className="font-semibold text-gray-900">{screeningResult.screeningType}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">Temperature</div>
                        <div className="font-semibold text-gray-900">
                          {screeningResult.temperature ? `${screeningResult.temperature}°C` : 'N/A'}
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">Zone</div>
                        <div className="font-semibold text-gray-900">{screeningResult.zone}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">Screening Date</div>
                        <div className="font-semibold text-gray-900">
                          {new Date(screeningResult.screeningDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    {/* Detected Symptoms */}
                    {screeningResult.detectedSymptoms.length > 0 && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                          <span className="font-semibold text-red-800">Detected Symptoms</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {screeningResult.detectedSymptoms.map((symptom, index) => (
                            <Badge key={index} variant="outline" className="border-red-300 text-red-700 bg-red-100">
                              {symptom}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recommendations */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Shield className="h-5 w-5 text-blue-600" />
                        <span className="font-semibold text-blue-800">Recommendations</span>
                      </div>
                      <ul className="space-y-2">
                        {screeningResult.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-gray-700">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* AI Analysis */}
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Zap className="h-5 w-5 text-purple-600" />
                        <span className="font-semibold text-purple-800">AI Analysis</span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">
                        {screeningResult.aiAnalysis.analysisNotes}
                      </p>
                      <div className="text-xs text-gray-500">
                        Confidence: {(screeningResult.aiAnalysis.confidence * 100).toFixed(0)}%
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-center space-x-4 pt-4">
                      <Button 
                        onClick={() => {
                          setScreeningResult(null)
                          setPassenger(null)
                          setPassengerId('')
                          setScreeningData({
                            screeningType: 'THERMAL',
                            temperature: '',
                            symptoms: [],
                            notes: '',
                            zone: 'Terminal 1'
                          })
                        }}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
                      >
                        New Screening
                      </Button>
                      <Button variant="outline" className="shadow-md">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Results
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="relative inline-block mb-4">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-75"></div>
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl">
              <Thermometer className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent mb-2">
            AI Health Screening
          </h1>
          <p className="text-gray-600 text-lg">
            Automated passenger health screening with thermal and facial analysis
          </p>
        </div>

        {/* Passenger Search */}
        <Card className="mb-8 bg-white border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-xl">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Passenger Identification
            </CardTitle>
            <CardDescription className="text-blue-100">
              Search for passenger by ID or passport number
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="passengerId" className="text-sm font-medium text-gray-700 mb-2">
                  Passenger ID or Passport Number
                </Label>
                <Input
                  id="passengerId"
                  value={passengerId}
                  onChange={(e) => setPassengerId(e.target.value)}
                  placeholder="Enter passenger ID or passport number..."
                  className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-end">
                <Button 
                  onClick={handlePassengerSearch} 
                  disabled={loading || !passengerId}
                  className="h-12 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
                >
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Searching...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span>Search</span>
                    </div>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {passenger && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Passenger Info */}
            <Card className="mb-8 bg-gradient-to-r from-emerald-50 to-cyan-50 border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full blur-lg opacity-75"></div>
                    <div className="relative bg-gradient-to-r from-emerald-500 to-cyan-500 p-4 rounded-full">
                      <User className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{passenger.name}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Passport:</span>
                        <span className="ml-2 font-medium text-gray-900">{passenger.passportNumber}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Age:</span>
                        <span className="ml-2 font-medium text-gray-900">{passenger.age}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Nationality:</span>
                        <span className="ml-2 font-medium text-gray-900">{passenger.nationality}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Origin:</span>
                        <span className="ml-2 font-medium text-gray-900">{passenger.originCountry}</span>
                      </div>
                    </div>
                    {passenger.flightNumber && (
                      <div className="mt-2">
                        <span className="text-gray-600">Flight:</span>
                        <span className="ml-2 font-medium text-gray-900">{passenger.flightNumber}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Screening Interface */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column - Screening Controls */}
              <div className="space-y-6">
                {/* Screening Type */}
                <Card className="bg-white border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <Thermometer className="h-5 w-5" />
                      Screening Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-2">Screening Type</Label>
                        <Select 
                          value={screeningData.screeningType} 
                          onValueChange={(value) => setScreeningData(prev => ({ ...prev, screeningType: value }))}
                        >
                          <SelectTrigger className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="THERMAL">🌡️ Thermal Screening</SelectItem>
                            <SelectItem value="FACIAL">👤 Facial Analysis</SelectItem>
                            <SelectItem value="AUTOMATED">🤖 Automated Screening</SelectItem>
                            <SelectItem value="MANUAL">📋 Manual Assessment</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-2">Zone</Label>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <Select 
                            value={screeningData.zone} 
                            onValueChange={(value) => setScreeningData(prev => ({ ...prev, zone: value }))}
                          >
                            <SelectTrigger className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Terminal 1">Terminal 1</SelectItem>
                              <SelectItem value="Terminal 2">Terminal 2</SelectItem>
                              <SelectItem value="Terminal 3">Terminal 3</SelectItem>
                              <SelectItem value="Concourse A">Concourse A</SelectItem>
                              <SelectItem value="Concourse B">Concourse B</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Thermal Camera */}
                {screeningData.screeningType === 'THERMAL' && (
                  <Card className="bg-white border-0 shadow-xl">
                    <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-xl">
                      <CardTitle className="flex items-center gap-2">
                        <Camera className="h-5 w-5" />
                        Thermal Camera
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="relative">
                          <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl overflow-hidden">
                            <video 
                              ref={videoRef} 
                              autoPlay 
                              muted 
                              className="w-full h-full object-cover"
                            />
                            {!cameraActive && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                <div className="text-center">
                                  <Camera className="h-16 w-16 text-white mx-auto mb-4" />
                                  <p className="text-white">Camera Inactive</p>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="flex gap-3 mt-4">
                            <Button 
                              onClick={cameraActive ? stopCamera : startCamera} 
                              variant="outline" 
                              className="flex-1 h-12 border-gray-300"
                            >
                              {cameraActive ? (
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span>Stop Camera</span>
                                </div>
                              ) : (
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                                  <span>Start Camera</span>
                                </div>
                              )}
                            </Button>
                            <Button 
                              onClick={captureThermalImage} 
                              disabled={!cameraActive}
                              className="flex-1 h-12 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white"
                            >
                              <Thermometer className="h-4 w-4 mr-2" />
                              Capture
                            </Button>
                          </div>
                        </div>

                        {screeningData.temperature && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-4"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <Thermometer className="h-6 w-6 text-red-600" />
                                <div>
                                  <p className="font-semibold text-gray-900">Temperature Reading</p>
                                  <p className="text-sm text-gray-600">Thermal imaging complete</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-3xl font-bold text-red-600">
                                  {screeningData.temperature}°C
                                </div>
                                <div className="text-sm text-gray-600">
                                  {parseFloat(screeningData.temperature) > 37.5 ? 'Elevated' : 'Normal'}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Symptoms */}
                <Card className="bg-white border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      Symptom Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-3">Reported Symptoms</Label>
                        <div className="grid grid-cols-2 gap-3">
                          {symptomOptions.map((symptom) => (
                            <label
                              key={symptom}
                              className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                screeningData.symptoms.includes(symptom)
                                  ? 'border-amber-500 bg-amber-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={screeningData.symptoms.includes(symptom)}
                                onChange={() => toggleSymptom(symptom)}
                                className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                              />
                              <span className="text-sm font-medium">{symptom}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="notes" className="text-sm font-medium text-gray-700 mb-2">
                          Additional Notes
                        </Label>
                        <Textarea
                          id="notes"
                          value={screeningData.notes}
                          onChange={(e) => setScreeningData(prev => ({ ...prev, notes: e.target.value }))}
                          placeholder="Enter any additional observations or notes..."
                          rows={3}
                          className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - AI Analysis */}
              <div className="space-y-6">
                <Card className="bg-white border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      AI Analysis Preview
                    </CardTitle>
                    <CardDescription className="text-purple-100">
                      Real-time symptom detection and risk assessment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      {/* Temperature Analysis */}
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-semibold text-gray-900">Temperature Analysis</span>
                          <Thermometer className="h-5 w-5 text-blue-600" />
                        </div>
                        {screeningData.temperature ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-2xl font-bold text-gray-900">
                                {screeningData.temperature}°C
                              </span>
                              <Badge className={
                                parseFloat(screeningData.temperature) > 37.5
                                  ? 'bg-red-100 text-red-800 border-red-200'
                                  : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                              }>
                                {parseFloat(screeningData.temperature) > 37.5 ? 'Elevated' : 'Normal'}
                              </Badge>
                            </div>
                            <Progress 
                              value={Math.min(100, ((parseFloat(screeningData.temperature) - 36) / 2) * 100)} 
                              className="h-2"
                            />
                          </div>
                        ) : (
                          <div className="text-center py-8 text-gray-500">
                            <Thermometer className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p>No temperature data available</p>
                            <p className="text-sm">Capture thermal reading to see analysis</p>
                          </div>
                        )}
                      </div>

                      {/* Symptom Analysis */}
                      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-semibold text-gray-900">Symptom Analysis</span>
                          <AlertTriangle className="h-5 w-5 text-amber-600" />
                        </div>
                        {screeningData.symptoms.length > 0 ? (
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-2">
                              {screeningData.symptoms.map((symptom, index) => (
                                <Badge key={index} variant="outline" className="border-amber-300 text-amber-700 bg-amber-50">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                            <div className="text-sm text-gray-600">
                              {screeningData.symptoms.length} symptom(s) reported
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-8 text-gray-500">
                            <AlertTriangle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p>No symptoms reported</p>
                            <p className="text-sm">Select symptoms above for analysis</p>
                          </div>
                        )}
                      </div>

                      {/* Risk Assessment Preview */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-semibold text-gray-900">Risk Assessment</span>
                          <Shield className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="text-center py-6">
                          <Activity className="h-16 w-16 mx-auto mb-4 text-purple-600" />
                          <p className="text-gray-600 mb-2">
                            AI will analyze passenger data and provide risk assessment
                          </p>
                          <div className="text-sm text-gray-500">
                            {screeningData.symptoms.length > 0 || screeningData.temperature
                              ? 'Data ready for analysis'
                              : 'Complete screening to enable analysis'
                            }
                          </div>
                        </div>
                      </div>

                      {/* Analysis Progress */}
                      {loading && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-900">AI Analysis Progress</span>
                            <span className="text-sm text-gray-600">{analysisProgress}%</span>
                          </div>
                          <Progress value={analysisProgress} className="h-3" />
                          <p className="text-sm text-gray-600 text-center">
                            {analysisProgress < 30 ? 'Initializing AI models...' :
                             analysisProgress < 60 ? 'Analyzing symptoms and vitals...' :
                             analysisProgress < 90 ? 'Calculating risk assessment...' :
                             'Finalizing results...'}
                          </p>
                        </div>
                      )}

                      {/* Action Button */}
                      <Button 
                        onClick={performScreening} 
                        disabled={loading || (!screeningData.temperature && screeningData.symptoms.length === 0)}
                        className="w-full h-14 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg text-lg font-semibold"
                      >
                        {loading ? (
                          <div className="flex items-center justify-center space-x-2">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Analyzing...</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center space-x-2">
                            <Zap className="h-5 w-5" />
                            <span>Perform AI Screening</span>
                          </div>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}