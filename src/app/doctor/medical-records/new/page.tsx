'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuth } from '@/hooks/use-auth'
import { 
  FileText, 
  User, 
  Calendar,
  Save,
  ArrowLeft,
  Loader2,
  Stethoscope
} from 'lucide-react'

interface Patient {
  id: string
  name: string
  email: string
  phone?: string
}

interface Appointment {
  id: string
  title: string
  startTime: string
  patient: {
    name: string
    id: string
  }
}

export default function NewMedicalRecordPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [patients, setPatients] = useState<Patient[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [formData, setFormData] = useState({
    patientId: '',
    appointmentId: '',
    diagnosis: '',
    symptoms: '',
    treatment: '',
    prescription: '',
    notes: '',
    attachments: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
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
      fetchPatients()
      fetchAppointments()
    }
  }, [user, loading, router])

  const fetchPatients = async () => {
    try {
      const response = await fetch('/api/doctor/patients')
      if (response.ok) {
        const data = await response.json()
        setPatients(data.patients || [])
      }
    } catch (error) {
      console.error('Error fetching patients:', error)
    } finally {
      setDataLoading(false)
    }
  }

  const fetchAppointments = async () => {
    try {
      const response = await fetch('/api/doctor/appointments')
      if (response.ok) {
        const data = await response.json()
        setAppointments(data.appointments || [])
      }
    } catch (error) {
      console.error('Error fetching appointments:', error)
    }
  }

  const handlePatientChange = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId)
    setSelectedPatient(patient || null)
    setFormData(prev => ({ 
      ...prev, 
      patientId,
      appointmentId: '' // Reset appointment when patient changes
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.patientId || !formData.diagnosis) {
      setError('Patient and diagnosis are required')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/doctor/medical-records', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientId: formData.patientId,
          appointmentId: formData.appointmentId || null,
          diagnosis: formData.diagnosis,
          symptoms: formData.symptoms,
          treatment: formData.treatment,
          prescription: formData.prescription,
          notes: formData.notes,
          attachments: formData.attachments
        }),
      })

      const result = await response.json()

      if (response.ok) {
        router.push('/doctor/medical-records?message=Medical record created successfully')
      } else {
        setError(result.error || 'Failed to create medical record')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const patientAppointments = appointments.filter(apt => apt.patient.id === formData.patientId)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/doctor/medical-records" className="flex items-center">
                <ArrowLeft className="h-6 w-6 text-gray-600 mr-2" />
                <span className="text-xl font-bold text-gray-900">Create Medical Record</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">New Medical Record</h1>
          <p className="text-gray-600">Create a new medical record for your patient.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Medical Record Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Medical Information</CardTitle>
                <CardDescription>
                  Fill in the patient's medical information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {/* Patient Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="patient">Select Patient</Label>
                    <Select value={formData.patientId} onValueChange={handlePatientChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a patient" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map((patient) => (
                          <SelectItem key={patient.id} value={patient.id}>
                            <div>
                              <div className="font-medium">{patient.name}</div>
                              <div className="text-sm text-gray-500">{patient.email}</div>
                              {patient.phone && (
                                <div className="text-sm text-gray-500">{patient.phone}</div>
                              )}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Appointment Selection */}
                  {formData.patientId && patientAppointments.length > 0 && (
                    <div className="space-y-2">
                      <Label htmlFor="appointment">Link to Appointment (Optional)</Label>
                      <Select value={formData.appointmentId} onValueChange={(value) => setFormData(prev => ({ ...prev, appointmentId: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select appointment" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">No specific appointment</SelectItem>
                          {patientAppointments.map((appointment) => (
                            <SelectItem key={appointment.id} value={appointment.id}>
                              <div>
                                <div className="font-medium">{appointment.title}</div>
                                <div className="text-sm text-gray-500">
                                  {new Date(appointment.startTime).toLocaleDateString()}
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Diagnosis */}
                  <div className="space-y-2">
                    <Label htmlFor="diagnosis">Diagnosis *</Label>
                    <Input
                      id="diagnosis"
                      value={formData.diagnosis}
                      onChange={(e) => setFormData(prev => ({ ...prev, diagnosis: e.target.value }))}
                      placeholder="Enter the diagnosis"
                      required
                    />
                  </div>

                  {/* Symptoms */}
                  <div className="space-y-2">
                    <Label htmlFor="symptoms">Symptoms</Label>
                    <Textarea
                      id="symptoms"
                      value={formData.symptoms}
                      onChange={(e) => setFormData(prev => ({ ...prev, symptoms: e.target.value }))}
                      placeholder="Describe the symptoms reported by the patient"
                      rows={3}
                    />
                  </div>

                  {/* Treatment */}
                  <div className="space-y-2">
                    <Label htmlFor="treatment">Treatment Plan</Label>
                    <Textarea
                      id="treatment"
                      value={formData.treatment}
                      onChange={(e) => setFormData(prev => ({ ...prev, treatment: e.target.value }))}
                      placeholder="Describe the treatment plan and procedures"
                      rows={4}
                    />
                  </div>

                  {/* Prescription */}
                  <div className="space-y-2">
                    <Label htmlFor="prescription">Prescription</Label>
                    <Textarea
                      id="prescription"
                      value={formData.prescription}
                      onChange={(e) => setFormData(prev => ({ ...prev, prescription: e.target.value }))}
                      placeholder="List prescribed medications with dosage and instructions"
                      rows={3}
                    />
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Any additional notes or observations"
                      rows={3}
                    />
                  </div>

                  {/* Attachments */}
                  <div className="space-y-2">
                    <Label htmlFor="attachments">Attachments</Label>
                    <Input
                      id="attachments"
                      value={formData.attachments}
                      onChange={(e) => setFormData(prev => ({ ...prev, attachments: e.target.value }))}
                      placeholder="List any attachments (comma-separated)"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end space-x-4">
                    <Link href="/doctor/medical-records">
                      <Button variant="outline">Cancel</Button>
                    </Link>
                    <Button type="submit" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating Record...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Create Medical Record
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Patient Info Sidebar */}
          <div>
            {selectedPatient ? (
              <Card>
                <CardHeader>
                  <CardTitle>Patient Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{selectedPatient.name}</h3>
                        <p className="text-sm text-gray-600">{selectedPatient.email}</p>
                        {selectedPatient.phone && (
                          <p className="text-sm text-gray-500">{selectedPatient.phone}</p>
                        )}
                      </div>
                    </div>

                    {patientAppointments.length > 0 && (
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Recent Appointments</h4>
                        <div className="space-y-2">
                          {patientAppointments.slice(0, 3).map((appointment) => (
                            <div key={appointment.id} className="text-sm">
                              <div className="font-medium">{appointment.title}</div>
                              <div className="text-gray-500">
                                {new Date(appointment.startTime).toLocaleDateString()}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-blue-50 p-3 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Medical Record Guidelines</h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Be thorough and accurate</li>
                        <li>• Include all relevant information</li>
                        <li>• Use clear medical terminology</li>
                        <li>• Document patient communication</li>
                        <li>• Follow HIPAA guidelines</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-6 text-center">
                  <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-medium text-gray-900 mb-2">Select a Patient</h3>
                  <p className="text-sm text-gray-600">
                    Choose a patient from the list to create their medical record.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}