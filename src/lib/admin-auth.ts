import { NextRequest } from 'next/server'
import { prisma } from './prisma'
import { verifyToken } from './auth'

export async function verifyAdminAuth(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value
    
    if (!token) {
      return null
    }

    const decoded = verifyToken(token)
    
    if (!decoded) {
      return null
    }

    // Check if user is an admin
    const admin = await prisma.admin.findUnique({
      where: { email: decoded.email },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
      }
    })

    if (!admin || !admin.isActive) {
      return null
    }

    return admin
  } catch (error) {
    console.error('Admin auth verification error:', error)
    return null
  }
}

export function requireAdminRole(allowedRoles: string[] = ['SUPER_ADMIN', 'MODERATOR', 'QUEST_MANAGER']) {
  return (admin: any) => {
    return admin && allowedRoles.includes(admin.role)
  }
}