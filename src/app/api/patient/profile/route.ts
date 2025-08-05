import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'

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

    const patient = await db.patient.findUnique({
      where: { userId: user.id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            phone: true,
            createdAt: true,
            updatedAt: true
          }
        }
      }
    })

    if (!patient) {
      return NextResponse.json(
        { error: 'Patient profile not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      patient: {
        id: patient.id,
        userId: patient.userId,
        dateOfBirth: patient.dateOfBirth,
        gender: patient.gender,
        address: patient.address,
        emergencyContact: patient.emergencyContact,
        bloodType: patient.bloodType,
        allergies: patient.allergies,
        medicalHistory: patient.medicalHistory,
        user: patient.user
      }
    })

  } catch (error) {
    console.error('Get patient profile error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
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

    const {
      name,
      phone,
      dateOfBirth,
      gender,
      address,
      emergencyContact,
      bloodType,
      allergies,
      medicalHistory
    } = await request.json()

    // Update user information
    const updatedUser = await db.user.update({
      where: { id: user.id },
      data: {
        ...(name && { name }),
        ...(phone !== undefined && { phone })
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        createdAt: true,
        updatedAt: true
      }
    })

    // Update patient information
    const updatedPatient = await db.patient.update({
      where: { userId: user.id },
      data: {
        ...(dateOfBirth !== undefined && { dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null }),
        ...(gender !== undefined && { gender: gender || null }),
        ...(address !== undefined && { address: address || null }),
        ...(emergencyContact !== undefined && { emergencyContact: emergencyContact || null }),
        ...(bloodType !== undefined && { bloodType: bloodType || null }),
        ...(allergies !== undefined && { allergies: allergies || null }),
        ...(medicalHistory !== undefined && { medicalHistory: medicalHistory || null })
      }
    })

    return NextResponse.json({
      message: 'Profile updated successfully',
      user: updatedUser,
      patient: updatedPatient
    })

  } catch (error) {
    console.error('Update patient profile error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}