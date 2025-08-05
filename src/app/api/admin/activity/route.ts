import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'

interface ActivityItem {
  id: string
  type: 'appointment' | 'medical_record' | 'payment' | 'user_registration'
  description: string
  timestamp: string
  user: string
}

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    if (user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    const activity: ActivityItem[] = []

    // Get recent appointments
    const recentAppointments = await db.appointment.findMany({
      include: {
        patient: {
          include: {
            user: {
              select: { name: true }
            }
          }
        },
        doctor: {
          include: {
            user: {
              select: { name: true }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })

    recentAppointments.forEach(apt => {
      activity.push({
        id: `apt-${apt.id}`,
        type: 'appointment',
        description: `Appointment ${apt.status.toLowerCase()} for ${apt.patient.user.name} with Dr. ${apt.doctor.user.name}`,
        timestamp: apt.createdAt.toISOString(),
        user: apt.patient.user.name
      })
    })

    // Get recent medical records
    const recentRecords = await db.medicalRecord.findMany({
      include: {
        patient: {
          include: {
            user: {
              select: { name: true }
            }
          }
        },
        doctor: {
          include: {
            user: {
              select: { name: true }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })

    recentRecords.forEach(record => {
      activity.push({
        id: `rec-${record.id}`,
        type: 'medical_record',
        description: `Medical record created for ${record.patient.user.name} by Dr. ${record.doctor.user.name}`,
        timestamp: record.createdAt.toISOString(),
        user: record.doctor.user.name
      })
    })

    // Get recent payments
    const recentPayments = await db.payment.findMany({
      include: {
        patient: {
          include: {
            user: {
              select: { name: true }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })

    recentPayments.forEach(payment => {
      activity.push({
        id: `pay-${payment.id}`,
        type: 'payment',
        description: `Payment of $${payment.amount} received from ${payment.patient.user.name}`,
        timestamp: payment.createdAt.toISOString(),
        user: payment.patient.user.name
      })
    })

    // Get recent user registrations
    const recentUsers = await db.user.findMany({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })

    recentUsers.forEach(user => {
      activity.push({
        id: `user-${user.id}`,
        type: 'user_registration',
        description: `New ${user.role.toLowerCase()} registered: ${user.name}`,
        timestamp: user.createdAt.toISOString(),
        user: user.name
      })
    })

    // Sort all activity by timestamp (most recent first)
    activity.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    // Return only the top 20 activities
    return NextResponse.json({
      activity: activity.slice(0, 20)
    })

  } catch (error) {
    console.error('Get admin activity error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}