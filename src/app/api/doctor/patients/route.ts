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

    // Get all patients that have appointments or medical records with this doctor
    const patients = await db.patient.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        },
        appointments: {
          where: {
            doctorId: user.doctor?.id
          },
          select: {
            id: true,
            startTime: true,
            status: true
          },
          orderBy: {
            startTime: 'desc'
          },
          take: 1 // Get the most recent appointment
        },
        medicalRecords: {
          where: {
            doctorId: user.doctor?.id
          },
          select: {
            id: true,
            createdAt: true,
            diagnosis: true
          },
          orderBy: {
            createdAt: 'desc'
          },
          take: 1 // Get the most recent medical record
        }
      },
      where: {
        OR: [
          {
            appointments: {
              some: {
                doctorId: user.doctor?.id
              }
            }
          },
          {
            medicalRecords: {
              some: {
                doctorId: user.doctor?.id
              }
            }
          }
        ]
      },
      orderBy: {
        user: {
          name: 'asc'
        }
      }
    })

    return NextResponse.json({
      patients: patients.map(patient => ({
        id: patient.id,
        name: patient.user.name,
        email: patient.user.email,
        phone: patient.user.phone,
        dateOfBirth: patient.dateOfBirth,
        gender: patient.gender,
        bloodType: patient.bloodType,
        allergies: patient.allergies,
        lastAppointment: patient.appointments[0] || null,
        lastMedicalRecord: patient.medicalRecords[0] || null
      }))
    })

  } catch (error) {
    console.error('Get doctor patients error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}