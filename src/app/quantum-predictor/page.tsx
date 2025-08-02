"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ThemeToggle } from '@/components/theme-toggle'
import { 
  Activity, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Zap,
  Globe,
  Calendar,
  MapPin,
  Thermometer,
  Users,
  Target,
  BarChart3,
  LineChart,
  PieChart
} from 'lucide-react'
import { motion } from 'framer-motion'

interface PredictionData {
  region: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  probability: number
  confidence: number
  timeframe: string
  factors: string[]
  recommendations: string[]
}

interface OutbreakPrediction {
  id: string
  location: string
  predictedDate: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  affectedPopulation: number
  confidence: number
  quantumAccuracy: number
  mitigationSteps: string[]
}

export default function QuantumDiseasePredictor() {
  const [isPredicting, setIsPredicting] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState('dubai')
  const [predictionData, setPredictionData] = useState<PredictionData | null>(null)
  const [outbreakPredictions, setOutbreakPredictions] = useState<OutbreakPrediction[]>([])
  const [quantumStatus, setQuantumStatus] = useState('ready')

  // Mock data for regions
  const regions = [
    { id: 'dubai', name: 'Dubai', coordinates: '25.2048° N, 55.2708° E' },
    { id: 'abu-dhabi', name: 'Abu Dhabi', coordinates: '24.4539° N, 54.3773° E' },
    { id: 'sharjah', name: 'Sharjah', coordinates: '25.3573° N, 55.4033° E' },
    { id: 'ajman', name: 'Ajman', coordinates: '25.4052° N, 55.5136° E' }
  ]

  // Mock outbreak predictions
  const mockOutbreakPredictions: OutbreakPrediction[] = [
    {
      id: '1',
      location: 'Dubai International Airport',
      predictedDate: '2024-02-15',
      severity: 'MEDIUM',
      affectedPopulation: 12500,
      confidence: 87,
      quantumAccuracy: 94,
      mitigationSteps: [
        'Increase thermal screening at all terminals',
        'Deploy additional health officers',
        'Enhance vector control measures',
        'Prepare isolation facilities'
      ]
    },
    {
      id: '2',
      location: 'Al Maktoum International Airport',
      predictedDate: '2024-02-20',
      severity: 'HIGH',
      affectedPopulation: 8500,
      confidence: 92,
      quantumAccuracy: 96,
      mitigationSteps: [
        'Implement 24/7 health monitoring',
        'Quarantine high-risk flights',
        'Activate emergency response protocols',
        'Coordinate with WHO regional office'
      ]
    }
  ]

  useEffect(() => {
    // Initialize with mock data
    setOutbreakPredictions(mockOutbreakPredictions)
  }, [])

  const runQuantumPrediction = async () => {
    setIsPredicting(true)
    setQuantumStatus('processing')
    
    // Simulate quantum processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Mock prediction result
    const mockPrediction: PredictionData = {
      region: regions.find(r => r.id === selectedRegion)?.name || 'Dubai',
      riskLevel: 'MEDIUM',
      probability: 67,
      confidence: 89,
      timeframe: 'Next 30 days',
      factors: [
        'Increased travel from high-risk regions',
        'Seasonal temperature patterns',
        'Vector breeding conditions',
        'Population density factors'
      ],
      recommendations: [
        'Enhance surveillance at entry points',
        'Increase public awareness campaigns',
        'Prepare medical response teams',
        'Monitor environmental conditions'
      ]
    }
    
    setPredictionData(mockPrediction)
    setQuantumStatus('complete')
    setIsPredicting(false)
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

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20'
      case 'MEDIUM': return 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/20'
      case 'HIGH': return 'text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-900/20'
      case 'CRITICAL': return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20'
      default: return 'text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-800'
    }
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
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur-lg opacity-75 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-xl">
                  <Zap className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <div>
                <motion.h1 
                  className="text-2xl font-bold bg-gradient-to-r from-purple-900 to-blue-900 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  Quantum Disease Predictor
                </motion.h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Advanced AI-Powered Outbreak Forecasting</p>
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
                <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0 shadow-lg">
                  Quantum Active
                </Badge>
              </motion.div>
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6 animate-fade-in">
        <Tabs defaultValue="predictor" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white dark:bg-gray-800 p-1 rounded-xl shadow-lg">
            <TabsTrigger value="predictor" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Quantum Predictor
            </TabsTrigger>
            <TabsTrigger value="outbreaks" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Outbreak Forecasts
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="predictor" className="space-y-6">
            {/* Quantum Predictor Interface */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Control Panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-1"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Quantum Control Panel
                    </CardTitle>
                    <CardDescription className="text-purple-100">
                      Configure quantum prediction parameters
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Select Region
                      </label>
                      <select 
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        {regions.map(region => (
                          <option key={region.id} value={region.id}>
                            {region.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Prediction Timeframe
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                        <option value="7">Next 7 days</option>
                        <option value="30" selected>Next 30 days</option>
                        <option value="90">Next 90 days</option>
                        <option value="365">Next year</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Quantum Model Type
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                        <option value="hybrid">Hybrid Quantum-Classical</option>
                        <option value="quantum">Pure Quantum</option>
                        <option value="enhanced">Quantum Enhanced AI</option>
                      </select>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        onClick={runQuantumPrediction}
                        disabled={isPredicting}
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isPredicting ? (
                          <div className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Processing...
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            Run Quantum Prediction
                          </div>
                        )}
                      </Button>
                    </motion.div>

                    {quantumStatus === 'processing' && (
                      <Alert className="border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-900/20">
                        <Zap className="h-4 w-4 text-purple-600" />
                        <AlertDescription className="text-purple-800 dark:text-purple-200">
                          Quantum algorithms are analyzing multiple dimensions of data...
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Results Panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-2"
              >
                {predictionData ? (
                  <div className="space-y-6">
                    {/* Risk Assessment */}
                    <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5 text-purple-600" />
                          Risk Assessment for {predictionData.region}
                        </CardTitle>
                        <CardDescription>
                          Quantum-powered disease outbreak prediction
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Risk Level</span>
                              <Badge className={getRiskColor(predictionData.riskLevel)}>
                                {predictionData.riskLevel}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Probability</span>
                              <span className="text-lg font-bold text-purple-600">{predictionData.probability}%</span>
                            </div>
                            <Progress value={predictionData.probability} className="h-2" />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Confidence</span>
                              <span className="text-lg font-bold text-blue-600">{predictionData.confidence}%</span>
                            </div>
                            <Progress value={predictionData.confidence} className="h-2" />
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Timeframe</span>
                              <span className="text-sm text-gray-600 dark:text-gray-400">{predictionData.timeframe}</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Key Factors</h4>
                            <ul className="space-y-1">
                              {predictionData.factors.map((factor, index) => (
                                <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                                  {factor}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Recommendations</h4>
                            <ul className="space-y-1">
                              {predictionData.recommendations.map((rec, index) => (
                                <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                    <CardContent className="p-12 text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center"
                      >
                        <Zap className="h-8 w-8 text-white" />
                      </motion.div>
                      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Ready for Quantum Analysis
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Configure your prediction parameters and run the quantum algorithm to generate outbreak forecasts.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="outbreaks" className="space-y-6">
            {/* Outbreak Forecasts */}
            <div className="grid gap-6">
              {outbreakPredictions.map((prediction, index) => (
                <motion.div
                  key={prediction.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-purple-600" />
                            {prediction.location}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Calendar className="h-4 w-4" />
                            Predicted: {prediction.predictedDate}
                          </CardDescription>
                        </div>
                        <Badge className={getRiskColor(prediction.severity)}>
                          {prediction.severity}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid gap-6 md:grid-cols-3">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Affected Population</span>
                            <span className="text-lg font-bold text-purple-600">{prediction.affectedPopulation.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Confidence</span>
                            <span className="text-lg font-bold text-blue-600">{prediction.confidence}%</span>
                          </div>
                          <Progress value={prediction.confidence} className="h-2" />
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantum Accuracy</span>
                            <span className="text-lg font-bold text-green-600">{prediction.quantumAccuracy}%</span>
                          </div>
                          <Progress value={prediction.quantumAccuracy} className="h-2" />
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4 text-green-600" />
                            <span className="text-xs text-gray-600 dark:text-gray-400">Quantum-enhanced prediction</span>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Mitigation Steps</h4>
                          <ul className="space-y-1">
                            {prediction.mitigationSteps.slice(0, 3).map((step, index) => (
                              <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                                {step}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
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
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Predictions Made</CardTitle>
                    <BarChart3 className="h-4 w-4 text-purple-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold bg-gradient-to-r from-purple-900 to-blue-900 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
                      1,247
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">+12% from last week</p>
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
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Accuracy Rate</CardTitle>
                    <LineChart className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold text-green-600">
                      94.2%
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Quantum enhanced</p>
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
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">High Risk Alerts</CardTitle>
                    <PieChart className="h-4 w-4 text-orange-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold text-orange-600">
                      23
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Requires attention</p>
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
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Regions Monitored</CardTitle>
                    <Globe className="h-4 w-4 text-blue-600" />
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="text-2xl font-bold text-blue-600">
                      47
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Global coverage</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Detailed Analytics */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-purple-600" />
                  Quantum Analytics Dashboard
                </CardTitle>
                <CardDescription>
                  Advanced analytics powered by quantum computing
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">Quantum Processing Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Qubit Utilization</span>
                        <span className="text-sm font-medium text-purple-600">87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Entanglement Efficiency</span>
                        <span className="text-sm font-medium text-blue-600">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Quantum Coherence</span>
                        <span className="text-sm font-medium text-green-600">95%</span>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">Model Performance</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Prediction Speed</span>
                        <span className="text-sm font-medium text-purple-600">2.3s</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Data Processing</span>
                        <span className="text-sm font-medium text-blue-600">1.2TB/day</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">API Requests</span>
                        <span className="text-sm font-medium text-green-600">45,234</span>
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