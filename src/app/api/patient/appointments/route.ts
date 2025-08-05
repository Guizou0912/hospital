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

    const appointments = await db.appointment.findMany({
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
        doctor: {
          name: apt.doctor.user.name,
          specialization: apt.doctor.specialization || 'General Practitioner'
        },
        department: apt.department?.name
      }))
    })

  } catch (error) {
    console.error('Get patient appointments error:', error)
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

    if (user.role !== 'PATIENT') {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    const { doctorId, title, description, startTime, endTime, departmentId } = await request.json()

    // Validate required fields
    if (!doctorId || !startTime || !endTime) {
      return NextResponse.json(
        { error: 'Doctor, start time, and end time are required' },
        { status: 400 }
      )
    }

    // Check if doctor exists
    const doctor = await db.doctor.findUnique({
      where: { id: doctorId },
      include: { user: true }
    })

    if (!doctor) {
      return NextResponse.json(
        { error: 'Doctor not found' },
        { status: 404 }
      )
    }

    // Create appointment
    const appointment = await db.appointment.create({
      data: {
        patientId: user.patient!.id,
        doctorId,
        departmentId,
        title: title || 'Medical Appointment',
        description,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        status: 'SCHEDULED'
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
        department: {
          select: {
            name: true
          }
        }
      }
    })

    return NextResponse.json({
      message: 'Appointment created successfully',
      appointment: {
        id: appointment.id,
        title: appointment.title,
        startTime: appointment.startTime,
        endTime: appointment.endTime,
        status: appointment.status,
        doctor: {
          name: appointment.doctor.user.name,
          specialization: appointment.doctor.specialization || 'General Practitioner'
        },
        department: appointment.department?.name
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Create appointment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}