import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file0') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type
    const validTypes = ['video/mp4', 'video/webm', 'video/avi', 'video/quicktime', 'video/x-matroska']
    if (!validTypes.includes(file.type) && !file.name.match(/\.(mp4|mkv|avi|webm)$/i)) {
      return NextResponse.json({ error: 'Invalid video file format' }, { status: 400 })
    }

    // In a real implementation, this would use ffmpeg to extract embedded subtitles
    // For demo purposes, we return a sample SRT content
    
    const sampleSRT = `1
00:00:00,000 --> 00:00:05,000
This is a sample subtitle track extracted from your video.

2
00:00:05,000 --> 00:00:10,000
In a production environment, this would contain the actual subtitles.

3
00:00:10,000 --> 00:00:15,000
Subtitle extraction requires ffmpeg server-side installation.
`

    const sampleVTT = `WEBVTT

00:00:00.000 --> 00:00:05.000
This is a sample subtitle track extracted from your video.

00:00:05.000 --> 00:00:10.000
In a production environment, this would contain the actual subtitles.

00:00:10.000 --> 00:00:15.000
Subtitle extraction requires ffmpeg server-side installation.
`

    const baseName = file.name.replace(/\.[^/.]+$/, '')
    
    const subtitles = [
      {
        language: 'English',
        format: 'SRT',
        url: `data:text/plain;charset=utf-8,${encodeURIComponent(sampleSRT)}`,
        filename: `${baseName}.srt`,
      },
      {
        language: 'English',
        format: 'VTT',
        url: `data:text/plain;charset=utf-8,${encodeURIComponent(sampleVTT)}`,
        filename: `${baseName}.vtt`,
      }
    ]

    return NextResponse.json({
      success: true,
      subtitles,
      note: 'This demo provides sample subtitles. Actual subtitle extraction requires ffmpeg server-side installation.',
      info: 'SRT (SubRip) and VTT (WebVTT) are the most common subtitle formats.'
    })

  } catch (error) {
    console.error('Subtitle extraction error:', error)
    return NextResponse.json(
      { error: 'Failed to extract subtitles' },
      { status: 500 }
    )
  }
}
