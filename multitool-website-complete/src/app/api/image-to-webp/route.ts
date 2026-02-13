import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file0') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/bmp', 'image/webp']
    if (!validTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid image format. Supported: PNG, JPG, JPEG, GIF, BMP' }, { status: 400 })
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Convert to WebP using sharp
    const webpBuffer = await sharp(buffer)
      .webp({ quality: 85 })
      .toBuffer()

    // Convert to base64 for download
    const base64 = webpBuffer.toString('base64')
    const dataUrl = `data:image/webp;base64,${base64}`

    const filename = file.name.replace(/\.[^/.]+$/, '') + '.webp'

    return NextResponse.json({
      success: true,
      downloadUrl: dataUrl,
      filename,
      size: webpBuffer.length,
      originalSize: file.size,
      compressionRatio: `${Math.round((1 - webpBuffer.length / file.size) * 100)}% size reduction`,
      quality: 85,
    })

  } catch (error) {
    console.error('Image to WebP error:', error)
    return NextResponse.json(
      { error: 'Failed to convert image to WebP' },
      { status: 500 }
    )
  }
}
