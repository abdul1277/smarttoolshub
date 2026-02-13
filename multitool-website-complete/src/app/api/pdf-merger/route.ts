import { NextRequest, NextResponse } from 'next/server'
import { PDFDocument } from 'pdf-lib'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files: File[] = []

    // Collect all files from form data
    for (const [key, value] of formData.entries()) {
      if (key.startsWith('file') && value instanceof File) {
        files.push(value)
      }
    }

    if (files.length < 2) {
      return NextResponse.json({ error: 'At least 2 PDF files are required for merging' }, { status: 400 })
    }

    // Validate all files are PDFs
    for (const file of files) {
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        return NextResponse.json({ error: 'All files must be PDF format' }, { status: 400 })
      }
    }

    // Create a new PDF document
    const mergedPdf = await PDFDocument.create()

    // Process each PDF file
    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer()
      const pdfDoc = await PDFDocument.load(arrayBuffer)
      const pages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices())
      pages.forEach((page) => mergedPdf.addPage(page))
    }

    // Save the merged PDF
    const mergedPdfBytes = await mergedPdf.save()
    const mergedPdfBase64 = Buffer.from(mergedPdfBytes).toString('base64')
    const dataUrl = `data:application/pdf;base64,${mergedPdfBase64}`

    // Generate filename from first and last file names
    const firstFileName = files[0].name.replace('.pdf', '')
    const lastFileName = files[files.length - 1].name.replace('.pdf', '')
    const filename = `merged_${firstFileName}_to_${lastFileName}.pdf`

    return NextResponse.json({
      success: true,
      downloadUrl: dataUrl,
      filename,
      size: mergedPdfBytes.length,
      filesMerged: files.length,
      originalFiles: files.map(f => f.name),
    })

  } catch (error) {
    console.error('PDF merger error:', error)
    return NextResponse.json(
      { error: 'Failed to merge PDF files' },
      { status: 500 }
    )
  }
}
