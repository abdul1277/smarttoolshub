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
    if (!validTypes.includes(file.type) && !file.name.match(/\.(mp4|webm|avi|mov|mkv)$/i)) {
      return NextResponse.json({ error: 'Invalid video file format' }, { status: 400 })
    }

    // Extract basic file metadata
    const extension = file.name.split('.').pop()?.toLowerCase() || 'unknown'
    
    // Map file extension to likely codec
    const codecMap: Record<string, { video: string; audio: string; container: string }> = {
      mp4: { video: 'H.264/AVC', audio: 'AAC', container: 'MP4' },
      webm: { video: 'VP9', audio: 'Opus/Vorbis', container: 'WebM' },
      avi: { video: 'MPEG-4/Xvid', audio: 'MP3/AC3', container: 'AVI' },
      mov: { video: 'H.264/ProRes', audio: 'AAC/PCM', container: 'QuickTime MOV' },
      mkv: { video: 'H.264/HEVC/VP9', audio: 'AAC/Opus/AC3', container: 'Matroska' },
    }

    const codecs = codecMap[extension] || { video: 'Unknown', audio: 'Unknown', container: extension.toUpperCase() }

    // Simulate video metadata extraction
    // In a real implementation, this would use ffprobe or similar
    const metadata = {
      filename: file.name,
      file_size: formatBytes(file.size),
      file_type: file.type || 'video/' + extension,
      container_format: codecs.container,
      video_codec: codecs.video,
      audio_codec: codecs.audio,
      estimated_duration: 'Requires ffprobe',
      estimated_resolution: 'Requires ffprobe',
      estimated_bitrate: 'Requires ffprobe',
      estimated_fps: 'Requires ffprobe',
      extension: extension,
      last_modified: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      metadata,
      note: 'Full metadata extraction requires server-side ffprobe installation. This shows basic file information.'
    })

  } catch (error) {
    console.error('Video metadata error:', error)
    return NextResponse.json(
      { error: 'Failed to extract video metadata' },
      { status: 500 }
    )
  }
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
