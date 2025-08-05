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

    const invoices = await db.invoice.findMany({
      where: {
        patientId: user.patient?.id
      },
      include: {
        appointment: {
          select: {
            title: true,
            startTime: true
          }
        },
        payments: {
          select: {
            id: true,
            amount: true,
            status: true,
            paymentMethod: true,
            createdAt: true
          },
          orderBy: {
            createdAt: 'desc'
          }
        },
        items: {
          select: {
            description: true,
            quantity: true,
            unitPrice: true,
            total: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({
      invoices: invoices.map(invoice => ({
        id: invoice.id,
        invoiceNumber: invoice.invoiceNumber,
        amount: invoice.amount,
        tax: invoice.tax,
        total: invoice.total,
        status: invoice.status,
        dueDate: invoice.dueDate,
        notes: invoice.notes,
        createdAt: invoice.createdAt,
        appointment: invoice.appointment ? {
          title: invoice.appointment.title,
          startTime: invoice.appointment.startTime
        } : null,
        payments: invoice.payments,
        items: invoice.items
      }))
    })

  } catch (error) {
    console.error('Get patient billing error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}