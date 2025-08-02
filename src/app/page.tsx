"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { Progress } from '@/components/ui/progress'
import { 
  Globe, 
  AlertTriangle, 
  Users, 
  Plane, 
  Thermometer, 
  Activity,
  TrendingUp,
  TrendingDown,
  Zap,
  Shield,
  Clock,
  MapPin,
  Phone,
  Wifi,
  Server,
  Database
} from 'lucide-react'
import { motion } from 'framer-motion'

interface RiskData {
  country: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  passengerCount: number
  activeCases: number
  trend: 'up' | 'down' | 'stable'
}

interface OutbreakAlert {
  id: string
  country: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  title: string
  description: string
  issuedAt: string
  affectedAreas: string[]
}

interface FlightData {
  flightNumber: string
  origin: string
  arrivalTime: string
  highRiskPassengers: number
  totalPassengers: number
  status: 'SCHEDULED' | 'DEPARTED' | 'IN_FLIGHT' | 'ARRIVED' | 'DELAYED'
  progress: number
}

interface SystemStatus {
  component: string
  status: 'ONLINE' | 'DEGRADED' | 'OFFLINE'
  uptime: number
  lastCheck: string
}

export default function Dashboard() {
  const [riskData, setRiskData] = useState<RiskData[]>([])
  const [outbreakAlerts, setOutbreakAlerts] = useState<OutbreakAlert[]>([])
  const [flightData, setFlightData] = useState<FlightData[]>([])
  const [systemStatus, setSystemStatus] = useState<SystemStatus[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('24h')

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      
      setTimeout(() => {
        setRiskData([
          { country: 'Nigeria', riskLevel: 'HIGH', passengerCount: 45, activeCases: 1200, trend: 'up' },
          { country: 'India', riskLevel: 'MEDIUM', passengerCount: 78, activeCases: 800, trend: 'stable' },
          { country: 'Brazil', riskLevel: 'LOW', passengerCount: 32, activeCases: 200, trend: 'down' },
          { country: 'Kenya', riskLevel: 'CRITICAL', passengerCount: 23, activeCases: 2500, trend: 'up' },
          { country: 'Thailand', riskLevel: 'MEDIUM', passengerCount: 56, activeCases: 450, trend: 'up' },
        ])

        setOutbreakAlerts([
          {
            id: '1',
            country: 'Kenya',
            severity: 'CRITICAL',
            title: 'Malaria Outbreak - Coastal Region',
            description: 'Increased malaria cases reported in Mombasa and surrounding areas',
            issuedAt: '2024-01-15T10:00:00Z',
            affectedAreas: ['Mombasa', 'Kilifi', 'Kwale']
          },
          {
            id: '2',
            country: 'Nigeria',
            severity: 'HIGH',
            title: 'Seasonal Malaria Increase',
            description: 'Expected rise in malaria cases due to rainy season',
            issuedAt: '2024-01-14T14:30:00Z',
            affectedAreas: ['Lagos', 'Port Harcourt', 'Calabar']
          }
        ])

        setFlightData([
          { flightNumber: 'EK123', origin: 'Lagos', arrivalTime: '2024-01-15T15:30:00Z', highRiskPassengers: 3, totalPassengers: 45, status: 'IN_FLIGHT', progress: 75 },
          { flightNumber: 'EK456', origin: 'Mumbai', arrivalTime: '2024-01-15T16:45:00Z', highRiskPassengers: 2, totalPassengers: 78, status: 'DEPARTED', progress: 45 },
          { flightNumber: 'EK789', origin: 'Nairobi', arrivalTime: '2024-01-15T17:20:00Z', highRiskPassengers: 5, totalPassengers: 23, status: 'SCHEDULED', progress: 15 },
        ])

        setSystemStatus([
          { component: 'Quantum Prediction Engine', status: 'ONLINE', uptime: 99.9, lastCheck: '2 min ago' },
          { component: 'AI Health Screening', status: 'ONLINE', uptime: 99.8, lastCheck: '1 min ago' },
          { component: 'Database Systems', status: 'ONLINE', uptime: 99.9, lastCheck: '30 sec ago' },
          { component: 'WebSocket Server', status: 'ONLINE', uptime: 100, lastCheck: 'just now' },
        ])

        setLoading(false)
      }, 1500)
    }

    fetchData()
  }, [timeRange])

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'LOW': return 'bg-emerald-100 text-emerald-800 border-emerald-200'
      case 'MEDIUM': return 'bg-amber-100 text-amber-800 border-amber-200'
      case 'HIGH': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'CRITICAL': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'border-emerald-200 bg-emerald-50'
      case 'MEDIUM': return 'border-amber-200 bg-amber-50'
      case 'HIGH': return 'border-orange-200 bg-orange-50'
      case 'CRITICAL': return 'border-red-200 bg-red-50'
      default: return 'border-gray-200 bg-gray-50'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'text-emerald-600'
      case 'DEGRADED': return 'text-amber-600'
      case 'OFFLINE': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ONLINE': return <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
      case 'DEGRADED': return <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
      case 'OFFLINE': return <div className="w-2 h-2 bg-red-500 rounded-full"></div>
      default: return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
    }
  }

  const getFlightStatusColor = (status: string) => {
    switch (status) {
      case 'SCHEDULED': return 'bg-blue-100 text-blue-800'
      case 'DEPARTED': return 'bg-purple-100 text-purple-800'
      case 'IN_FLIGHT': return 'bg-cyan-100 text-cyan-800'
      case 'ARRIVED': return 'bg-emerald-100 text-emerald-800'
      case 'DELAYED': return 'bg-amber-100 text-amber-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const StatsCard = ({ title, value, icon: Icon, description, trend, color = "blue" }: {
    title: string
    value: string | number
    icon: any
    description: string
    trend?: 'up' | 'down' | 'stable'
    color?: string
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="relative overflow-hidden bg-gradient-to-br from-white to-gray-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <div className={`absolute inset-0 bg-gradient-to-r ${color === 'red' ? 'from-red-500/10 to-orange-500/10' : color === 'green' ? 'from-emerald-500/10 to-cyan-500/10' : 'from-blue-500/10 to-purple-500/10'} opacity-50`}></div>
        <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700">{title}</CardTitle>
          <div className={`p-2 rounded-lg bg-gradient-to-r ${color === 'red' ? 'from-red-500 to-orange-500' : color === 'green' ? 'from-emerald-500 to-cyan-500' : 'from-blue-500 to-purple-500'} text-white`}>
            <Icon className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent className="relative">
          <div className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            {value}
          </div>
          <div className="flex items-center space-x-2 mt-2">
            {trend === 'up' && <TrendingUp className="h-4 w-4 text-emerald-600" />}
            {trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
            <p className="text-xs text-gray-600">{description}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded w-64 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-48"></div>
            </div>
            <div className="h-10 bg-gray-200 rounded w-32"></div>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-12 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
          
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="bg-white rounded-xl p-6 shadow-lg h-96"></div>
            <div className="bg-white rounded-xl p-6 shadow-lg h-96"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-75"></div>
                <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                  <Shield className="h-8 w-8 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
                  Quantum Malaria Shield
                </h1>
                <p className="text-sm text-gray-600">Global Threat Intelligence Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-emerald-700">Live</span>
                </div>
                <Badge className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white border-0 shadow-lg">
                  System Active
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <select 
                  value={timeRange} 
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white"
                >
                  <option value="1h">Last Hour</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                </select>
                <Button variant="outline" size="sm" className="shadow-md">
                  <Database className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6 space-y-8">
        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Passengers Today"
            value="1,247"
            icon={Users}
            description="+12% from yesterday"
            trend="up"
            color="blue"
          />
          <StatsCard
            title="High Risk Passengers"
            value="23"
            icon={AlertTriangle}
            description="1.8% of total"
            trend="up"
            color="red"
          />
          <StatsCard
            title="Active Flights"
            value="18"
            icon={Plane}
            description="4 arrivals pending"
            trend="stable"
            color="blue"
          />
          <StatsCard
            title="Avg Screening Time"
            value="2.3s"
            icon={Thermometer}
            description="-15% improvement"
            trend="down"
            color="green"
          />
        </div>

        {/* System Status Overview */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <Server className="h-5 w-5" />
              System Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {systemStatus.map((system, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg p-4 shadow-md"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{system.component}</span>
                    {getStatusIcon(system.status)}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{system.uptime}%</div>
                  <div className="text-xs text-gray-500">Checked {system.lastCheck}</div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white p-1 rounded-xl shadow-lg">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg">
              Overview
            </TabsTrigger>
            <TabsTrigger value="risk-map" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg">
              Risk Map
            </TabsTrigger>
            <TabsTrigger value="flights" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg">
              Flight Monitor
            </TabsTrigger>
            <TabsTrigger value="alerts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg">
              Outbreak Alerts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Country Risk Assessment */}
              <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-xl">
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Country Risk Assessment
                  </CardTitle>
                  <CardDescription className="text-blue-100">
                    Real-time malaria risk levels by passenger origin
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {riskData.map((country, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-75"></div>
                            <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-full">
                              <Globe className="h-4 w-4 text-white" />
                            </div>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{country.country}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span>{country.passengerCount} passengers</span>
                              <span>•</span>
                              <span>{country.activeCases.toLocaleString()} active cases</span>
                              {country.trend === 'up' && <TrendingUp className="h-3 w-3 text-red-500" />}
                              {country.trend === 'down' && <TrendingDown className="h-3 w-3 text-emerald-500" />}
                            </div>
                          </div>
                        </div>
                        <Badge className={`${getRiskColor(country.riskLevel)} shadow-md`}>
                          {country.riskLevel}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Outbreak Alerts */}
              <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-xl">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Recent Outbreak Alerts
                  </CardTitle>
                  <CardDescription className="text-red-100">
                    WHO and local health authority notifications
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {outbreakAlerts.map((alert, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Alert className={`${getSeverityColor(alert.severity)} border-l-4 ${alert.severity === 'CRITICAL' ? 'border-l-red-500' : alert.severity === 'HIGH' ? 'border-l-orange-500' : 'border-l-amber-500'} shadow-md`}>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="font-semibold text-gray-900 mb-1">{alert.title}</p>
                                <p className="text-sm text-gray-700 mb-2">
                                  {alert.description}
                                </p>
                                <div className="flex items-center space-x-4 text-xs text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {alert.country}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {new Date(alert.issuedAt).toLocaleDateString()}
                                  </span>
                                </div>
                                {alert.affectedAreas.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {alert.affectedAreas.map((area, idx) => (
                                      <Badge key={idx} variant="outline" className="text-xs">
                                        {area}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                              <Badge variant="outline" className={`ml-4 ${alert.severity === 'CRITICAL' ? 'border-red-500 text-red-700' : alert.severity === 'HIGH' ? 'border-orange-500 text-orange-700' : 'border-amber-500 text-amber-700'}`}>
                                {alert.severity}
                              </Badge>
                            </div>
                          </AlertDescription>
                        </Alert>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="risk-map" className="space-y-6">
            <Card className="bg-white border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-600 to-cyan-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Global Risk Heatmap
                </CardTitle>
                <CardDescription className="text-green-100">
                  Interactive map showing malaria risk distribution worldwide
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 animate-pulse"></div>
                  <div className="relative text-center z-10">
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-75"></div>
                      <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full">
                        <Globe className="h-16 w-16 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Interactive World Map</h3>
                    <p className="text-gray-600 mb-4">Real-time global malaria risk visualization</p>
                    <div className="flex justify-center space-x-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                        <span>Low Risk</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                        <span>Medium Risk</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span>High Risk</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span>Critical Risk</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="flights" className="space-y-6">
            <Card className="bg-white border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  <Plane className="h-5 w-5" />
                  Flight Risk Monitor
                </CardTitle>
                <CardDescription className="text-cyan-100">
                  Real-time monitoring of incoming flights and passenger risk levels
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {flightData.map((flight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-center space-x-6">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-lg opacity-75"></div>
                          <div className="relative bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-full">
                            <Plane className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div>
                          <p className="text-xl font-bold text-gray-900">{flight.flightNumber}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              From {flight.origin}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Arrives {new Date(flight.arrivalTime).toLocaleTimeString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-3">
                        <div className="flex items-center space-x-3">
                          <Badge className={`${getFlightStatusColor(flight.status)} shadow-md`}>
                            {flight.status}
                          </Badge>
                          <div className="text-sm text-gray-600">
                            {flight.progress}% complete
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Risk Passengers</span>
                            <span className={`font-semibold ${flight.highRiskPassengers > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                              {flight.highRiskPassengers} / {flight.totalPassengers}
                            </span>
                          </div>
                          <Progress value={flight.progress} className="h-2" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Active Outbreak Alerts */}
              <Card className="bg-white border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-t-xl">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Active Outbreak Alerts
                  </CardTitle>
                  <CardDescription className="text-red-100">
                    Current malaria outbreak notifications requiring attention
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {outbreakAlerts.map((alert, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Alert className={`${getSeverityColor(alert.severity)} border-l-4 ${alert.severity === 'CRITICAL' ? 'border-l-red-500' : 'border-l-orange-500'} shadow-md`}>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="font-semibold text-gray-900 mb-1">{alert.title}</p>
                                <p className="text-sm text-gray-700 mb-2">
                                  {alert.description}
                                </p>
                                <div className="flex items-center space-x-4 text-xs text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {alert.country}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {new Date(alert.issuedAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                              <Badge variant="outline" className={`ml-4 ${alert.severity === 'CRITICAL' ? 'border-red-500 text-red-700' : 'border-orange-500 text-orange-700'}`}>
                                {alert.severity}
                              </Badge>
                            </div>
                          </AlertDescription>
                        </Alert>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card className="bg-white border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-t-xl">
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    System Status
                  </CardTitle>
                  <CardDescription className="text-emerald-100">
                    Real-time monitoring of quantum prediction systems
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {systemStatus.map((system, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200"
                      >
                        <div className="flex items-center space-x-4">
                          {getStatusIcon(system.status)}
                          <div>
                            <p className="font-semibold text-gray-900">{system.component}</p>
                            <p className="text-sm text-gray-600">Last check: {system.lastCheck}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getStatusColor(system.status)}`}>
                            {system.uptime}%
                          </div>
                          <Badge className={`${getStatusColor(system.status)} bg-opacity-10`}>
                            {system.status}
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}