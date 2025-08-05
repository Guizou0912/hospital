import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    if (user.role !== 'DOCTOR') {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    const medicalRecords = await db.medicalRecord.findMany({
      where: {
        doctorId: user.doctor?.id
      },
      include: {
        patient: {
          include: {
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        appointment: {
          select: {
            startTime: true,
            title: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({
      records: medicalRecords.map(record => ({
        id: record.id,
        diagnosis: record.diagnosis,
        symptoms: record.symptoms,
        treatment: record.treatment,
        prescription: record.prescription,
        notes: record.notes,
        attachments: record.attachments,
        createdAt: record.createdAt,
        patient: {
          id: record.patient.id,
          name: record.patient.user.name,
          email: record.patient.user.email
        },
        appointment: record.appointment ? {
          date: record.appointment.startTime,
          title: record.appointment.title
        } : null
      }))
    })

  } catch (error) {
    console.error('Get doctor medical records error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    if (user.role !== 'DOCTOR') {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    const {
      patientId,
      appointmentId,
      diagnosis,
      symptoms,
      treatment,
      prescription,
      notes,
      attachments
    } = await request.json()

    // Validate required fields
    if (!patientId || !diagnosis) {
      return NextResponse.json(
        { error: 'Patient ID and diagnosis are required' },
        { status: 400 }
      )
    }

    // Check if patient exists
    const patient = await db.patient.findUnique({
      where: { id: patientId },
      include: { user: true }
    })

    if (!patient) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      )
    }

    // Create medical record
    const medicalRecord = await db.medicalRecord.create({
      data: {
        patientId,
        doctorId: user.doctor!.id,
        appointmentId,
        diagnosis,
        symptoms,
        treatment,
        prescription,
        notes,
        attachments
      },
      include: {
        patient: {
          include: {
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        doctor: {
          include: {
            user: {
              select: {
                name: true
              }
            }
          }
        }
      }
    })

    return NextResponse.json({
      message: 'Medical record created successfully',
      record: {
        id: medicalRecord.id,
        diagnosis: medicalRecord.diagnosis,
        symptoms: medicalRecord.symptoms,
        treatment: medicalRecord.treatment,
        prescription: medicalRecord.prescription,
        notes: medicalRecord.notes,
        createdAt: medicalRecord.createdAt,
        patient: {
          name: medicalRecord.patient.user.name
        },
        doctor: {
          name: medicalRecord.doctor.user.name
        }
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Create medical record error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}