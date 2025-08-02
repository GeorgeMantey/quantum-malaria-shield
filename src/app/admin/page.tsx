"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ThemeToggle } from '@/components/theme-toggle'
import { 
  Users, 
  AlertTriangle, 
  Shield, 
  Activity, 
  Search, 
  Download,
  Eye,
  Edit,
  Trash2,
  Calendar,
  MapPin,
  Thermometer,
  Plane,
  TrendingUp,
  TrendingDown,
  Zap,
  Clock,
  Globe,
  Radar,
  Satellite,
  Shield as Virus,
  ShieldAlert,
  Map,
  BarChart3,
  LineChart,
  PieChart,
  Filter
} from 'lucide-react'
import { motion } from 'framer-motion'

interface Passenger {
  id: string
  name: string
  passportNumber: string
  age: number
  nationality: string
  originCountry: string
  flightNumber: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  lastScreening: string
  zone: string
}

interface Screening {
  id: string
  passengerName: string
  passportNumber: string
  screeningType: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  temperature?: number
  symptoms: string[]
  screeningDate: string
  screenedBy: string
  zone: string
}

interface Alert {
  id: string
  type: 'SECURITY' | 'HEALTH' | 'SYSTEM'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  title: string
  description: string
  timestamp: string
  resolved: boolean
}

interface User {
  id: string
  name: string
  email: string
  role: 'STAFF' | 'HEALTH_OFFICER' | 'ADMIN' | 'SUPER_ADMIN'
  lastLogin: string
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
}

interface ThreatAlert {
  id: string
  type: 'MALARIA' | 'DENGUE' | 'ZIKA' | 'COVID' | 'OTHER'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  title: string
  description: string
  location: string
  coordinates: string
  affectedArea: string
  timestamp: string
  source: 'WHO' | 'CDC' | 'LOCAL' | 'AI_PREDICTION'
  verified: boolean
  responseRequired: boolean
  affectedPopulation: number
  recommendedActions: string[]
}

interface Hotspot {
  id: string
  name: string
  location: string
  coordinates: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  activeCases: number
  lastReported: string
  trend: 'INCREASING' | 'STABLE' | 'DECREASING'
  radius: number
  nearbyAirports: string[]
}

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedZone, setSelectedZone] = useState('all')
  const [dateRange, setDateRange] = useState('today')

  // Mock data
  const [passengers, setPassengers] = useState<Passenger[]>([
    {
      id: '1',
      name: 'John Doe',
      passportNumber: 'AB123456',
      age: 35,
      nationality: 'Nigerian',
      originCountry: 'Nigeria',
      flightNumber: 'EK123',
      riskLevel: 'HIGH',
      lastScreening: '2024-01-15T10:30:00Z',
      zone: 'Terminal 1'
    },
    {
      id: '2',
      name: 'Jane Smith',
      passportNumber: 'CD789012',
      age: 28,
      nationality: 'Indian',
      originCountry: 'India',
      flightNumber: 'EK456',
      riskLevel: 'MEDIUM',
      lastScreening: '2024-01-15T11:15:00Z',
      zone: 'Terminal 2'
    },
    {
      id: '3',
      name: 'Ahmed Hassan',
      passportNumber: 'EF345678',
      age: 42,
      nationality: 'Kenyan',
      originCountry: 'Kenya',
      flightNumber: 'EK789',
      riskLevel: 'CRITICAL',
      lastScreening: '2024-01-15T12:00:00Z',
      zone: 'Terminal 3'
    }
  ])

  const [screenings, setScreenings] = useState<Screening[]>([
    {
      id: '1',
      passengerName: 'John Doe',
      passportNumber: 'AB123456',
      screeningType: 'THERMAL',
      riskLevel: 'HIGH',
      temperature: 38.2,
      symptoms: ['Fever', 'Headache'],
      screeningDate: '2024-01-15T10:30:00Z',
      screenedBy: 'Dr. Sarah Johnson',
      zone: 'Terminal 1'
    },
    {
      id: '2',
      passengerName: 'Jane Smith',
      passportNumber: 'CD789012',
      screeningType: 'FACIAL',
      riskLevel: 'MEDIUM',
      symptoms: ['Fatigue'],
      screeningDate: '2024-01-15T11:15:00Z',
      screenedBy: 'Nurse Ahmed Ali',
      zone: 'Terminal 2'
    }
  ])

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'HEALTH',
      severity: 'CRITICAL',
      title: 'Critical Risk Passenger Detected',
      description: 'Passenger Ahmed Hassan (EK789) flagged with critical malaria risk',
      timestamp: '2024-01-15T12:05:00Z',
      resolved: false
    },
    {
      id: '2',
      type: 'SECURITY',
      severity: 'HIGH',
      title: 'Unauthorized Access Attempt',
      description: 'Failed login attempt detected from unknown IP address',
      timestamp: '2024-01-15T11:30:00Z',
      resolved: true
    }
  ])

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@dubai-airports.ae',
      role: 'HEALTH_OFFICER',
      lastLogin: '2024-01-15T10:00:00Z',
      status: 'ACTIVE'
    },
    {
      id: '2',
      name: 'Nurse Ahmed Ali',
      email: 'ahmed.ali@dubai-airports.ae',
      role: 'STAFF',
      lastLogin: '2024-01-15T09:30:00Z',
      status: 'ACTIVE'
    }
  ])

  const [threatAlerts, setThreatAlerts] = useState<ThreatAlert[]>([
    {
      id: '1',
      type: 'MALARIA',
      severity: 'HIGH',
      title: 'Malaria Outbreak in Lagos',
      description: 'Increased malaria cases reported in Lagos, Nigeria. High risk for travelers from this region.',
      location: 'Lagos, Nigeria',
      coordinates: '6.5244° N, 3.3792° E',
      affectedArea: 'Metropolitan Lagos',
      timestamp: '2024-01-15T08:00:00Z',
      source: 'WHO',
      verified: true,
      responseRequired: true,
      affectedPopulation: 25000,
      recommendedActions: [
        'Enhanced screening for flights from Lagos',
        'Distribute preventive medications',
        'Increase public awareness campaigns'
      ]
    },
    {
      id: '2',
      type: 'DENGUE',
      severity: 'MEDIUM',
      title: 'Dengue Fever Alert - Mumbai',
      description: 'Seasonal dengue fever cases increasing in Mumbai, India.',
      location: 'Mumbai, India',
      coordinates: '19.0760° N, 72.8777° E',
      affectedArea: 'Western Mumbai',
      timestamp: '2024-01-15T06:00:00Z',
      source: 'CDC',
      verified: true,
      responseRequired: false,
      affectedPopulation: 8500,
      recommendedActions: [
        'Monitor passengers from Mumbai for symptoms',
        'Prepare medical response teams'
      ]
    }
  ])

  const [hotspots, setHotspots] = useState<Hotspot[]>([
    {
      id: '1',
      name: 'Lagos International Airport Zone',
      location: 'Lagos, Nigeria',
      coordinates: '6.5774° N, 3.3215° E',
      riskLevel: 'HIGH',
      activeCases: 347,
      lastReported: '2024-01-15T07:30:00Z',
      trend: 'INCREASING',
      radius: 50,
      nearbyAirports: ['LOS', 'DXB']
    },
    {
      id: '2',
      name: 'Mumbai Metropolitan Area',
      location: 'Mumbai, India',
      coordinates: '19.0760° N, 72.8777° E',
      riskLevel: 'MEDIUM',
      activeCases: 156,
      lastReported: '2024-01-15T05:45:00Z',
      trend: 'STABLE',
      radius: 75,
      nearbyAirports: ['BOM', 'DXB']
    }
  ])

  const stats = {
    totalPassengers: 1247,
    highRiskPassengers: 23,
    screeningsToday: 156,
    activeAlerts: 2,
    systemUptime: '99.9%'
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
      case 'LOW': return 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/10'
      case 'MEDIUM': return 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/10'
      case 'HIGH': return 'border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/10'
      case 'CRITICAL': return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/10'
      default: return 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
      case 'INACTIVE': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
      case 'SUSPENDED': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  const getThreatTypeColor = (type: string) => {
    switch (type) {
      case 'MALARIA': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800'
      case 'DENGUE': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800'
      case 'ZIKA': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800'
      case 'COVID': return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800'
      case 'OTHER': return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'INCREASING': return <TrendingUp className="h-4 w-4 text-red-600" />
      case 'DECREASING': return <TrendingDown className="h-4 w-4 text-emerald-600" />
      case 'STABLE': return <BarChart3 className="h-4 w-4 text-blue-600" />
      default: return <BarChart3 className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredPassengers = passengers.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.passportNumber.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
                  <Shield className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <div>
                <motion.h1 
                  className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  Admin Portal
                </motion.h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Dubai Airport Health Authority</p>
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
                  System Active
                </Badge>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </motion.div>
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6 animate-fade-in">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white dark:bg-gray-800 p-1 rounded-xl shadow-lg">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="passengers" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Passengers
            </TabsTrigger>
            <TabsTrigger value="screenings" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Screenings
            </TabsTrigger>
            <TabsTrigger value="threats" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Threat Intel
            </TabsTrigger>
            <TabsTrigger value="alerts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Alerts
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              Users
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Passengers</CardTitle>
                    <motion.div 
                      className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Users className="h-4 w-4" />
                    </motion.div>
                  </CardHeader>
                  <CardContent className="relative">
                    <motion.div 
                      className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent"
                      whileHover={{ scale: 1.05 }}
                    >
                      {stats.totalPassengers}
                    </motion.div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Today</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-orange-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">High Risk</CardTitle>
                    <motion.div 
                      className="p-2 rounded-lg bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <AlertTriangle className="h-4 w-4" />
                    </motion.div>
                  </CardHeader>
                  <CardContent className="relative">
                    <motion.div 
                      className="text-2xl font-bold text-red-600 dark:text-red-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      {stats.highRiskPassengers}
                    </motion.div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Requires attention</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Screenings</CardTitle>
                    <motion.div 
                      className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Thermometer className="h-4 w-4" />
                    </motion.div>
                  </CardHeader>
                  <CardContent className="relative">
                    <motion.div 
                      className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent"
                      whileHover={{ scale: 1.05 }}
                    >
                      {stats.screeningsToday}
                    </motion.div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Completed today</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">Active Alerts</CardTitle>
                    <motion.div 
                      className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Activity className="h-4 w-4" />
                    </motion.div>
                  </CardHeader>
                  <CardContent className="relative">
                    <motion.div 
                      className="text-2xl font-bold text-orange-600 dark:text-orange-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      {stats.activeAlerts}
                    </motion.div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Unresolved</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="group"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300 rounded-lg"></div>
                  <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">System Uptime</CardTitle>
                    <motion.div 
                      className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Shield className="h-4 w-4" />
                    </motion.div>
                  </CardHeader>
                  <CardContent className="relative">
                    <motion.div 
                      className="text-2xl font-bold text-green-600 dark:text-green-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      {stats.systemUptime}
                    </motion.div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Last 30 days</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Recent Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-xl">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Recent Alerts
                  </CardTitle>
                  <CardDescription className="text-red-100">
                    Latest system and health alerts requiring attention
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {alerts.slice(0, 3).map((alert, index) => (
                      <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.01 }}
                      >
                        <Alert className={`${getSeverityColor(alert.severity)} border-l-4 ${alert.severity === 'CRITICAL' ? 'border-l-red-500' : alert.severity === 'HIGH' ? 'border-l-orange-500' : 'border-l-amber-500'} shadow-md`}>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="font-semibold text-gray-900 dark:text-gray-100">{alert.title}</p>
                                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                                  {alert.description}
                                </p>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                                  {new Date(alert.timestamp).toLocaleString()}
                                </p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="text-xs">
                                  {alert.severity}
                                </Badge>
                                <Badge variant={alert.resolved ? "default" : "destructive"} className="text-xs">
                                  {alert.resolved ? "Resolved" : "Active"}
                                </Badge>
                              </div>
                            </div>
                          </AlertDescription>
                        </Alert>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* High Risk Passengers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-t-xl">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    High Risk Passengers
                  </CardTitle>
                  <CardDescription className="text-orange-100">
                    Passengers requiring immediate attention
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Passport</TableHead>
                        <TableHead>Flight</TableHead>
                        <TableHead>Risk Level</TableHead>
                        <TableHead>Zone</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {passengers
                        .filter(p => p.riskLevel === 'HIGH' || p.riskLevel === 'CRITICAL')
                        .slice(0, 5)
                        .map((passenger, index) => (
                          <motion.tr
                            key={passenger.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.01 }}
                            className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                          >
                            <TableCell className="font-medium text-gray-900 dark:text-gray-100">{passenger.name}</TableCell>
                            <TableCell className="text-gray-700 dark:text-gray-300">{passenger.passportNumber}</TableCell>
                            <TableCell className="text-gray-700 dark:text-gray-300">{passenger.flightNumber}</TableCell>
                            <TableCell>
                              <Badge className={`${getRiskColor(passenger.riskLevel)} shadow-md`}>
                                {passenger.riskLevel}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-gray-700 dark:text-gray-300">{passenger.zone}</TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                  <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </motion.div>
                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                  <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                </motion.div>
                              </div>
                            </TableCell>
                          </motion.tr>
                        ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="passengers" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Passenger Management
                </CardTitle>
                <CardDescription className="text-blue-100">
                  View and manage all passenger records and risk assessments
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Filters */}
                <div className="flex space-x-4">
                  <div className="flex-1">
                    <Label htmlFor="search">Search Passengers</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                      <Input
                        id="search"
                        placeholder="Search by name or passport number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 dark:focus:ring-blue-800"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="zone">Zone</Label>
                    <Select value={selectedZone} onValueChange={setSelectedZone}>
                      <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 dark:focus:ring-blue-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Zones</SelectItem>
                        <SelectItem value="Terminal 1">Terminal 1</SelectItem>
                        <SelectItem value="Terminal 2">Terminal 2</SelectItem>
                        <SelectItem value="Terminal 3">Terminal 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Passenger Table */}
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-700/50">
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Name</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Passport</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Nationality</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Origin</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Flight</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Risk Level</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Zone</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Last Screening</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPassengers.map((passenger, index) => (
                        <motion.tr
                          key={passenger.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ scale: 1.01 }}
                          className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                        >
                          <TableCell className="font-medium text-gray-900 dark:text-gray-100">{passenger.name}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{passenger.passportNumber}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{passenger.nationality}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{passenger.originCountry}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{passenger.flightNumber}</TableCell>
                          <TableCell>
                            <Badge className={`${getRiskColor(passenger.riskLevel)} shadow-md`}>
                              {passenger.riskLevel}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{passenger.zone}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            {new Date(passenger.lastScreening).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </motion.div>
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </motion.div>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          </TabsContent>

          <TabsContent value="screenings" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="h-5 w-5" />
                  Health Screening Records
                </CardTitle>
                <CardDescription className="text-emerald-100">
                  View all health screening results and AI analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-700/50">
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Passenger</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Passport</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Screening Type</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Risk Level</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Temperature</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Symptoms</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Screened By</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Date</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {screenings.map((screening, index) => (
                        <motion.tr
                          key={screening.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ scale: 1.01 }}
                          className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                        >
                          <TableCell className="font-medium text-gray-900 dark:text-gray-100">{screening.passengerName}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{screening.passportNumber}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{screening.screeningType}</TableCell>
                          <TableCell>
                            <Badge className={`${getRiskColor(screening.riskLevel)} shadow-md`}>
                              {screening.riskLevel}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{screening.temperature || 'N/A'}°C</TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {screening.symptoms.slice(0, 2).map((symptom, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {symptom}
                                </Badge>
                              ))}
                              {screening.symptoms.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{screening.symptoms.length - 2}
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{screening.screenedBy}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            {new Date(screening.screeningDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </motion.div>
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </motion.div>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          </TabsContent>

          <TabsContent value="threats" className="space-y-6">
            {/* Threat Intelligence Dashboard */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Live Threat Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-2"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <Map className="h-5 w-5" />
                      Global Threat Map
                    </CardTitle>
                    <CardDescription className="text-red-100">
                      Real-time malaria threat visualization worldwide
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="relative bg-gray-100 dark:bg-gray-700 rounded-lg h-96 flex items-center justify-center">
                      <div className="text-center">
                        <Satellite className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 dark:text-gray-400">Interactive threat map visualization</p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Real-time outbreak tracking and hotspot identification</p>
                      </div>
                      
                      {/* Simulated threat indicators */}
                      <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                      <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span className="text-gray-600 dark:text-gray-400">Critical</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                          <span className="text-gray-600 dark:text-gray-400">High</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span className="text-gray-600 dark:text-gray-400">Medium</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Radar className="h-4 w-4" />
                        <span>Live Tracking</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Threat Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-6"
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <ShieldAlert className="h-5 w-5" />
                      Active Threats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Malaria</span>
                        <Badge className="bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800">
                          2 Active
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Dengue</span>
                        <Badge className="bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800">
                          1 Active
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Other</span>
                        <Badge className="bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700">
                          0 Active
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Affected</span>
                        <span className="text-lg font-bold text-red-600">33,500</span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Population at risk</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-xl">
                    <CardTitle className="flex items-center gap-2">
                      <Virus className="h-5 w-5" />
                      Risk Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Dubai Risk Level</span>
                        <Badge className="bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800">
                          MEDIUM
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Alert Status</span>
                        <Badge className="bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800">
                          MONITOR
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Last Update</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">2 min ago</span>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Hotspots and Alerts */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Active Hotspots */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Radar className="h-5 w-5 text-red-600" />
                      Active Hotspots
                    </CardTitle>
                    <CardDescription>
                      High-risk areas requiring monitoring
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {hotspots.map((hotspot, index) => (
                        <motion.div
                          key={hotspot.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-gray-700 dark:text-gray-300">{hotspot.name}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{hotspot.location}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge className={getRiskColor(hotspot.riskLevel)}>
                                  {hotspot.riskLevel}
                                </Badge>
                                <div className="flex items-center gap-1">
                                  {getTrendIcon(hotspot.trend)}
                                  <span className="text-xs text-gray-600 dark:text-gray-400">{hotspot.trend}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-red-600">{hotspot.activeCases}</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">Active cases</div>
                            </div>
                          </div>
                          <div className="mt-3 text-xs text-gray-600 dark:text-gray-400">
                            Radius: {hotspot.radius}km • Nearby airports: {hotspot.nearbyAirports.join(', ')}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Threat Alerts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                      Recent Threat Alerts
                    </CardTitle>
                    <CardDescription>
                      Latest intelligence from global health organizations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {threatAlerts.map((alert, index) => (
                        <motion.div
                          key={alert.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className={getThreatTypeColor(alert.type)}>
                                  {alert.type}
                                </Badge>
                                <Badge className={getRiskColor(alert.severity)}>
                                  {alert.severity}
                                </Badge>
                                {alert.verified && (
                                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800">
                                    VERIFIED
                                  </Badge>
                                )}
                              </div>
                              <h4 className="font-semibold text-gray-700 dark:text-gray-300">{alert.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{alert.description}</p>
                              <div className="flex items-center gap-4 mt-2 text-xs text-gray-600 dark:text-gray-400">
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {alert.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="h-3 w-3" />
                                  {alert.affectedPopulation.toLocaleString()} affected
                                </span>
                              </div>
                            </div>
                            {alert.responseRequired && (
                              <div className="ml-4">
                                <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                                  Respond
                                </Button>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  System Alerts
                </CardTitle>
                <CardDescription className="text-orange-100">
                  Manage and resolve system alerts and notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {alerts.map((alert, index) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.01 }}
                    >
                      <Alert className={`${getSeverityColor(alert.severity)} border-l-4 ${alert.severity === 'CRITICAL' ? 'border-l-red-500' : alert.severity === 'HIGH' ? 'border-l-orange-500' : 'border-l-amber-500'} shadow-md`}>
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <p className="font-semibold text-gray-900 dark:text-gray-100">{alert.title}</p>
                                <Badge variant="outline" className="text-xs">
                                  {alert.type}
                                </Badge>
                                <Badge variant={alert.resolved ? "default" : "destructive"} className="text-xs">
                                  {alert.resolved ? "Resolved" : "Active"}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                {alert.description}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                {new Date(alert.timestamp).toLocaleString()}
                              </p>
                            </div>
                            <div className="flex space-x-2 ml-4">
                              {!alert.resolved && (
                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                  <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                    Resolve
                                  </Button>
                                </motion.div>
                              )}
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </motion.div>
                            </div>
                          </div>
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  User Management
                </CardTitle>
                <CardDescription className="text-purple-100">
                  Manage system users and access permissions
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                      <Input
                        placeholder="Search users..."
                        className="pl-10 w-64 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 dark:focus:ring-blue-800"
                      />
                    </div>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                      Add User
                    </Button>
                  </motion.div>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-700/50">
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Name</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Email</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Role</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Last Login</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Status</TableHead>
                        <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user, index) => (
                        <motion.tr
                          key={user.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ scale: 1.01 }}
                          className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                        >
                          <TableCell className="font-medium text-gray-900 dark:text-gray-100">{user.name}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{user.email}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {user.role.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            {new Date(user.lastLogin).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Badge className={`${getStatusColor(user.status)} shadow-md`}>
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </motion.div>
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                  <Shield className="h-4 w-4" />
                                </Button>
                              </motion.div>
                              {user.status === 'ACTIVE' && (
                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                  <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </motion.div>
                              )}
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}