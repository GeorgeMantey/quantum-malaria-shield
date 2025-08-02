"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeToggle } from '@/components/theme-toggle'
import { 
  Smartphone, 
  Shield, 
  MapPin, 
  Plane, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  Thermometer,
  Heart,
  Activity,
  User,
  QrCode,
  Camera,
  Bell,
  Settings,
  Home,
  Info,
  Phone,
  MessageSquare,
  Globe,
  Calendar,
  TrendingUp,
  TrendingDown,
  Zap,
  Scan
} from 'lucide-react'
import { motion } from 'framer-motion'

interface TravelStatus {
  id: string
  name: string
  flightNumber: string
  departure: string
  arrival: string
  status: 'CHECKED_IN' | 'BOARDING' | 'IN_FLIGHT' | 'LANDED' | 'CLEARED'
  healthStatus: 'CLEAR' | 'PENDING' | 'FLAGGED'
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH'
  lastUpdate: string
}

interface HealthAlert {
  id: string
  type: 'TRAVEL' | 'HEALTH' | 'SECURITY'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  title: string
  message: string
  timestamp: string
  read: boolean
  actionable: boolean
}

interface ScreeningRecord {
  id: string
  type: 'THERMAL' | 'FACIAL' | 'DOCUMENT' | 'QUESTIONNAIRE'
  result: 'CLEAR' | 'REVIEW' | 'FLAGGED'
  timestamp: string
  location: string
  officer: string
  details: string
}

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState('home')
  const [travelStatus, setTravelStatus] = useState<TravelStatus | null>(null)
  const [healthAlerts, setHealthAlerts] = useState<HealthAlert[]>([])
  const [screeningRecords, setScreeningRecords] = useState<ScreeningRecord[]>([])
  const [isScanning, setIsScanning] = useState(false)
  const [userLocation, setUserLocation] = useState<string>('')

  // Mock travel status data
  const mockTravelStatus: TravelStatus = {
    id: '1',
    name: 'John Doe',
    flightNumber: 'EK123',
    departure: 'Lagos (LOS)',
    arrival: 'Dubai (DXB)',
    status: 'CHECKED_IN',
    healthStatus: 'CLEAR',
    riskLevel: 'LOW',
    lastUpdate: new Date().toISOString()
  }

  // Mock health alerts
  const mockHealthAlerts: HealthAlert[] = [
    {
      id: '1',
      type: 'HEALTH',
      severity: 'MEDIUM',
      title: 'Health Screening Required',
      message: 'Please proceed to the health screening area before boarding.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
      read: false,
      actionable: true
    },
    {
      id: '2',
      type: 'TRAVEL',
      severity: 'LOW',
      title: 'Flight Boarding Soon',
      message: 'Your flight EK123 will begin boarding in 45 minutes at Gate B12.',
      timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // 1 hour ago
      read: true,
      actionable: false
    }
  ]

  // Mock screening records
  const mockScreeningRecords: ScreeningRecord[] = [
    {
      id: '1',
      type: 'THERMAL',
      result: 'CLEAR',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      location: 'Terminal 1, Check-in Area',
      officer: 'AI Health Screener',
      details: 'Temperature: 36.8°C - Normal range'
    },
    {
      id: '2',
      type: 'DOCUMENT',
      result: 'CLEAR',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
      location: 'Document Check Counter',
      officer: 'Immigration Officer',
      details: 'Travel documents verified and approved'
    }
  ]

  useEffect(() => {
    // Initialize mock data
    setTravelStatus(mockTravelStatus)
    setHealthAlerts(mockHealthAlerts)
    setScreeningRecords(mockScreeningRecords)
    
    // Get user location (mock)
    setUserLocation('Dubai International Airport - Terminal 1')
  }, [])

  const startQRScan = () => {
    setIsScanning(true)
    // Simulate QR scanning
    setTimeout(() => {
      setIsScanning(false)
      alert('QR Code scanned successfully! Health status updated.')
    }, 3000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CLEAR': return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800'
      case 'PENDING': return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800'
      case 'FLAGGED': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800'
      case 'CHECKED_IN': return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800'
      case 'BOARDING': return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800'
      case 'IN_FLIGHT': return 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900/20 dark:text-cyan-300 dark:border-cyan-800'
      case 'LANDED': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800'
      case 'CLEARED': return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800'
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/10'
      case 'MEDIUM': return 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/10'
      case 'HIGH': return 'border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/10'
      case 'CRITICAL': return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/10'
      default: return 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'CLEAR': return <CheckCircle className="h-4 w-4 text-emerald-600" />
      case 'PENDING': return <Clock className="h-4 w-4 text-amber-600" />
      case 'FLAGGED': return <AlertTriangle className="h-4 w-4 text-red-600" />
      default: return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-gray-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl blur-lg opacity-75 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-blue-600 to-emerald-600 p-2 rounded-xl">
                  <Smartphone className="h-6 w-6 text-white" />
                </div>
              </motion.div>
              <div>
                <motion.h1 
                  className="text-xl font-bold bg-gradient-to-r from-blue-900 to-emerald-900 dark:from-blue-400 dark:to-emerald-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  TravelSafe
                </motion.h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">Malaria Protection App</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              </motion.div>
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-4 animate-fade-in">
        {/* Quick Status Card */}
        {travelStatus && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">{travelStatus.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{travelStatus.flightNumber}</p>
                  </div>
                  <Badge className={getStatusColor(travelStatus.healthStatus)}>
                    {travelStatus.healthStatus}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">From</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{travelStatus.departure}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">To</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{travelStatus.arrival}</p>
                  </div>
                </div>
                
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{userLocation}</span>
                  </div>
                  <Badge className={getStatusColor(travelStatus.status)}>
                    {travelStatus.status.replace('_', ' ')}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 gap-4 mb-6"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              onClick={startQRScan}
              disabled={isScanning}
              className="w-full h-20 bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center"
            >
              {isScanning ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              ) : (
                <QrCode className="h-6 w-6 mb-1" />
              )}
              <span className="text-xs">Scan QR Code</span>
            </Button>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button className="w-full h-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center">
              <Phone className="h-6 w-6 mb-1" />
              <span className="text-xs">Emergency Help</span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Health Status Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
        >
          <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Heart className="h-5 w-5 text-red-600" />
                Health Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center mb-1">
                    <Thermometer className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-gray-100">36.8°C</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Temperature</div>
                </div>
                <div>
                  <div className="flex items-center justify-center mb-1">
                    <Heart className="h-5 w-5 text-pink-600" />
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-gray-100">72</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Heart Rate</div>
                </div>
                <div>
                  <div className="flex items-center justify-center mb-1">
                    <Activity className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-gray-100">Low</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Risk Level</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 bg-white dark:bg-gray-800 p-1 rounded-xl shadow-lg">
            <TabsTrigger value="alerts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <AlertTriangle className="h-4 w-4 mr-1" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="screening" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Scan className="h-4 w-4 mr-1" />
              Screening
            </TabsTrigger>
            <TabsTrigger value="travel" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Plane className="h-4 w-4 mr-1" />
              Travel
            </TabsTrigger>
            <TabsTrigger value="info" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Info className="h-4 w-4 mr-1" />
              Info
            </TabsTrigger>
          </TabsList>

          <TabsContent value="alerts" className="space-y-4">
            {healthAlerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Alert className={`${getSeverityColor(alert.severity)} border-l-4 ${!alert.read ? 'border-l-blue-500' : 'border-l-gray-500'} shadow-md`}>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="font-semibold text-gray-900 dark:text-gray-100">{alert.title}</p>
                          {!alert.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{alert.message}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          {new Date(alert.timestamp).toLocaleString()}
                        </p>
                      </div>
                      {alert.actionable && (
                        <Button size="sm" className="ml-2 bg-blue-600 hover:bg-blue-700 text-white">
                          Act
                        </Button>
                      )}
                    </div>
                  </AlertDescription>
                </Alert>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="screening" className="space-y-4">
            {screeningRecords.map((record, index) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(record.result)}
                        <span className="font-medium text-gray-900 dark:text-gray-100">{record.type}</span>
                      </div>
                      <Badge className={getStatusColor(record.result)}>
                        {record.result}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{record.details}</p>
                    <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                      <span>{record.location}</span>
                      <span>{new Date(record.timestamp).toLocaleString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="travel" className="space-y-4">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Flight Information</h4>
                {travelStatus && (
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Flight</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{travelStatus.flightNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Route</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{travelStatus.departure} → {travelStatus.arrival}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                      <Badge className={getStatusColor(travelStatus.status)}>
                        {travelStatus.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Health Clearance</span>
                      <Badge className={getStatusColor(travelStatus.healthStatus)}>
                        {travelStatus.healthStatus}
                      </Badge>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Travel Requirements</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    <span className="text-gray-700 dark:text-gray-300">Valid passport</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    <span className="text-gray-700 dark:text-gray-300">Visa requirements met</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    <span className="text-gray-700 dark:text-gray-300">Health screening completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-600" />
                    <span className="text-gray-700 dark:text-gray-300">COVID test results pending</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="info" className="space-y-4">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">About TravelSafe</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  TravelSafe is your comprehensive malaria protection companion for international travel. 
                  Our AI-powered system provides real-time health screening, threat intelligence, and 
                  travel assistance to keep you safe during your journey.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <span className="text-gray-700 dark:text-gray-300">Real-time health monitoring</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-emerald-600" />
                    <span className="text-gray-700 dark:text-gray-300">Global threat intelligence</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-purple-600" />
                    <span className="text-gray-700 dark:text-gray-300">AI-powered screening</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Emergency Contacts</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Airport Medical</span>
                    <span className="text-blue-600 font-medium">+971-4-123-4567</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Emergency Services</span>
                    <span className="text-red-600 font-medium">998</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Travel Support</span>
                    <span className="text-green-600 font-medium">+971-4-987-6543</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-4 py-2">
          {[
            { icon: Home, label: 'Home', tab: 'home' },
            { icon: AlertTriangle, label: 'Alerts', tab: 'alerts' },
            { icon: Scan, label: 'Screening', tab: 'screening' },
            { icon: Settings, label: 'Settings', tab: 'settings' }
          ].map((item, index) => (
            <motion.button
              key={item.tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(item.tab)}
              className={`flex flex-col items-center py-2 rounded-lg transition-colors ${
                activeTab === item.tab 
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              <item.icon className="h-5 w-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}