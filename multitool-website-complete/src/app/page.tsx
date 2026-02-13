'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  Youtube, Video, FileVideo, Subtitles, FileVideo2, 
  Image as ImageIcon, FileText, Instagram, Music2, Download, 
  Upload, X, Check, AlertCircle, Loader2, Moon, Sun,
  Sparkles, Clock, HardDrive, Settings
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Toaster } from '@/components/ui/toaster'

interface Tool {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  category: 'video' | 'image' | 'document' | 'social'
  acceptsFile?: boolean
  acceptsUrl?: boolean
  fileTypes?: string[]
}

const tools: Tool[] = [
  {
    id: 'youtube-thumbnail',
    name: 'YouTube Thumbnail Downloader',
    description: 'Download YouTube video thumbnails in multiple resolutions',
    icon: <Youtube className="h-6 w-6" />,
    category: 'video',
    acceptsUrl: true,
  },
  {
    id: 'video-to-mp3',
    name: 'Video to MP3 Converter',
    description: 'Convert video files to MP3 audio format',
    icon: <Music2 className="h-6 w-6" />,
    category: 'video',
    acceptsFile: true,
    fileTypes: ['.mp4', '.webm', '.avi', '.mov', '.mkv'],
  },
  {
    id: 'video-metadata',
    name: 'Video Metadata Viewer',
    description: 'View detailed metadata of video files',
    icon: <FileVideo className="h-6 w-6" />,
    category: 'video',
    acceptsFile: true,
    fileTypes: ['.mp4', '.webm', '.avi', '.mov', '.mkv'],
  },
  {
    id: 'subtitle-extractor',
    name: 'Subtitle Extractor',
    description: 'Extract embedded subtitles from video files',
    icon: <Subtitles className="h-6 w-6" />,
    category: 'video',
    acceptsFile: true,
    fileTypes: ['.mp4', '.mkv', '.avi', '.webm'],
  },
  {
    id: 'video-compressor',
    name: 'Video Compressor',
    description: 'Compress video files with customizable quality',
    icon: <FileVideo2 className="h-6 w-6" />,
    category: 'video',
    acceptsFile: true,
    fileTypes: ['.mp4', '.webm', '.avi', '.mov', '.mkv'],
  },
  {
    id: 'image-to-webp',
    name: 'Image to WebP Converter',
    description: 'Convert images to WebP format for better compression',
    icon: <ImageIcon className="h-6 w-6" />,
    category: 'image',
    acceptsFile: true,
    fileTypes: ['.png', '.jpg', '.jpeg', '.gif', '.bmp'],
  },
  {
    id: 'pdf-merger',
    name: 'PDF Merger',
    description: 'Merge multiple PDF files into one document',
    icon: <FileText className="h-6 w-6" />,
    category: 'document',
    acceptsFile: true,
    fileTypes: ['.pdf'],
  },
  {
    id: 'instagram-reel',
    name: 'Instagram Reel Downloader',
    description: 'Download Instagram Reels videos',
    icon: <Instagram className="h-6 w-6" />,
    category: 'social',
    acceptsUrl: true,
  },
  {
    id: 'tiktok-downloader',
    name: 'TikTok Downloader',
    description: 'Download TikTok videos without watermark',
    icon: <Music2 className="h-6 w-6" />,
    category: 'social',
    acceptsUrl: true,
  },
]

const categoryColors = {
  video: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  image: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
  document: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  social: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
}

const categoryNames = {
  video: 'Video Tools',
  image: 'Image Tools',
  document: 'Document Tools',
  social: 'Social Media',
}

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [isDark, setIsDark] = useState(false)
  const [url, setUrl] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [quality, setQuality] = useState('medium')
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  useEffect(() => {
    const theme = localStorage.getItem('theme')
    if (theme === 'dark') {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFiles(Array.from(e.dataTransfer.files))
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const handleUrlSubmit = async () => {
    if (!url || !selectedTool) return
    
    setProcessing(true)
    setProgress(0)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(`/api/${selectedTool.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'An error occurred')
      }

      setResult(data)
      toast({
        title: 'Success!',
        description: 'Your request has been processed successfully.',
      })
    } catch (err: any) {
      setError(err.message)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: err.message,
      })
    } finally {
      setProcessing(false)
      setProgress(100)
    }
  }

  const handleFileSubmit = async () => {
    if (!files.length || !selectedTool) return

    setProcessing(true)
    setProgress(0)
    setError(null)
    setResult(null)

    const formData = new FormData()
    files.forEach((file, index) => {
      formData.append(`file${index}`, file)
    })
    formData.append('quality', quality)

    try {
      const response = await fetch(`/api/${selectedTool.id}`, {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'An error occurred')
      }

      setResult(data)
      toast({
        title: 'Success!',
        description: 'Your file has been processed successfully.',
      })
    } catch (err: any) {
      setError(err.message)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: err.message,
      })
    } finally {
      setProcessing(false)
      setProgress(100)
    }
  }

  const downloadFile = (url: string, filename: string) => {
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const resetTool = () => {
    setUrl('')
    setFiles([])
    setProcessing(false)
    setProgress(0)
    setResult(null)
    setError(null)
  }

  const closeModal = () => {
    setSelectedTool(null)
    resetTool()
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">MultiTool Hub</h1>
              <p className="text-xs text-muted-foreground">9 Powerful Online Tools</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="relative"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            All Your Tools in One Place
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Free online tools for video processing, image conversion, PDF management, and social media downloads. 
            No registration required.
          </p>
        </div>

        {/* Tools Grid by Category */}
        <div className="space-y-10">
          {(['video', 'image', 'document', 'social'] as const).map((category) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-6">
                <Badge variant="outline" className={categoryColors[category]}>
                  {categoryNames[category]}
                </Badge>
                <Separator className="flex-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {tools
                  .filter((tool) => tool.category === category)
                  .map((tool) => (
                    <Card
                      key={tool.id}
                      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] border-border/50 hover:border-primary/50"
                      onClick={() => {
                        setSelectedTool(tool)
                        resetTool()
                      }}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className={`p-2.5 rounded-lg ${categoryColors[category]}`}>
                            {tool.icon}
                          </div>
                          <Badge variant="secondary" className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                            Open
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardTitle className="text-base mb-1.5">{tool.name}</CardTitle>
                        <CardDescription className="text-sm">
                          {tool.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-500">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Fast Processing</h3>
                  <p className="text-sm text-muted-foreground">Quick results with server-side processing</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-500">
                  <HardDrive className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Secure & Private</h3>
                  <p className="text-sm text-muted-foreground">Files are processed and deleted automatically</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500">
                  <Settings className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Customizable</h3>
                  <p className="text-sm text-muted-foreground">Adjust quality and format settings</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Tool Dialog */}
      <Dialog open={!!selectedTool} onOpenChange={closeModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <div className="flex items-center gap-3">
              {selectedTool && (
                <div className={`p-2 rounded-lg ${categoryColors[selectedTool.category]}`}>
                  {selectedTool.icon}
                </div>
              )}
              <div>
                <DialogTitle>{selectedTool?.name}</DialogTitle>
                <DialogDescription>{selectedTool?.description}</DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-6 py-4">
              {/* URL Input Section */}
              {selectedTool?.acceptsUrl && (
                <div className="space-y-4">
                  <Label htmlFor="url">Enter URL</Label>
                  <div className="flex gap-2">
                    <Input
                      id="url"
                      placeholder="Paste your URL here..."
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="flex-1"
                    />
                    <Button 
                      onClick={handleUrlSubmit}
                      disabled={!url || processing}
                    >
                      {processing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        'Process'
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {/* File Upload Section */}
              {selectedTool?.acceptsFile && (
                <div className="space-y-4">
                  <Label>Upload Files</Label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      dragActive
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept={selectedTool.fileTypes?.join(',')}
                      multiple={selectedTool.id === 'pdf-merger'}
                      onChange={handleFileSelect}
                    />
                    <Upload className="h-10 w-10 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm font-medium mb-1">
                      Drag and drop files here
                    </p>
                    <p className="text-xs text-muted-foreground">
                      or click to browse ({selectedTool.fileTypes?.join(', ')})
                    </p>
                  </div>

                  {/* Selected Files */}
                  {files.length > 0 && (
                    <div className="space-y-2">
                      {files.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-muted rounded-lg"
                        >
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium truncate max-w-[200px]">
                              {file.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              ({formatFileSize(file.size)})
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={(e) => {
                              e.stopPropagation()
                              setFiles(files.filter((_, i) => i !== index))
                            }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Quality Settings for Compressor */}
                  {selectedTool.id === 'video-compressor' && (
                    <div className="space-y-2">
                      <Label>Quality Preset</Label>
                      <Select value={quality} onValueChange={setQuality}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select quality" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low (Smallest Size)</SelectItem>
                          <SelectItem value="medium">Medium (Balanced)</SelectItem>
                          <SelectItem value="high">High (Best Quality)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Process Button */}
                  <Button
                    className="w-full"
                    onClick={handleFileSubmit}
                    disabled={!files.length || processing}
                  >
                    {processing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-4 w-4" />
                        Process File{files.length > 1 ? 's' : ''}
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Progress Bar */}
              {processing && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Processing...</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              )}

              {/* Error Display */}
              {error && (
                <div className="flex items-center gap-2 p-4 bg-destructive/10 text-destructive rounded-lg">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              {/* Results Display */}
              {result && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 p-4 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <Check className="h-5 w-5 flex-shrink-0" />
                    <p className="text-sm font-medium">Processing complete!</p>
                  </div>

                  {/* YouTube Thumbnail Results */}
                  {selectedTool?.id === 'youtube-thumbnail' && result.thumbnails && (
                    <div className="grid grid-cols-2 gap-4">
                      {result.thumbnails.map((thumb: any, index: number) => (
                        <div key={index} className="space-y-2">
                          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                            <img
                              src={thumb.url}
                              alt={thumb.quality}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">{thumb.quality}</p>
                              <p className="text-xs text-muted-foreground">
                                {thumb.width}x{thumb.height}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => downloadFile(thumb.url, `thumbnail-${thumb.quality}.jpg`)}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Video Metadata Results */}
                  {selectedTool?.id === 'video-metadata' && result.metadata && (
                    <div className="space-y-3">
                      <h4 className="font-semibold">Video Information</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(result.metadata).map(([key, value]) => (
                          <div key={key} className="p-3 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground capitalize">
                              {key.replace(/_/g, ' ')}
                            </p>
                            <p className="text-sm font-medium">{String(value)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* File Download Results */}
                  {result.downloadUrl && (
                    <div className="space-y-3">
                      <div className="p-4 bg-muted rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <FileText className="h-8 w-8 text-muted-foreground" />
                            <div>
                              <p className="font-medium">{result.filename || 'Download'}</p>
                              {result.size && (
                                <p className="text-sm text-muted-foreground">
                                  {formatFileSize(result.size)}
                                </p>
                              )}
                            </div>
                          </div>
                          <Button
                            onClick={() => downloadFile(result.downloadUrl, result.filename || 'download')}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Social Media Download Results */}
                  {(selectedTool?.id === 'instagram-reel' || selectedTool?.id === 'tiktok-downloader') && result.videoUrl && (
                    <div className="space-y-3">
                      {result.thumbnail && (
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                          <img
                            src={result.thumbnail}
                            alt="Video thumbnail"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      {result.title && (
                        <p className="font-medium">{result.title}</p>
                      )}
                      <div className="flex gap-2">
                        <Button
                          className="flex-1"
                          onClick={() => downloadFile(result.videoUrl, result.filename || 'video.mp4')}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Video
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Subtitle Results */}
                  {selectedTool?.id === 'subtitle-extractor' && result.subtitles && (
                    <div className="space-y-3">
                      <h4 className="font-semibold">Extracted Subtitles</h4>
                      {result.subtitles.map((sub: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="font-medium">{sub.language || `Track ${index + 1}`}</p>
                            <p className="text-sm text-muted-foreground">{sub.format}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => downloadFile(sub.url, sub.filename)}
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="border-t py-8 mt-16">
        <div className="container px-4 text-center">
          <p className="text-sm text-muted-foreground">
            MultiTool Hub - Free online tools for everyone
          </p>
        </div>
      </footer>

      <Toaster />
    </div>
  )
}
