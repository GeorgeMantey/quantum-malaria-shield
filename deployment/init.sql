-- Quantum Malaria Shield Database Initialization
-- This script initializes the PostgreSQL database with required tables and data

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'USER',
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create flights table
CREATE TABLE IF NOT EXISTS flights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    flight_number VARCHAR(20) NOT NULL,
    departure_airport VARCHAR(100) NOT NULL,
    arrival_airport VARCHAR(100) NOT NULL,
    departure_time TIMESTAMP WITH TIME ZONE NOT NULL,
    arrival_time TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(50) DEFAULT 'SCHEDULED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create passengers table
CREATE TABLE IF NOT EXISTS passengers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    flight_id UUID REFERENCES flights(id),
    name VARCHAR(255) NOT NULL,
    passport_number VARCHAR(50) NOT NULL,
    age INTEGER,
    nationality VARCHAR(100),
    origin_country VARCHAR(100),
    risk_level VARCHAR(20) DEFAULT 'LOW',
    health_status VARCHAR(20) DEFAULT 'CLEAR',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create health_screenings table
CREATE TABLE IF NOT EXISTS health_screenings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    passenger_id UUID REFERENCES passengers(id),
    screening_type VARCHAR(50) NOT NULL,
    result VARCHAR(20) NOT NULL,
    temperature DECIMAL(3,1),
    symptoms TEXT[],
    confidence_score DECIMAL(5,2),
    screening_officer VARCHAR(255),
    location VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create threat_alerts table
CREATE TABLE IF NOT EXISTS threat_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type VARCHAR(50) NOT NULL,
    severity VARCHAR(20) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    location VARCHAR(255),
    coordinates VARCHAR(100),
    affected_area VARCHAR(255),
    source VARCHAR(100),
    verified BOOLEAN DEFAULT FALSE,
    response_required BOOLEAN DEFAULT FALSE,
    affected_population INTEGER DEFAULT 0,
    recommended_actions TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create hotspots table
CREATE TABLE IF NOT EXISTS hotspots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    coordinates VARCHAR(100) NOT NULL,
    risk_level VARCHAR(20) NOT NULL,
    active_cases INTEGER DEFAULT 0,
    trend VARCHAR(20) DEFAULT 'STABLE',
    radius INTEGER DEFAULT 0,
    nearby_airports TEXT[],
    last_reported TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create predictions table
CREATE TABLE IF NOT EXISTS predictions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    region VARCHAR(255) NOT NULL,
    risk_level VARCHAR(20) NOT NULL,
    probability DECIMAL(5,2),
    confidence DECIMAL(5,2),
    timeframe VARCHAR(100),
    factors TEXT[],
    recommendations TEXT[],
    quantum_accuracy DECIMAL(5,2),
    model_type VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create audit_logs table
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(100),
    resource_id UUID,
    details TEXT,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_flights_number ON flights(flight_number);
CREATE INDEX IF NOT EXISTS idx_passengers_passport ON passengers(passport_number);
CREATE INDEX IF NOT EXISTS idx_screenings_passenger ON health_screenings(passenger_id);
CREATE INDEX IF NOT EXISTS idx_screenings_type ON health_screenings(screening_type);
CREATE INDEX IF NOT EXISTS idx_threats_severity ON threat_alerts(severity);
CREATE INDEX IF NOT EXISTS idx_threats_type ON threat_alerts(type);
CREATE INDEX IF NOT EXISTS idx_hotspots_risk ON hotspots(risk_level);
CREATE INDEX IF NOT EXISTS idx_predictions_region ON predictions(region);
CREATE INDEX IF NOT EXISTS idx_audit_user ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_flights_updated_at BEFORE UPDATE ON flights FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_passengers_updated_at BEFORE UPDATE ON passengers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_threat_alerts_updated_at BEFORE UPDATE ON threat_alerts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_hotspots_updated_at BEFORE UPDATE ON hotspots FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data (optional - comment out for production)
INSERT INTO users (email, name, role, password_hash) VALUES 
('admin@quantumshield.ae', 'System Administrator', 'SUPER_ADMIN', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeZeUfkZMBs9kYZP6'),
('health.officer@dubai-airports.ae', 'Dr. Sarah Johnson', 'HEALTH_OFFICER', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeZeUfkZMBs9kYZP6'),
('staff@dubai-airports.ae', 'Ahmed Ali', 'STAFF', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeZeUfkZMBs9kYZP6')
ON CONFLICT (email) DO NOTHING;

-- Insert sample flights
INSERT INTO flights (flight_number, departure_airport, arrival_airport, departure_time, arrival_time) VALUES
('EK123', 'Lagos (LOS)', 'Dubai (DXB)', NOW() + INTERVAL '2 hours', NOW() + INTERVAL '8 hours'),
('EK456', 'Mumbai (BOM)', 'Dubai (DXB)', NOW() + INTERVAL '3 hours', NOW() + INTERVAL '7 hours'),
('EK789', 'Nairobi (NBO)', 'Dubai (DXB)', NOW() + INTERVAL '4 hours', NOW() + INTERVAL '9 hours')
ON CONFLICT DO NOTHING;

-- Insert sample threat alerts
INSERT INTO threat_alerts (type, severity, title, description, location, coordinates, affected_area, source, verified, response_required, affected_population, recommended_actions) VALUES
('MALARIA', 'HIGH', 'Malaria Outbreak in Lagos', 'Increased malaria cases reported in Lagos, Nigeria. High risk for travelers from this region.', 'Lagos, Nigeria', '6.5244° N, 3.3792° E', 'Metropolitan Lagos', 'WHO', true, true, 25000, ARRAY['Enhanced screening for flights from Lagos', 'Distribute preventive medications', 'Increase public awareness campaigns']),
('DENGUE', 'MEDIUM', 'Dengue Fever Alert - Mumbai', 'Seasonal dengue fever cases increasing in Mumbai, India.', 'Mumbai, India', '19.0760° N, 72.8777° E', 'Western Mumbai', 'CDC', true, false, 8500, ARRAY['Monitor passengers from Mumbai for symptoms', 'Prepare medical response teams'])
ON CONFLICT DO NOTHING;

-- Insert sample hotspots
INSERT INTO hotspots (name, location, coordinates, risk_level, active_cases, trend, radius, nearby_airports) VALUES
('Lagos International Airport Zone', 'Lagos, Nigeria', '6.5774° N, 3.3215° E', 'HIGH', 347, 'INCREASING', 50, ARRAY['LOS', 'DXB']),
('Mumbai Metropolitan Area', 'Mumbai, India', '19.0760° N, 72.8777° E', 'MEDIUM', 156, 'STABLE', 75, ARRAY['BOM', 'DXB'])
ON CONFLICT DO NOTHING;

-- Create views for common queries
CREATE VIEW passenger_health_summary AS
SELECT 
    p.id,
    p.name,
    p.passport_number,
    p.risk_level,
    p.health_status,
    f.flight_number,
    f.departure_airport,
    f.arrival_airport,
    f.departure_time,
    f.arrival_time,
    COUNT(hs.id) as screening_count,
    MAX(hs.created_at) as last_screening
FROM passengers p
LEFT JOIN flights f ON p.flight_id = f.id
LEFT JOIN health_screenings hs ON p.id = hs.passenger_id
GROUP BY p.id, f.id;

CREATE VIEW threat_summary AS
SELECT 
    type,
    severity,
    COUNT(*) as alert_count,
    SUM(affected_population) as total_affected,
    MAX(created_at) as latest_alert
FROM threat_alerts
WHERE verified = true
GROUP BY type, severity;

CREATE VIEW daily_screening_stats AS
SELECT 
    DATE(created_at) as screening_date,
    screening_type,
    COUNT(*) as total_screenings,
    COUNT(CASE WHEN result = 'CLEAR' THEN 1 END) as clear_count,
    COUNT(CASE WHEN result = 'FLAGGED' THEN 1 END) as flagged_count,
    AVG(confidence_score) as avg_confidence
FROM health_screenings
GROUP BY DATE(created_at), screening_type
ORDER BY screening_date DESC;

-- Grant permissions (adjust as needed)
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;

-- Create read-only user for application (optional)
-- CREATE USER app_user WITH PASSWORD 'app_password';
-- GRANT SELECT ON ALL TABLES IN SCHEMA public TO app_user;
-- GRANT SELECT, INSERT ON health_screenings TO app_user;
-- GRANT SELECT, INSERT ON audit_logs TO app_user;

-- Database initialization complete
SELECT 'Database initialized successfully' as status;