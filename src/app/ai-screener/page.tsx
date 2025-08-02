"use client"

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ThemeToggle } from '@/components/theme-toggle'
import { 
  Camera, 
  Thermometer, 
  Activity, 
  AlertTriangle, 
  CheckCircle,
  XCircle,
  User,
  Plane,
  MapPin,
  Calendar,
  Clock,
  Zap,
  Shield,
  Eye,
  Scan,
  Heart,
  Heart as Lungs
} from 'lucide-react'
import { motion } from 'framer-motion'

interface ScreeningResult {
  passengerId: string
  name: string
  passportNumber: string
  flightNumber: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  temperature?: number
  symptoms: string[]
  detectedConditions: string[]
  confidence: number
  recommendations: string[]
  screeningTime: string
  officer: string
}

interface Passenger {
  id: string
  name: string
  passportNumber: string
  flightNumber: string
  origin: string
  destination: string
  age: number
  nationality: string
}

export default function AIHealthScreener() {
  const [isScreening, setIsScreening] = useState(false)
  const [screeningResult, setScreeningResult] = useState<ScreeningResult | null>(null)
  const [selectedPassenger, setSelectedPassenger] = useState<Passenger | null>(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [thermalScanActive, setThermalScanActive] = useState(false)
  const [aiAnalysisActive, setAiAnalysisActive] = useState(false)
  const [screeningProgress, setScreeningProgress] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Mock passenger data
  const passengers: Passenger[] = [
    {
      id: '1',
      name: 'John Doe',
      passportNumber: 'AB123456',
      flightNumber: 'EK123',
      origin: 'Lagos',
      destination: 'Dubai',
      age: 35,
      nationality: 'Nigerian'
    },
    {
      id: '2',
      name: 'Jane Smith',
      passportNumber: 'CD789012',
      flightNumber: 'EK456',
      origin: 'Mumbai',
      destination: 'Dubai',
      age: 28,
      nationality: 'Indian'
    },
    {
      id: '3',
      name: 'Ahmed Hassan',
      passportNumber: 'EF345678',
      flightNumber: 'EK789',
      origin: 'Nairobi',
      destination: 'Dubai',
      age: 42,
      nationality: 'Kenyan'
    }
  ]

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
      }
    } catch (error) {
      console.error('Camera access denied:', error)
      alert('Camera access is required for health screening')
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach(track => track.stop())
      setCameraActive(false)
    }
  }

  const startScreening = async () => {
    if (!selectedPassenger) {
      alert('Please select a passenger first')
      return
    }

    setIsScreening(true)
    setScreeningProgress(0)
    setScreeningResult(null)

    // Step 1: Camera activation
    setScreeningProgress(10)
    await startCamera()
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Step 2: Thermal scanning
    setScreeningProgress(30)
    setThermalScanActive(true)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Step 3: AI facial analysis
    setScreeningProgress(60)
    setAiAnalysisActive(true)
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Step 4: Generate results
    setScreeningProgress(90)
    await generateScreeningResult()
    
    setScreeningProgress(100)
    stopCamera()
    setThermalScanActive(false)
    setAiAnalysisActive(false)
    setIsScreening(false)
  }

  const generateScreeningResult = async () => {
    // Mock AI analysis result
    const mockResult: ScreeningResult = {
      passengerId: selectedPassenger!.id,
      name: selectedPassenger!.name,
      passportNumber: selectedPassenger!.passportNumber,
      flightNumber: selectedPassenger!.flightNumber,
      riskLevel: Math.random() > 0.7 ? 'HIGH' : Math.random() > 0.4 ? 'MEDIUM' : 'LOW',
      temperature: Math.random() > 0.8 ? Math.random() * 2 + 37.5 : Math.random() * 1 + 36.5,
      symptoms: Math.random() > 0.6 ? ['Fever', 'Fatigue'] : [],
      detectedConditions: Math.random() > 0.7 ? ['Possible malaria infection'] : [],
      confidence: Math.floor(Math.random() * 20) + 80,
      recommendations: [
        'Proceed to secondary screening',
        'Monitor for symptom development',
        'Report any changes to health authorities'
      ],
      screeningTime: new Date().toISOString(),
      officer: 'AI Health Screener v2.0'
    }

    setScreeningResult(mockResult)
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'LOW': return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800'
      case 'MEDIUM': return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800'
      case 'HIGH': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800'
      case 'CRITICAL': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800'
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'LOW': return <CheckCircle className="h-5 w-5 text-emerald-600" />
      case 'MEDIUM': return <AlertTriangle className="h-5 w-5 text-amber-600" />
      case 'HIGH': return <AlertTriangle className="h-5 w-5 text-orange-600" />
      case 'CRITICAL': return <XCircle className="h-5 w-5 text-red-600" />
      default: return <Activity className="h-5 w-5 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-xl blur-lg opacity-75 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-emerald-600 to-cyan-600 p-2 rounded-xl">
                  <Scan className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <div>
                <motion.h1 
                  className="text-2xl font-bold bg-gradient-to-r from-emerald-900 to-cyan-900 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  AI Health Screener
                </motion.h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Real-time Airport Gate Screening</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white border-0 shadow-lg">
                  AI Active
                </Badge>
              </motion.div>
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6 animate-fade-in">
        <Tabs defaultValue="screener" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white dark:bg-gray-800 p-1 rounded-xl shadow-lg">
            <TabsTrigger value="screener" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Health Screener
            </TabsTrigger>
            <TabsTrigger value="results" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Screening Results
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="screener" className="space-y-6">
            {/* AI Screener Interface */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Passenger Selection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-1"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Passenger Selection
                    </CardTitle>
                    <CardDescription className="text-emerald-100">
                      Select passenger for health screening
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Select Passenger
                      </label>
                      <select 
                        value={selectedPassenger?.id || ''}
                        onChange={(e) => setSelectedPassenger(passengers.find(p => p.id === e.target.value) || null)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      >
                        <option value="">Choose a passenger...</option>
                        {passengers.map(passenger => (
                          <option key={passenger.id} value={passenger.id}>
                            {passenger.name} - {passenger.flightNumber}
                          </option>
                        ))}
                      </select>
                    </div>

                    {selectedPassenger && (
                      <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-emerald-600" />
                          <span className="font-medium text-gray-700 dark:text-gray-300">{selectedPassenger.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Plane className="h-4 w-4 text-blue-600" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">{selectedPassenger.flightNumber}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-purple-600" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">{selectedPassenger.origin} → {selectedPassenger.destination}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-orange-600" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">{selectedPassenger.age} years, {selectedPassenger.nationality}</span>
                        </div>
                      </div>
                    )}

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        onClick={startScreening}
                        disabled={isScreening || !selectedPassenger}
                        className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isScreening ? (
                          <div className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Screening...
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Scan className="h-4 w-4" />
                            Start Health Screening
                          </div>
                        )}
                      </Button>
                    </motion.div>

                    {isScreening && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Screening Progress</span>
                          <span className="text-sm text-emerald-600">{screeningProgress}%</span>
                        </div>
                        <Progress value={screeningProgress} className="h-2" />
                        <Alert className="border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20">
                          <Zap className="h-4 w-4 text-emerald-600" />
                          <AlertDescription className="text-emerald-800 dark:text-emerald-200">
                            AI is analyzing passenger health data...
                          </AlertDescription>
                        </Alert>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Camera and Analysis */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="h-5 w-5 text-emerald-600" />
                      AI Analysis Interface
                    </CardTitle>
                    <CardDescription>
                      Real-time health screening with computer vision
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Camera Feed */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-700 dark:text-gray-300">Camera Feed</h4>
                        <div className="relative bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden aspect-video">
                          {cameraActive ? (
                            <video 
                              ref={videoRef}
                              autoPlay
                              muted
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Camera className="h-16 w-16 text-gray-400" />
                            </div>
                          )}
                          
                          {/* AI Analysis Overlay */}
                          {aiAnalysisActive && (
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent flex items-end p-4">
                              <div className="text-white">
                                <div className="flex items-center gap-2">
                                  <div className="animate-pulse w-2 h-2 bg-emerald-400 rounded-full"></div>
                                  <span className="text-sm">AI Analysis Active</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${cameraActive ? 'bg-emerald-500' : 'bg-gray-400'}`}></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">Camera</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${thermalScanActive ? 'bg-orange-500' : 'bg-gray-400'}`}></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">Thermal Scan</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${aiAnalysisActive ? 'bg-purple-500' : 'bg-gray-400'}`}></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">AI Analysis</span>
                          </div>
                        </div>
                      </div>

                      {/* Health Metrics */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-700 dark:text-gray-300">Health Metrics</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Thermometer className="h-4 w-4 text-red-600" />
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Temperature</span>
                            </div>
                            <span className="text-lg font-bold text-red-600">
                              {thermalScanActive ? '37.2°C' : '--'}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Heart className="h-4 w-4 text-pink-600" />
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Heart Rate</span>
                            </div>
                            <span className="text-lg font-bold text-pink-600">
                              {aiAnalysisActive ? '72 bpm' : '--'}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Lungs className="h-4 w-4 text-blue-600" />
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Respiration</span>
                            </div>
                            <span className="text-lg font-bold text-blue-600">
                              {aiAnalysisActive ? '16 rpm' : '--'}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Activity className="h-4 w-4 text-purple-600" />
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Stress Level</span>
                            </div>
                            <span className="text-lg font-bold text-purple-600">
                              {aiAnalysisActive ? 'Low' : '--'}
                            </span>
                          </div>
                        </div>

                        {/* AI Detection Status */}
                        <div className="space-y-2">
                          <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">AI Detection Status</h5>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-gray-600 dark:text-gray-400">Facial Analysis</span>
                              <span className={aiAnalysisActive ? 'text-emerald-600' : 'text-gray-400'}>
                                {aiAnalysisActive ? 'Active' : 'Standby'}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-gray-600 dark:text-gray-400">Symptom Detection</span>
                              <span className={aiAnalysisActive ? 'text-emerald-600' : 'text-gray-400'}>
                                {aiAnalysisActive ? 'Active' : 'Standby'}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-gray-600 dark:text-gray-400">Risk Assessment</span>
                              <span className={aiAnalysisActive ? 'text-emerald-600' : 'text-gray-400'}>
                                {aiAnalysisActive ? 'Active' : 'Standby'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {/* Screening Results */}
            {screeningResult ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {getRiskIcon(screeningResult.riskLevel)}
                          Screening Results - {screeningResult.name}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <Clock className="h-4 w-4" />
                          {new Date(screeningResult.screeningTime).toLocaleString()}
                        </CardDescription>
                      </div>
                      <Badge className={getRiskColor(screeningResult.riskLevel)}>
                        {screeningResult.riskLevel} RISK
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Basic Information */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-700 dark:text-gray-300">Passenger Information</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Name</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{screeningResult.name}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Passport</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{screeningResult.passportNumber}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Flight</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{screeningResult.flightNumber}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Screening Officer</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{screeningResult.officer}</span>
                          </div>
                        </div>
                      </div>

                      {/* Health Metrics */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-700 dark:text-gray-300">Health Assessment</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Temperature</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {screeningResult.temperature ? `${screeningResult.temperature.toFixed(1)}°C` : 'Normal'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Confidence</span>
                            <span className="text-sm font-medium text-emerald-600">{screeningResult.confidence}%</span>
                          </div>
                          <Progress value={screeningResult.confidence} className="h-2" />
                        </div>

                        {screeningResult.symptoms.length > 0 && (
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Detected Symptoms</h5>
                            <div className="flex flex-wrap gap-2">
                              {screeningResult.symptoms.map((symptom, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {screeningResult.detectedConditions.length > 0 && (
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Detected Conditions</h5>
                            <div className="flex flex-wrap gap-2">
                              {screeningResult.detectedConditions.map((condition, index) => (
                                <Badge key={index} variant="destructive" className="text-xs">
                                  {condition}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Recommendations</h4>
                      <ul className="space-y-1">
                        {screeningResult.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm text-blue-800 dark:text-blue-200">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex gap-4">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve Entry
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button variant="outline" className="shadow-md hover:shadow-lg transition-all duration-300">
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Secondary Screening
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                <CardContent className="p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-full flex items-center justify-center"
                  >
                    <Scan className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    No Screening Results
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Complete a health screening to view results and recommendations.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Analytics Dashboard */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Screenings Today</CardTitle>
                    <Scan className="h-4 w-4 text-emerald-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold bg-gradient-to-r from-emerald-900 to-cyan-900 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
                      156
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">+8% from yesterday</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Detection Rate</CardTitle>
                    <Activity className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold text-green-600">
                      96.8%
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">AI accuracy</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">High Risk</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold text-orange-600">
                      12
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Flagged today</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Avg. Time</CardTitle>
                    <Clock className="h-4 w-4 text-blue-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold text-blue-600">
                      2.3s
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Per screening</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Detailed Analytics */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-emerald-600" />
                  AI Screener Analytics
                </CardTitle>
                <CardDescription>
                  Real-time screening performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">AI Performance Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Facial Recognition</span>
                        <span className="text-sm font-medium text-emerald-600">98.5%</span>
                      </div>
                      <Progress value={98.5} className="h-2" />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Symptom Detection</span>
                        <span className="text-sm font-medium text-cyan-600">94.2%</span>
                      </div>
                      <Progress value={94.2} className="h-2" />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Risk Assessment</span>
                        <span className="text-sm font-medium text-purple-600">96.8%</span>
                      </div>
                      <Progress value={96.8} className="h-2" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">System Status</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Camera Systems</span>
                        <span className="text-sm font-medium text-emerald-600">Online</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Thermal Sensors</span>
                        <span className="text-sm font-medium text-emerald-600">Online</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">AI Processing</span>
                        <span className="text-sm font-medium text-emerald-600">Active</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Database Sync</span>
                        <span className="text-sm font-medium text-emerald-600">Real-time</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}