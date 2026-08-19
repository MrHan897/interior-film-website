import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { collectTrafficMiddleware } from './middleware/traffic'
import { verifyToken, isTokenExpired } from './lib/auth'

const PUBLIC_API_METHODS: Record<string, readonly string[]> = {
  '/api/admin/login': ['POST', 'DELETE'],
  '/api/bookings': ['POST'],
  '/api/health': ['GET'],
  '/api/portfolio': ['GET'],
}

async function isValidAdminToken(token: string): Promise<boolean> {
  try {
    const payload = await verifyToken(token)
    if (!payload) return false

    return payload.role === 'admin' && !isTokenExpired(payload)
  } catch {
    return false
  }
}

function isPublicApiRequest(request: NextRequest): boolean {
  const methods = PUBLIC_API_METHODS[request.nextUrl.pathname]
  return Boolean(methods?.includes(request.method))
}

function hasAllowedOrigin(request: NextRequest): boolean {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return true

  const origin = request.headers.get('origin')
  return !origin || origin === request.nextUrl.origin
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!pathname.startsWith('/admin') && !pathname.startsWith('/api')) {
    collectTrafficMiddleware(request)
  }

  if (pathname.startsWith('/api')) {
    if (!hasAllowedOrigin(request)) {
      return NextResponse.json({ error: '허용되지 않은 요청 출처입니다.' }, { status: 403 })
    }

    if (isPublicApiRequest(request)) {
      return NextResponse.next()
    }

    const token = request.cookies.get('admin-token')?.value
    if (!token || !(await isValidAdminToken(token))) {
      return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
    }

    return NextResponse.next()
  }

  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get('admin-token')?.value

    if (pathname === '/admin/login') {
      if (token && await isValidAdminToken(token)) {
        return NextResponse.redirect(new URL('/admin/schedule', request.url))
      }
      return NextResponse.next()
    }

    if (!token || !(await isValidAdminToken(token))) {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\..*).*)'],
}
