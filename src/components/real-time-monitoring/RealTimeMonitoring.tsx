"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Plane, 
  Thermometer,
  Users,
  Shield,
  Wifi,
  WifiOff,
  Server,
  Database
} from 'lucide-react'
import { io, Socket } from 'socket.io-client'

interface SystemStatus {
  component: string
  status: 'ONLINE' | 'OFFLINE' | 'DEGRADED'
  message: string
  timestamp: string
}

interface HealthScreeningUpdate {
  passengerId: string
  passengerName: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  zone: string
  timestamp: string
  screeningType: string
  temperature?: number
}

interface RiskAlert {
  id: string
  type: 'HEALTH' | 'SECURITY' | 'SYSTEM'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  title: string
  message: string
  passengerId?: string
  zone: string
  timestamp: string
}

interface FlightUpdate {
  flightNumber: string
  status: 'SCHEDULED' | 'DEPARTED' | 'IN_FLIGHT' | 'ARRIVED' | 'DELAYED' | 'CANCELLED'
  origin: string
  estimatedArrival: string
  highRiskPassengers: number
  totalPassengers: number
  zone: string
  timestamp: string
}

export default function RealTimeMonitoring() {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [systemStatus, setSystemStatus] = useState<SystemStatus[]>([])
  const [screeningUpdates, setScreeningUpdates] = useState<HealthScreeningUpdate[]>([])
  const [riskAlerts, setRiskAlerts] = useState<RiskAlert[]>([])
  const [flightUpdates, setFlightUpdates] = useState<FlightUpdate[]>([])
  const [selectedRole, setSelectedRole] = useState<'HEALTH_OFFICER' | 'ADMIN' | 'STAFF'>('STAFF')
  const [selectedZone, setSelectedZone] = useState('Terminal 1')

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:3000', {
      transports: ['websocket', 'polling']
    })
    
    setSocket(newSocket)

    // Connection events
    newSocket.on('connect', () => {
      setIsConnected(true)
      console.log('Connected to WebSocket server')
      
      // Register with role and zone
      newSocket.emit('register', {
        role: selectedRole,
        zone: selectedZone
      })
      
      // Request initial updates
      newSocket.emit('request_updates')
    })

    newSocket.on('disconnect', () => {
      setIsConnected(false)
      console.log('Disconnected from WebSocket server')
    })

    // Listen for system status updates
    newSocket.on('system_status', (data: SystemStatus) => {
      setSystemStatus(prev => {
        const existing = prev.find(s => s.component === data.component)
        if (existing) {
          return prev.map(s => s.component === data.component ? data : s)
        } else {
          return [...prev.slice(-9), data] // Keep last 10 updates
        }
      })
    })

    // Listen for health screening updates
    newSocket.on('screening_update', (data: HealthScreeningUpdate) => {
      setScreeningUpdates(prev => [data, ...prev.slice(0, 19)]) // Keep last 20 updates
    })

    // Listen for risk alerts
    newSocket.on('risk_alert', (data: RiskAlert) => {
      setRiskAlerts(prev => [data, ...prev.slice(0, 9)]) // Keep last 10 alerts
    })

    // Listen for flight updates
    newSocket.on('flight_update', (data: FlightUpdate) => {
      setFlightUpdates(prev => {
        const existing = prev.find(f => f.flightNumber === data.flightNumber)
        if (existing) {
          return prev.map(f => f.flightNumber === data.flightNumber ? data : f)
        } else {
          return [...prev.slice(-4), data] // Keep last 5 flights
        }
      })
    })

    return () => {
      newSocket.close()
    }
  }, [selectedRole, selectedZone])

  const handleRoleChange = (role: 'HEALTH_OFFICER' | 'ADMIN' | 'STAFF') => {
    setSelectedRole(role)
    if (socket) {
      socket.emit('register', { role, zone: selectedZone })
    }
  }

  const handleZoneChange = (zone: string) => {
    setSelectedZone(zone)
    if (socket) {
      socket.emit('register', { role: selectedRole, zone })
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'text-green-600'
      case 'DEGRADED': return 'text-yellow-600'
      case 'OFFLINE': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ONLINE': return <CheckCircle className="h-4 w-4" />
      case 'DEGRADED': return <Clock className="h-4 w-4" />
      case 'OFFLINE': return <AlertTriangle className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'LOW': return 'bg-green-100 text-green-800'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800'
      case 'HIGH': return 'bg-orange-100 text-orange-800'
      case 'CRITICAL': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'border-green-200 bg-green-50'
      case 'MEDIUM': return 'border-yellow-200 bg-yellow-50'
      case 'HIGH': return 'border-orange-200 bg-orange-50'
      case 'CRITICAL': return 'border-red-200 bg-red-50'
      default: return 'border-gray-200 bg-gray-50'
    }
  }

  const getFlightStatusColor = (status: string) => {
    switch (status) {
      case 'SCHEDULED': return 'bg-blue-100 text-blue-800'
      case 'DEPARTED': return 'bg-gray-100 text-gray-800'
      case 'IN_FLIGHT': return 'bg-purple-100 text-purple-800'
      case 'ARRIVED': return 'bg-green-100 text-green-800'
      case 'DELAYED': return 'bg-yellow-100 text-yellow-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Connection Status and Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isConnected ? <Wifi className="h-5 w-5 text-green-600" /> : <WifiOff className="h-5 w-5 text-red-600" />}
            Real-Time Monitoring
          </CardTitle>
          <CardDescription>
            Live updates from Quantum Malaria Shield systems
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant={isConnected ? "default" : "destructive"}>
                {isConnected ? "Connected" : "Disconnected"}
              </Badge>
              
              <div className="flex items-center gap-2">
                <label className="text-sm">Role:</label>
                <select 
                  value={selectedRole} 
                  onChange={(e) => handleRoleChange(e.target.value as any)}
                  className="text-sm border rounded px-2 py-1"
                >
                  <option value="STAFF">Staff</option>
                  <option value="HEALTH_OFFICER">Health Officer</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>
              
              <div className="flex items-center gap-2">
                <label className="text-sm">Zone:</label>
                <select 
                  value={selectedZone} 
                  onChange={(e) => handleZoneChange(e.target.value)}
                  className="text-sm border rounded px-2 py-1"
                >
                  <option value="Terminal 1">Terminal 1</option>
                  <option value="Terminal 2">Terminal 2</option>
                  <option value="Terminal 3">Terminal 3</option>
                </select>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => socket?.emit('request_updates')}
            >
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {systemStatus.map((status, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(status.status)}
                      <div>
                        <p className="font-medium text-sm">{status.component}</p>
                        <p className="text-xs text-muted-foreground">{status.message}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(status.status)}>
                        {status.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(status.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
                {systemStatus.length === 0 && (
                  <div className="text-center text-muted-foreground py-8">
                    <Database className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">No system status updates</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Risk Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Risk Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {riskAlerts.map((alert, index) => (
                  <Alert key={index} className={getSeverityColor(alert.severity)}>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{alert.title}</p>
                          <Badge variant="outline" className="text-xs">
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{alert.message}</p>
                        <p className="text-xs text-muted-foreground">
                          {alert.zone} • {new Date(alert.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </AlertDescription>
                  </Alert>
                ))}
                {riskAlerts.length === 0 && (
                  <div className="text-center text-muted-foreground py-8">
                    <Shield className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">No active alerts</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Flight Updates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5" />
              Flight Updates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {flightUpdates.map((flight, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Plane className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-sm">{flight.flightNumber}</p>
                        <p className="text-xs text-muted-foreground">
                          From {flight.origin} • {flight.zone}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getFlightStatusColor(flight.status)}>
                        {flight.status}
                      </Badge>
                      {flight.highRiskPassengers > 0 && (
                        <p className="text-xs text-red-600 mt-1">
                          {flight.highRiskPassengers} high risk
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(flight.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
                {flightUpdates.length === 0 && (
                  <div className="text-center text-muted-foreground py-8">
                    <Plane className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">No flight updates</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Health Screening Updates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Thermometer className="h-5 w-5" />
            Live Screening Updates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {screeningUpdates.map((screening, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{screening.passengerName}</p>
                      <p className="text-xs text-muted-foreground">
                        {screening.screeningType} • {screening.zone}
                        {screening.temperature && ` • ${screening.temperature}°C`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getRiskColor(screening.riskLevel)}>
                      {screening.riskLevel}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(screening.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              {screeningUpdates.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <Thermometer className="h-8 w-8 mx-auto mb-2" />
                  <p className="text-sm">No screening updates</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}