import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const doctors = await db.doctor.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        },
        department: {
          select: {
            name: true,
            id: true
          }
        }
      },
      where: {
        user: {
          isActive: true
        }
      },
      orderBy: {
        user: {
          name: 'asc'
        }
      }
    })

    return NextResponse.json({
      doctors: doctors.map(doctor => ({
        id: doctor.id,
        name: doctor.user.name,
        email: doctor.user.email,
        phone: doctor.user.phone,
        specialization: doctor.specialization,
        licenseNumber: doctor.licenseNumber,
        experience: doctor.experience,
        consultationFee: doctor.consultationFee,
        bio: doctor.bio,
        department: doctor.department ? {
          id: doctor.department.id,
          name: doctor.department.name
        } : null
      }))
    })

  } catch (error) {
    console.error('Get doctors error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}