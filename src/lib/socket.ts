import { Server } from 'socket.io';

interface HealthScreeningUpdate {
  passengerId: string;
  passengerName: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  zone: string;
  timestamp: string;
  screeningType: string;
  temperature?: number;
}

interface RiskAlert {
  id: string;
  type: 'HEALTH' | 'SECURITY' | 'SYSTEM';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  title: string;
  message: string;
  passengerId?: string;
  zone: string;
  timestamp: string;
}

interface FlightUpdate {
  flightNumber: string;
  status: 'SCHEDULED' | 'DEPARTED' | 'IN_FLIGHT' | 'ARRIVED' | 'DELAYED' | 'CANCELLED';
  origin: string;
  estimatedArrival: string;
  highRiskPassengers: number;
  totalPassengers: number;
  zone: string;
}

interface SystemStatus {
  component: string;
  status: 'ONLINE' | 'OFFLINE' | 'DEGRADED';
  message: string;
  timestamp: string;
}

export const setupSocket = (io: Server) => {
  // Store connected clients by their roles/zones
  const connectedClients = new Map<string, { socketId: string; role?: string; zone?: string }>();

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    
    // Handle client registration with role and zone
    socket.on('register', (data: { role?: string; zone?: string }) => {
      connectedClients.set(socket.id, {
        socketId: socket.id,
        role: data.role,
        zone: data.zone
      });
      
      // Join room based on zone for targeted updates
      if (data.zone) {
        socket.join(`zone:${data.zone}`);
      }
      
      // Join room based on role for role-specific updates
      if (data.role) {
        socket.join(`role:${data.role}`);
      }
      
      console.log(`Client ${socket.id} registered as ${data.role} in zone ${data.zone}`);
    });

    // Handle health screening updates
    socket.on('screening_update', (data: HealthScreeningUpdate) => {
      console.log('Screening update received:', data);
      
      // Broadcast to all clients in the same zone
      if (data.zone) {
        io.to(`zone:${data.zone}`).emit('screening_update', {
          ...data,
          timestamp: new Date().toISOString()
        });
      }
      
      // Broadcast to health officers and admins
      io.to('role:HEALTH_OFFICER').emit('screening_update', {
        ...data,
        timestamp: new Date().toISOString()
      });
      io.to('role:ADMIN').emit('screening_update', {
        ...data,
        timestamp: new Date().toISOString()
      });
      
      // If high risk, send as alert
      if (data.riskLevel === 'HIGH' || data.riskLevel === 'CRITICAL') {
        const alert: RiskAlert = {
          id: `alert_${Date.now()}`,
          type: 'HEALTH',
          severity: data.riskLevel,
          title: `${data.riskLevel} Risk Passenger Detected`,
          message: `Passenger ${data.passengerName} flagged with ${data.riskLevel.toLowerCase()} malaria risk`,
          passengerId: data.passengerId,
          zone: data.zone,
          timestamp: new Date().toISOString()
        };
        
        io.emit('risk_alert', alert);
      }
    });

    // Handle flight updates
    socket.on('flight_update', (data: FlightUpdate) => {
      console.log('Flight update received:', data);
      
      // Broadcast to all clients
      io.emit('flight_update', {
        ...data,
        timestamp: new Date().toISOString()
      });
      
      // If flight has high-risk passengers, alert relevant zones
      if (data.highRiskPassengers > 0) {
        io.to(`zone:${data.zone}`).emit('risk_alert', {
          id: `flight_alert_${Date.now()}`,
          type: 'HEALTH',
          severity: 'MEDIUM',
          title: 'Incoming Flight with High-Risk Passengers',
          message: `Flight ${data.flightNumber} has ${data.highRiskPassengers} high-risk passengers`,
          zone: data.zone,
          timestamp: new Date().toISOString()
        } as RiskAlert);
      }
    });

    // Handle system status updates
    socket.on('system_status', (data: SystemStatus) => {
      console.log('System status update:', data);
      
      // Broadcast to all clients
      io.emit('system_status', {
        ...data,
        timestamp: new Date().toISOString()
      });
      
      // If system is degraded or offline, send as alert to admins
      if (data.status !== 'ONLINE') {
        io.to('role:ADMIN').emit('risk_alert', {
          id: `system_alert_${Date.now()}`,
          type: 'SYSTEM',
          severity: data.status === 'OFFLINE' ? 'CRITICAL' : 'HIGH',
          title: `System ${data.component} ${data.status}`,
          message: data.message,
          zone: 'SYSTEM',
          timestamp: new Date().toISOString()
        } as RiskAlert);
      }
    });

    // Handle manual risk alerts
    socket.on('manual_alert', (data: RiskAlert) => {
      console.log('Manual alert received:', data);
      
      // Broadcast to all clients
      io.emit('risk_alert', {
        ...data,
        timestamp: new Date().toISOString()
      });
    });

    // Handle request for latest updates
    socket.on('request_updates', () => {
      // Send latest system status
      socket.emit('system_status', {
        component: 'Quantum Prediction Engine',
        status: 'ONLINE',
        message: 'All systems operational',
        timestamp: new Date().toISOString()
      } as SystemStatus);
      
      socket.emit('system_status', {
        component: 'AI Health Screening',
        status: 'ONLINE',
        message: 'All terminals active',
        timestamp: new Date().toISOString()
      } as SystemStatus);
    });

    // Handle message (keep existing functionality)
    socket.on('message', (msg: { text: string; senderId: string }) => {
      // Echo: broadcast message only the client who send the message
      socket.emit('message', {
        text: `Echo: ${msg.text}`,
        senderId: 'system',
        timestamp: new Date().toISOString(),
      });
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
      connectedClients.delete(socket.id);
    });

    // Send welcome message
    socket.emit('message', {
      text: 'Welcome to Quantum Malaria Shield WebSocket Server!',
      senderId: 'system',
      timestamp: new Date().toISOString(),
    });

    // Send initial system status
    socket.emit('system_status', {
      component: 'Connection',
      status: 'ONLINE',
      message: 'Successfully connected to real-time monitoring system',
      timestamp: new Date().toISOString()
    } as SystemStatus);
  });

  // Simulate periodic system status updates
  setInterval(() => {
    const systemComponents = [
      { name: 'Quantum Prediction Engine', status: 'ONLINE' as const },
      { name: 'AI Health Screening', status: 'ONLINE' as const },
      { name: 'Database', status: 'ONLINE' as const },
      { name: 'WebSocket Server', status: 'ONLINE' as const }
    ];

    // Randomly select a component to update
    const component = systemComponents[Math.floor(Math.random() * systemComponents.length)];
    
    io.emit('system_status', {
      component: component.name,
      status: component.status,
      message: `${component.name} is operational`,
      timestamp: new Date().toISOString()
    } as SystemStatus);
  }, 30000); // Every 30 seconds

  // Simulate random flight updates
  setInterval(() => {
    const flights = ['EK123', 'EK456', 'EK789', 'EK101', 'EK202'];
    const origins = ['Lagos', 'Mumbai', 'Nairobi', 'London', 'New York'];
    const zones = ['Terminal 1', 'Terminal 2', 'Terminal 3'];
    
    const flightUpdate: FlightUpdate = {
      flightNumber: flights[Math.floor(Math.random() * flights.length)],
      status: ['IN_FLIGHT', 'ARRIVED'][Math.floor(Math.random() * 2)] as 'IN_FLIGHT' | 'ARRIVED',
      origin: origins[Math.floor(Math.random() * origins.length)],
      estimatedArrival: new Date(Date.now() + Math.random() * 3600000).toISOString(),
      highRiskPassengers: Math.floor(Math.random() * 5),
      totalPassengers: Math.floor(Math.random() * 100) + 50,
      zone: zones[Math.floor(Math.random() * zones.length)]
    };
    
    io.emit('flight_update', {
      ...flightUpdate,
      timestamp: new Date().toISOString()
    });
  }, 45000); // Every 45 seconds
};