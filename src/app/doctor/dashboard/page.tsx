'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuth } from '@/hooks/use-auth'
import { 
  Calendar, 
  Users, 
  FileText, 
  Clock,
  User,
  Bell,
  LogOut,
  Stethoscope,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Plus
} from 'lucide-react'

interface Appointment {
  id: string
  title: string
  startTime: string
  endTime: string
  status: string
  patient: {
    name: string
    id: string
  }
}

interface MedicalRecord {
  id: string
  diagnosis: string
  createdAt: string
  patient: {
    name: string
    id: string
  }
}

export default function DoctorDashboard() {
  const { user, loading, logout } = useAuth()
  const router = useRouter()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([])
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
      return
    }

    if (user && user.role !== 'DOCTOR') {
      router.push('/login')
      return
    }

    if (user) {
      fetchDoctorData()
    }
  }, [user, loading, router])

  const fetchDoctorData = async () => {
    try {
      // Fetch appointments
      const appointmentsRes = await fetch('/api/doctor/appointments')
      if (appointmentsRes.ok) {
        const appointmentsData = await appointmentsRes.json()
        setAppointments(appointmentsData.appointments || [])
      }

      // Fetch medical records
      const recordsRes = await fetch('/api/doctor/medical-records')
      if (recordsRes.ok) {
        const recordsData = await recordsRes.json()
        setMedicalRecords(recordsData.records || [])
      }
    } catch (error) {
      console.error('Error fetching doctor data:', error)
    } finally {
      setDataLoading(false)
    }
  }

  const handleLogout = async () => {
    await logout()
    router.push('/')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SCHEDULED':
        return 'bg-blue-100 text-blue-800'
      case 'CONFIRMED':
        return 'bg-green-100 text-green-800'
      case 'IN_PROGRESS':
        return 'bg-yellow-100 text-yellow-800'
      case 'COMPLETED':
        return 'bg-gray-100 text-gray-800'
      case 'CANCELLED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const isToday = (dateString: string) => {
    const today = new Date()
    const appointmentDate = new Date(dateString)
    return appointmentDate.toDateString() === today.toDateString()
  }

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const todayAppointments = appointments.filter(apt => isToday(apt.startTime))
  const upcomingAppointments = appointments.filter(apt => new Date(apt.startTime) > new Date())
  const completedAppointments = appointments.filter(apt => apt.status === 'COMPLETED')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Stethoscope className="h-8 w-8 text-green-600 mr-2" />
              <span className="text-xl font-bold text-gray-900">MediCare HMS</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/doctor/dashboard" className="text-green-600 font-medium">Dashboard</Link>
              <Link href="/doctor/appointments" className="text-gray-700 hover:text-green-600">Appointments</Link>
              <Link href="/doctor/patients" className="text-gray-700 hover:text-green-600">Patients</Link>
              <Link href="/doctor/medical-records" className="text-gray-700 hover:text-green-600">Medical Records</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, Dr. {user.name}!
          </h1>
          <p className="text-gray-600">Here's an overview of your schedule and patient care.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
                  <p className="text-2xl font-bold text-gray-900">{todayAppointments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Patients</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {new Set(medicalRecords.map(r => r.patient.id)).size}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{completedAppointments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-orange-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {appointments.filter(apt => {
                      const aptDate = new Date(apt.startTime)
                      const now = new Date()
                      return aptDate.getMonth() === now.getMonth() && aptDate.getFullYear() === now.getFullYear()
                    }).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Today's Schedule</CardTitle>
                    <CardDescription>Your appointments for today</CardDescription>
                  </div>
                  <Link href="/doctor/appointments">
                    <Button variant="outline" size="sm">
                      View All
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {todayAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">No appointments scheduled for today</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {todayAppointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center">
                          <Avatar className="h-10 w-10 mr-3">
                            <AvatarFallback>
                              {appointment.patient.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium text-gray-900">{appointment.title}</h4>
                            <p className="text-sm text-gray-600">{appointment.patient.name}</p>
                            <p className="text-sm text-gray-500">{formatDate(appointment.startTime)}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                          <Link href={`/doctor/appointments/${appointment.id}`}>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Medical Records */}
          <div>
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Recent Records</CardTitle>
                    <CardDescription>Your latest medical records</CardDescription>
                  </div>
                  <Link href="/doctor/medical-records">
                    <Button variant="outline" size="sm">
                      View All
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {medicalRecords.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No medical records yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {medicalRecords.slice(0, 5).map((record) => (
                      <div key={record.id} className="p-3 border rounded-lg hover:bg-gray-50">
                        <h4 className="font-medium text-gray-900 text-sm mb-1">
                          {record.diagnosis || 'General Checkup'}
                        </h4>
                        <p className="text-xs text-gray-600 mb-2">{record.patient.name}</p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                          <span>{new Date(record.createdAt).toLocaleDateString()}</span>
                          <Link href={`/doctor/medical-records/${record.id}`}>
                            <Button variant="ghost" size="sm" className="h-6 text-xs">
                              View
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                    {medicalRecords.length > 5 && (
                      <div className="text-center pt-2">
                        <Link href="/doctor/medical-records">
                          <Button variant="outline" size="sm">View All Records</Button>
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks you might want to perform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Link href="/doctor/appointments">
                <Button variant="outline" className="w-full h-20 flex flex-col">
                  <Calendar className="h-6 w-6 mb-2" />
                  View Schedule
                </Button>
              </Link>
              <Link href="/doctor/patients">
                <Button variant="outline" className="w-full h-20 flex flex-col">
                  <Users className="h-6 w-6 mb-2" />
                  My Patients
                </Button>
              </Link>
              <Link href="/doctor/medical-records/new">
                <Button variant="outline" className="w-full h-20 flex flex-col">
                  <FileText className="h-6 w-6 mb-2" />
                  New Record
                </Button>
              </Link>
              <Link href="/doctor/profile">
                <Button variant="outline" className="w-full h-20 flex flex-col">
                  <User className="h-6 w-6 mb-2" />
                  My Profile
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}