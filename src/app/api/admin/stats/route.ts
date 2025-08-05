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

    if (user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    // Get user counts
    const totalPatients = await db.patient.count()
    const totalDoctors = await db.doctor.count()
    const totalStaff = await db.staff.count()

    // Get appointment counts
    const totalAppointments = await db.appointment.count()
    const completedAppointments = await db.appointment.count({
      where: { status: 'COMPLETED' }
    })

    // Get recent appointments (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const recentAppointments = await db.appointment.count({
      where: {
        startTime: {
          gte: sevenDaysAgo
        }
      }
    })

    // Get medical records count
    const totalMedicalRecords = await db.medicalRecord.count()

    // Get invoice and payment stats
    const totalInvoices = await db.invoice.count()
    const invoices = await db.invoice.findMany({
      select: {
        total: true,
        payments: {
          select: {
            amount: true,
            status: true
          }
        }
      }
    })

    let totalRevenue = 0
    let pendingPayments = 0

    invoices.forEach(invoice => {
      const paidAmount = invoice.payments
        .filter(p => p.status === 'PAID')
        .reduce((sum, p) => sum + p.amount, 0)
      
      totalRevenue += paidAmount
      
      if (paidAmount < invoice.total) {
        pendingPayments++
      }
    })

    const stats = {
      totalPatients,
      totalDoctors,
      totalStaff,
      totalAppointments,
      totalMedicalRecords,
      totalInvoices,
      totalRevenue,
      recentAppointments,
      completedAppointments,
      pendingPayments
    }

    return NextResponse.json({ stats })

  } catch (error) {
    console.error('Get admin stats error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}