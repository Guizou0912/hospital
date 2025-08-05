'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuth } from '@/hooks/use-auth'
import { 
  FileText, 
  Search, 
  Download,
  Calendar,
  User,
  AlertCircle,
  Clock,
  CheckCircle
} from 'lucide-react'

interface MedicalRecord {
  id: string
  diagnosis: string
  symptoms: string
  treatment: string
  prescription: string
  notes: string
  attachments: string
  createdAt: string
  doctor: {
    name: string
    specialization: string
  }
  appointment?: {
    date: string
    title: string
  }
}

export default function PatientMedicalRecordsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [records, setRecords] = useState<MedicalRecord[]>([])
  const [filteredRecords, setFilteredRecords] = useState<MedicalRecord[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
      return
    }

    if (user && user.role !== 'PATIENT') {
      router.push('/login')
      return
    }

    if (user) {
      fetchMedicalRecords()
    }
  }, [user, loading, router])

  useEffect(() => {
    filterRecords()
  }, [records, searchTerm])

  const fetchMedicalRecords = async () => {
    try {
      const response = await fetch('/api/patient/medical-records')
      if (response.ok) {
        const data = await response.json()
        setRecords(data.records || [])
      }
    } catch (error) {
      console.error('Error fetching medical records:', error)
    } finally {
      setDataLoading(false)
    }
  }

  const filterRecords = () => {
    let filtered = records

    if (searchTerm) {
      filtered = filtered.filter(record =>
        record.diagnosis?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.symptoms?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.treatment?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.doctor.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredRecords(filtered)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getSeverityColor = (diagnosis: string) => {
    const lowerDiagnosis = diagnosis?.toLowerCase() || ''
    if (lowerDiagnosis.includes('severe') || lowerDiagnosis.includes('critical')) {
      return 'bg-red-100 text-red-800'
    } else if (lowerDiagnosis.includes('moderate')) {
      return 'bg-yellow-100 text-yellow-800'
    } else {
      return 'bg-green-100 text-green-800'
    }
  }

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading medical records...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/patient/dashboard" className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600 mr-2" />
                <span className="text-xl font-bold text-gray-900">MediCare HMS</span>
              </Link>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/patient/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
              <Link href="/patient/appointments" className="text-gray-700 hover:text-blue-600">Appointments</Link>
              <Link href="/patient/medical-records" className="text-blue-600 font-medium">Medical Records</Link>
              <Link href="/patient/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Medical Records</h1>
          <p className="text-gray-600">View and manage your complete medical history.</p>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search medical records by diagnosis, symptoms, treatment, or doctor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Medical Records List */}
        {filteredRecords.length > 0 ? (
          <div className="space-y-6">
            {filteredRecords.map((record) => (
              <Card key={record.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {record.doctor.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {record.diagnosis || 'General Checkup'}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Dr. {record.doctor.name} • {record.doctor.specialization}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(record.createdAt)}
                        </div>
                        {record.appointment && (
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {record.appointment.title}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {record.diagnosis && (
                        <Badge className={getSeverityColor(record.diagnosis)}>
                          {record.diagnosis}
                        </Badge>
                      )}
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Symptoms */}
                    {record.symptoms && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Symptoms</h4>
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                          {record.symptoms}
                        </p>
                      </div>
                    )}

                    {/* Treatment */}
                    {record.treatment && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                          {record.treatment}
                        </p>
                      </div>
                    )}

                    {/* Prescription */}
                    {record.prescription && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Prescription</h4>
                        <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded border border-blue-200">
                          {record.prescription}
                        </p>
                      </div>
                    )}

                    {/* Notes */}
                    {record.notes && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Additional Notes</h4>
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                          {record.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Attachments */}
                  {record.attachments && (
                    <div className="mt-6">
                      <h4 className="font-medium text-gray-900 mb-2">Attachments</h4>
                      <div className="flex flex-wrap gap-2">
                        {record.attachments.split(',').map((attachment, index) => (
                          <Button key={index} variant="outline" size="sm">
                            <FileText className="h-4 w-4 mr-2" />
                            {attachment.trim()}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No medical records found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm 
                  ? 'Try adjusting your search criteria.'
                  : 'You have no medical records available yet. Your records will appear here after your appointments.'
                }
              </p>
              <Link href="/patient/appointments/new">
                <Button>
                  Schedule Your First Appointment
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}