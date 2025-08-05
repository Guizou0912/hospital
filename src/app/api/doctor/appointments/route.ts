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

    const appointments = await db.appointment.findMany({
      where: {
        doctorId: user.doctor?.id
      },
      include: {
        patient: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
                phone: true
              }
            }
          }
        },
        department: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        startTime: 'asc'
      }
    })

    return NextResponse.json({
      appointments: appointments.map(apt => ({
        id: apt.id,
        title: apt.title || 'Medical Appointment',
        startTime: apt.startTime,
        endTime: apt.endTime,
        status: apt.status,
        notes: apt.notes,
        patient: {
          id: apt.patient.id,
          name: apt.patient.user.name,
          email: apt.patient.user.email,
          phone: apt.patient.user.phone
        },
        department: apt.department?.name
      }))
    })

  } catch (error) {
    console.error('Get doctor appointments error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}