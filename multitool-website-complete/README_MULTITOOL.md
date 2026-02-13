# MultiTool Website - Complete Project

## 9 Powerful Online Tools

1. YouTube Thumbnail Downloader
2. Video to MP3 Converter
3. Video Metadata Viewer
4. Subtitle Extractor
5. Video Compressor
6. Image to WebP Converter
7. PDF Merger
8. Instagram Reel Downloader
9. TikTok Downloader

---

## How to Run Locally

### Requirements:
- Node.js 18+ installed
- Bun or npm

### Steps:

```bash
# 1. Extract ZIP file

# 2. Go to project folder
cd multitool-website

# 3. Install dependencies
bun install
# OR
npm install

# 4. Run development server
bun run dev
# OR
npm run dev

# 5. Open browser
http://localhost:3000
```

---

## Deploy to Google Cloud (FREE)

### Step 1: Create Dockerfile

Create a file named `Dockerfile` (no extension) in root folder:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

### Step 2: Update next.config.ts

Add `output: 'standalone'`:

```typescript
const nextConfig = {
  output: 'standalone',
}
export default nextConfig
```

### Step 3: Deploy Commands

```bash
# Login to Google Cloud
gcloud auth login

# Set project ID
gcloud config set project YOUR_PROJECT_ID

# Build and push Docker image
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/multitool

# Deploy to Cloud Run
gcloud run deploy multitool \
  --image gcr.io/YOUR_PROJECT_ID/multitool \
  --platform managed \
  --allow-unauthenticated \
  --port 3000
```

### Option 2: Vercel (Easiest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
```

### Option 3: Docker

```bash
# Build image
docker build -t multitool-website .

# Run container
docker run -p 3000:3000 multitool-website
```

---

## Earning Methods

### 1. Google AdSense
- Apply at: google.com/adsense
- Requirements: 20+ pages, Privacy Policy, About Us
- Earning: $1-15 per 1000 views (depends on traffic country)

### 2. Affiliate Marketing
- Video editing software affiliates
- Hosting affiliates (AWS, DigitalOcean)
- VPN service affiliates

### 3. Premium Features
- Batch processing
- No ads experience
- Higher file limits
- API access
- Price: $5-10/month

---

## File Structure

```
src/
├── app/
│   ├── page.tsx          # Main UI
│   ├── layout.tsx        # Layout
│   ├── globals.css       # Styles
│   └── api/
│       ├── youtube-thumbnail/
│       ├── video-to-mp3/
│       ├── video-metadata/
│       ├── subtitle-extractor/
│       ├── video-compressor/
│       ├── image-to-webp/
│       ├── pdf-merger/
│       ├── instagram-reel/
│       └── tiktok-downloader/
├── components/ui/        # shadcn/ui components
├── hooks/                # React hooks
└── lib/                  # Utilities
```

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
bun install
bun run dev

# OR with npm
npm install
npm run dev
```

Open: http://localhost:3000

---

## Deploy to Google Cloud Run

### 1. Create Dockerfile

Create a file named `Dockerfile` in root folder:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

### 2. Update next.config.ts

Add `output: 'standalone'`:

```typescript
const nextConfig = {
  output: 'standalone',
}
export default nextConfig
```

### 3. Deploy Commands

```bash
# Install Google Cloud CLI first

# Login
gcloud auth login

# Set project
gcloud config set project YOUR_PROJECT_ID

# Build and push
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/multitool

# Deploy
gcloud run deploy --image gcr.io/YOUR_PROJECT_ID/multitool --platform managed
```

---

## Deploy to Vercel (Easiest)

1. Go to vercel.com
2. Sign up with GitHub
3. Import your project
4. Click Deploy
5. Done! (Free hosting)

---

## Deploy to Netlify

1. Go to netlify.com
2. Drag and drop your project folder
3. Done! (Free hosting)

---

## Tech Stack

- Next.js 15 (React Framework)
- TypeScript
- Tailwind CSS
- shadcn/ui Components
- Sharp (Image Processing)
- pdf-lib (PDF Operations)

---

## Folder Structure

```
src/
├── app/
│   ├── page.tsx          # Main page with all tools
│   ├── layout.tsx        # Layout wrapper
│   ├── globals.css       # Global styles
│   └── api/              # Backend API routes
│       ├── youtube-thumbnail/
│       ├── video-to-mp3/
│       ├── video-metadata/
│       ├── subtitle-extractor/
│       ├── video-compressor/
│       ├── image-to-webp/
│       ├── pdf-merger/
│       ├── instagram-reel/
│       └── tiktok-downloader/
├── components/ui/        # UI components
├── hooks/                # Custom hooks
└── lib/                  # Utilities
```

---

## Need Help?

Check the deployment guide PDF included in download folder.

---
