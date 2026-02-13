import { NextRequest, NextResponse } from 'next/server'

interface ThumbnailInfo {
  quality: string
  url: string
  width: number
  height: number
}

function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) {
      return match[1]
    }
  }

  return null
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { url } = body

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    const videoId = extractVideoId(url)

    if (!videoId) {
      return NextResponse.json({ error: 'Invalid YouTube URL' }, { status: 400 })
    }

    const thumbnailFormats: ThumbnailInfo[] = [
      { quality: 'maxresdefault', url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`, width: 1280, height: 720 },
      { quality: 'sddefault', url: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`, width: 640, height: 480 },
      { quality: 'hqdefault', url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`, width: 480, height: 360 },
      { quality: 'mqdefault', url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`, width: 320, height: 180 },
      { quality: 'default', url: `https://img.youtube.com/vi/${videoId}/default.jpg`, width: 120, height: 90 },
    ]

    // Check which thumbnails actually exist
    const availableThumbnails: ThumbnailInfo[] = []
    
    for (const thumbnail of thumbnailFormats) {
      try {
        const response = await fetch(thumbnail.url, { method: 'HEAD' })
        if (response.ok) {
          availableThumbnails.push(thumbnail)
        }
      } catch {
        // Skip if fetch fails
      }
    }

    if (availableThumbnails.length === 0) {
      return NextResponse.json({ error: 'No thumbnails found for this video' }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      videoId,
      thumbnails: availableThumbnails
    })

  } catch (error) {
    console.error('YouTube thumbnail error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch YouTube thumbnail' },
      { status: 500 }
    )
  }
}
