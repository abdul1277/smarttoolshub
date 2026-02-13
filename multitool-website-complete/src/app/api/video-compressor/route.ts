import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file0') as File
    const quality = formData.get('quality') as string || 'medium'

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type
    const validTypes = ['video/mp4', 'video/webm', 'video/avi', 'video/quicktime', 'video/x-matroska']
    if (!validTypes.includes(file.type) && !file.name.match(/\.(mp4|webm|avi|mov|mkv)$/i)) {
      return NextResponse.json({ error: 'Invalid video file format' }, { status: 400 })
    }

    // Calculate estimated compressed size based on quality
    const qualitySettings: Record<string, { reduction: number; bitrate: string; crf: number }> = {
      low: { reduction: 0.6, bitrate: '1 Mbps', crf: 28 },
      medium: { reduction: 0.4, bitrate: '2.5 Mbps', crf: 23 },
      high: { reduction: 0.2, bitrate: '5 Mbps', crf: 18 },
    }

    const settings = qualitySettings[quality] || qualitySettings.medium
    const estimatedSize = Math.round(file.size * (1 - settings.reduction))

    const filename = file.name.replace(/\.[^/.]+$/, '') + '_compressed.mp4'

    return NextResponse.json({
      success: true,
      downloadUrl: null,
      filename,
      size: estimatedSize,
      originalSize: file.size,
      compressionRatio: `${Math.round(settings.reduction * 100)}% reduction`,
      qualitySettings: {
        preset: quality,
        targetBitrate: settings.bitrate,
        crfValue: settings.crf,
      },
      note: 'Video compression requires ffmpeg server-side installation. This shows estimated results.',
      info: 'In production, the video would be re-encoded using H.264/HEVC codec with the specified quality preset.'
    })

  } catch (error) {
    console.error('Video compression error:', error)
    return NextResponse.json(
      { error: 'Failed to compress video' },
      { status: 500 }
    )
  }
}
