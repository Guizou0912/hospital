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

    if (user.role !== 'PATIENT') {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    const medicalRecords = await db.medicalRecord.findMany({
      where: {
        patientId: user.patient?.id
      },
      include: {
        doctor: {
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
        doctor: {
          name: record.doctor.user.name,
          specialization: record.doctor.specialization || 'General Practitioner'
        },
        appointment: record.appointment ? {
          date: record.appointment.startTime,
          title: record.appointment.title
        } : null
      }))
    })

  } catch (error) {
    console.error('Get patient medical records error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}