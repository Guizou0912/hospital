import jwt from 'jsonwebtoken'
import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { UserRole } from '@prisma/client'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export interface DecodedToken {
  userId: string
  email: string
  role: UserRole
  iat: number
  exp: number
}

export function verifyToken(request: NextRequest): DecodedToken | null {
  try {
    const token = request.cookies.get('auth-token')?.value
    
    if (!token) {
      return null
    }

    const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken
    return decoded
  } catch (error) {
    console.error('Token verification error:', error)
    return null
  }
}

export async function getCurrentUser(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    
    if (!decoded) {
      return null
    }

    const user = await db.user.findUnique({
      where: { id: decoded.userId },
      include: {
        patient: true,
        doctor: true,
        staff: true
      }
    })

    if (!user || !user.isActive) {
      return null
    }

    return user
  } catch (error) {
    console.error('Get current user error:', error)
    return null
  }
}

export function requireAuth(request: NextRequest) {
  const decoded = verifyToken(request)
  
  if (!decoded) {
    throw new Error('Authentication required')
  }

  return decoded
}

export function requireRole(request: NextRequest, requiredRoles: UserRole[]) {
  const decoded = requireAuth(request)
  
  if (!requiredRoles.includes(decoded.role)) {
    throw new Error('Insufficient permissions')
  }

  return decoded
}