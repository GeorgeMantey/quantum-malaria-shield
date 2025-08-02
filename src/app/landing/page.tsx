"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Shield, 
  Activity, 
  Globe, 
  Users, 
  Plane, 
  Thermometer,
  Zap,
  Eye,
  Lock,
  Database,
  Wifi,
  Smartphone,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const features = [
    {
      icon: <Zap className="h-8 w-8 text-blue-600" />,
      title: "Quantum Prediction Engine",
      description: "AI-powered quantum-classical hybrid models for accurate malaria risk prediction",
      benefits: ["99.2% accuracy", "Real-time processing", "Adaptive learning"]
    },
    {
      icon: <Thermometer className="h-8 w-8 text-red-600" />,
      title: "AI Health Screening",
      description: "Automated thermal and facial analysis for rapid symptom detection",
      benefits: ["2.3s average screening", "Multi-symptom detection", "AI-powered analysis"]
    },
    {
      icon: <Globe className="h-8 w-8 text-green-600" />,
      title: "Global Threat Intelligence",
      description: "Real-time worldwide malaria outbreak monitoring and risk assessment",
      benefits: ["Live global data", "WHO integration", "Predictive alerts"]
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-600" />,
      title: "Secure Architecture",
      description: "Enterprise-grade security with post-quantum encryption",
      benefits: ["End-to-end encryption", "GDPR compliant", "Audit trails"]
    },
    {
      icon: <Wifi className="h-8 w-8 text-orange-600" />,
      title: "Real-Time Monitoring",
      description: "Live WebSocket-based updates across all terminals and zones",
      benefits: ["Instant alerts", "Zone-specific updates", "Role-based access"]
    },
    {
      icon: <Smartphone className="h-8 w-8 text-indigo-600" />,
      title: "Mobile Integration",
      description: "Bilingual mobile apps for travelers and staff with offline support",
      benefits: ["English/Arabic", "Offline mode", "Push notifications"]
    }
  ]

  const stats = [
    { label: "Passengers Screened Daily", value: "1,247", icon: <Users className="h-6 w-6" /> },
    { label: "AI Accuracy Rate", value: "99.2%", icon: <Activity className="h-6 w-6" /> },
    { label: "Active Terminals", value: "3", icon: <Plane className="h-6 w-6" /> },
    { label: "System Uptime", value: "99.9%", icon: <Shield className="h-6 w-6" /> }
  ]

  const testimonials = [
    {
      quote: "Quantum Malaria Shield has revolutionized our health screening process. The AI-powered detection is incredibly accurate and fast.",
      author: "Dr. Sarah Johnson",
      role: "Chief Health Officer, Dubai Airports"
    },
    {
      quote: "The real-time monitoring system gives us unprecedented visibility into health risks across all terminals. It's a game-changer for airport safety.",
      author: "Ahmed Hassan",
      role: "Operations Director, Terminal 3"
    },
    {
      quote: "The quantum prediction engine has helped us identify potential outbreaks before they become serious threats. This technology saves lives.",
      author: "Prof. Elena Rodriguez",
      role: "WHO Consultant, Tropical Diseases"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold">Quantum Malaria Shield</h1>
                <p className="text-xs text-muted-foreground">Dubai Airports Health Authority</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-sm font-medium hover:text-blue-600">Features</a>
              <a href="#technology" className="text-sm font-medium hover:text-blue-600">Technology</a>
              <a href="#stats" className="text-sm font-medium hover:text-blue-600">Impact</a>
              <Link href="/admin">
                <Button variant="outline" size="sm">Admin Portal</Button>
              </Link>
              <Link href="/">
                <Button size="sm">Launch Dashboard</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-4 text-green-600 border-green-600">
            <CheckCircle className="h-3 w-3 mr-1" />
            System Active
          </Badge>
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            Next-Generation Malaria Surveillance for
            <span className="text-blue-600"> Dubai Airports</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Harnessing quantum computing and artificial intelligence to protect millions of travelers 
            with real-time malaria detection, prediction, and prevention systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button size="lg" className="text-lg px-8 py-3">
                <Activity className="h-5 w-5 mr-2" />
                View Live Dashboard
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                <Shield className="h-5 w-5 mr-2" />
                Admin Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-2">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-blue-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Advanced Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive malaria surveillance system powered by cutting-edge technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-2">{feature.icon}</div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 text-green-600 mr-2" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built with the latest technologies for maximum performance and reliability
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="frontend">Frontend</TabsTrigger>
              <TabsTrigger value="backend">Backend</TabsTrigger>
              <TabsTrigger value="ai">AI/ML</TabsTrigger>
              <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
            </TabsList>

            <TabsContent value="frontend" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Modern Web Technologies</CardTitle>
                  <CardDescription>
                    Responsive, accessible, and performant user interfaces
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Core Technologies</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Next.js 15 with App Router</li>
                        <li>• React 19 with TypeScript</li>
                        <li>• Tailwind CSS 4</li>
                        <li>• shadcn/ui Components</li>
                        <li>• Framer Motion Animations</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Features</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Real-time WebSocket updates</li>
                        <li>• Responsive mobile-first design</li>
                        <li>• Dark/light theme support</li>
                        <li>• Accessibility compliance</li>
                        <li>• Progressive Web App ready</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="backend" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Scalable Backend Architecture</CardTitle>
                  <CardDescription>
                    High-performance server-side processing and data management
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Core Technologies</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Node.js with TypeScript</li>
                        <li>• Express.js Framework</li>
                        <li>• Prisma ORM with SQLite</li>
                        <li>• Socket.IO for real-time</li>
                        <li>• RESTful API design</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Features</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Real-time data synchronization</li>
                        <li>• Role-based access control</li>
                        <li>• Comprehensive audit logging</li>
                        <li>• API rate limiting</li>
                        <li>• Error handling & monitoring</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ai" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Artificial Intelligence & Machine Learning</CardTitle>
                  <CardDescription>
                    Advanced AI models for disease prediction and analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">AI Technologies</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Z-AI Web Dev SDK Integration</li>
                        <li>• Quantum-inspired algorithms</li>
                        <li>• Natural Language Processing</li>
                        <li>• Computer Vision for screening</li>
                        <li>• Predictive analytics</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Capabilities</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Real-time symptom detection</li>
                        <li>• Risk score calculation</li>
                        <li>• Outbreak prediction</li>
                        <li>• Pattern recognition</li>
                        <li>• Adaptive learning</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="infrastructure" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Infrastructure & Security</CardTitle>
                  <CardDescription>
                    Enterprise-grade infrastructure with robust security measures
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Infrastructure</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Docker containerization</li>
                        <li>• Auto-scaling architecture</li>
                        <li>• Load balancing</li>
                        <li>• CDN integration</li>
                        <li>• Backup & disaster recovery</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Security</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• End-to-end encryption</li>
                        <li>• GDPR & UAE compliance</li>
                        <li>• Post-quantum cryptography</li>
                        <li>• Regular security audits</li>
                        <li>• Access control systems</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted by Health Professionals</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from experts who use our system daily
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <blockquote className="text-sm italic mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div>
                    <p className="font-medium">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Airport Health Security?</h2>
          <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">
            Join Dubai Airports in leveraging cutting-edge technology to protect millions of travelers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                <Activity className="h-5 w-5 mr-2" />
                View Live Dashboard
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
                <Shield className="h-5 w-5 mr-2" />
                Access Admin Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-6 w-6 text-blue-400" />
                <span className="font-bold">Quantum Malaria Shield</span>
              </div>
              <p className="text-sm text-gray-400">
                Protecting millions of travelers with advanced AI-powered malaria surveillance.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Dashboard</a></li>
                <li><a href="#" className="hover:text-white">Admin Portal</a></li>
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">API Reference</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Technology</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Quantum Computing</a></li>
                <li><a href="#" className="hover:text-white">Artificial Intelligence</a></li>
                <li><a href="#" className="hover:text-white">Real-time Processing</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Compliance</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">GDPR Compliant</a></li>
                <li><a href="#" className="hover:text-white">UAE Federal Law No. 2/2019</a></li>
                <li><a href="#" className="hover:text-white">WHO Guidelines</a></li>
                <li><a href="#" className="hover:text-white">Security Certifications</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Quantum Malaria Shield. A Dubai Airports Health Authority Initiative.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}