'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Heart, 
  Calendar, 
  FileText, 
  CreditCard, 
  Shield, 
  Users, 
  Stethoscope,
  Building,
  User,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

export default function Home() {
  const [email, setEmail] = useState('')

  const features = [
    {
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      title: "Electronic Health Records",
      description: "Comprehensive EMR system to optimize patient care and streamline medical documentation"
    },
    {
      icon: <Calendar className="h-8 w-8 text-green-600" />,
      title: "Smart Scheduler",
      description: "Efficient appointment management with automated reminders and calendar integration"
    },
    {
      icon: <CreditCard className="h-8 w-8 text-purple-600" />,
      title: "Billing & Invoices",
      description: "Complete billing solution with payment processing and financial reporting"
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: "Security & Privacy",
      description: "GDPR and HIPAA compliant with end-to-end encryption and data protection"
    }
  ]

  const targetAudience = [
    {
      icon: <Building className="h-12 w-12 text-blue-600" />,
      title: "Hospitals & Clinics",
      description: "Comprehensive solution for large and medium-sized healthcare facilities",
      features: ["Multi-department management", "Advanced analytics", "Resource optimization"]
    },
    {
      icon: <Stethoscope className="h-12 w-12 text-green-600" />,
      title: "Beauty Clinics",
      description: "Specialized features for aesthetic and cosmetic treatment centers",
      features: ["Treatment tracking", "Client management", "Before/after photos"]
    },
    {
      icon: <User className="h-12 w-12 text-purple-600" />,
      title: "Individual Practitioners",
      description: "Perfect for doctors, therapists, and independent healthcare providers",
      features: ["Simple setup", "Mobile access", "Affordable pricing"]
    }
  ]

  const howToStart = [
    {
      step: "1",
      title: "Sign Up",
      description: "Create your account in minutes with no credit card required"
    },
    {
      step: "2", 
      title: "Configure",
      description: "Set up your departments, services, and customize settings"
    },
    {
      step: "3",
      title: "Onboard Users",
      description: "Add your staff, doctors, and import existing patient data"
    },
    {
      step: "4",
      title: "Start Free Trial",
      description: "Begin your 14-day free trial with full access to all features"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-blue-600 mr-2" />
              <span className="text-2xl font-bold text-gray-900">MediCare HMS</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600">Features</a>
              <a href="#security" className="text-gray-700 hover:text-blue-600">Security</a>
              <a href="#getting-started" className="text-gray-700 hover:text-blue-600">Getting Started</a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600">Pricing</a>
            </nav>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Start Free Trial
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Complete Hospital Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Transform your healthcare facility with our comprehensive cloud-based solution. 
            Streamline operations, enhance patient care, and boost efficiency with our all-in-one platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
              Start Free Trial - No Credit Card
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3">
              Schedule Demo
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center text-sm text-gray-500">
            <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
            14-day free trial • No setup fees • Cancel anytime
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Healthcare Management</h2>
            <p className="text-lg text-gray-600">
              Everything you need to run your healthcare facility efficiently
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for Every Healthcare Provider</h2>
            <p className="text-lg text-gray-600">
              Scalable solutions for practices of all sizes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {targetAudience.map((audience, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    {audience.icon}
                  </div>
                  <CardTitle className="text-xl">{audience.title}</CardTitle>
                  <CardDescription className="text-base">
                    {audience.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {audience.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Security & Privacy You Can Trust
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Your patients' data security is our top priority. We implement industry-leading security measures to ensure complete compliance and protection.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">GDPR Compliant</span>
                </div>
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">HIPAA Compliant</span>
                </div>
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">End-to-End Encryption</span>
                </div>
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Regular Security Audits</span>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg">
              <div className="text-center">
                <Shield className="h-24 w-24 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Enterprise-Grade Security
                </h3>
                <p className="text-gray-600">
                  Our security infrastructure is designed to meet the highest standards of healthcare data protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started Section */}
      <section id="getting-started" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get Started in Minutes</h2>
            <p className="text-lg text-gray-600">
              Launch your digital healthcare practice today
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {howToStart.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Make Your Clinic Digital in 1 Day for Free!
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of healthcare providers who have transformed their practice with our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Heart className="h-8 w-8 text-blue-400 mr-2" />
                <span className="text-xl font-bold">MediCare HMS</span>
              </div>
              <p className="text-gray-400">
                Complete hospital management system for modern healthcare providers.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
                <li><a href="#" className="hover:text-white">Integration</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">Training</a></li>
                <li><a href="#" className="hover:text-white">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MediCare HMS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}