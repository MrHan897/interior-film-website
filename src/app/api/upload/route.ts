import { NextRequest, NextResponse } from 'next/server'
import { mkdir, writeFile } from 'fs/promises'
import { join } from 'path'
import { randomUUID } from 'crypto'
import { applyRateLimit } from '@/lib/rate-limiter'

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024

function detectImageExtension(buffer: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpg'
  }

  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return 'png'
  }

  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp'
  }

  return null
}

export async function POST(request: NextRequest) {
  try {
    const rateLimitResult = await applyRateLimit(request, 'upload')
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: rateLimitResult.message },
        { status: rateLimitResult.status, headers: rateLimitResult.headers }
      )
    }

    const data = await request.formData()
    const uploaded = data.get('file')

    if (!(uploaded instanceof File)) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    if (uploaded.size <= 0 || uploaded.size > MAX_UPLOAD_SIZE) {
      return NextResponse.json({ error: '파일 크기는 5MB 이하여야 합니다.' }, { status: 400 })
    }

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(uploaded.type)) {
      return NextResponse.json({ error: '지원되지 않는 파일 형식입니다.' }, { status: 400 })
    }

    const bytes = await uploaded.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const extension = detectImageExtension(buffer)

    if (!extension) {
      return NextResponse.json({ error: '유효한 이미지 파일이 아닙니다.' }, { status: 400 })
    }

    const fileName = `portfolio_${randomUUID()}.${extension}`
    const uploadDirectory = join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadDirectory, { recursive: true })
    const path = join(uploadDirectory, fileName)
    await writeFile(path, buffer)

    // 클라이언트에 파일 URL 반환
    return NextResponse.json(
      { success: true, url: `/uploads/${fileName}` },
      { headers: rateLimitResult.headers }
    )
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
