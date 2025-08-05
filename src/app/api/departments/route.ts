import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const departments = await db.department.findMany({
      include: {
        headDoctor: {
          include: {
            user: {
              select: {
                name: true
              }
            }
          }
        },
        _count: {
          select: {
            doctors: true
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    })

    return NextResponse.json({
      departments: departments.map(dept => ({
        id: dept.id,
        name: dept.name,
        description: dept.description,
        headDoctor: dept.headDoctor ? {
          name: dept.headDoctor.user.name
        } : null,
        doctorCount: dept._count.doctors
      }))
    })

  } catch (error) {
    console.error('Get departments error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}