# Content Management Guide - Impact Platform

## 📁 Directory Structure for Media

```
public/
├── logos/
│   ├── app-logo.png          # Your main app logo (recommended: 200x50px)
│   ├── favicon.ico           # Browser tab icon
│   ├── ocean-conservation.png # NGO logos
│   ├── techforchange.png
│   ├── gardens-initiative.png
│   └── mental-health.png
├── images/
│   ├── courses/
│   │   ├── sustainable-development.jpg
│   │   ├── environmental-justice.jpg
│   │   └── community-organizing.jpg
│   ├── projects/
│   │   ├── ocean-cleanup.jpg
│   │   ├── tech-education.jpg
│   │   ├── community-garden.jpg
│   │   └── mental-health.jpg
│   └── ngos/
│       ├── ocean-conservation-cover.jpg
│       ├── techforchange-cover.jpg
│       ├── gardens-cover.jpg
│       └── mental-health-cover.jpg
└── content/
    ├── videos/     # Store video files or links here
    └── pdfs/       # Store PDF course materials here
```

## 🎥 Adding Video Content

### YouTube Integration (Easiest)

1. Open `src/config/content.config.ts`
2. Find the course you want to update (e.g., course '1')
3. Add the video ID in the lesson:

```typescript
{
  id: '1-1',
  title: 'What are the SDGs?',
  content: 'Introduction to Sustainable Development Goals',
  videoPlatform: 'youtube',
  videoId: 'dQw4w9WgXcQ',  // YouTube video ID from URL
  duration: 15,
  order: 1,
}
```

Get YouTube video ID from URL: `https://youtube.com/watch?v=dQw4w9WgXcQ` → `dQw4w9WgXcQ`

### Vimeo Integration

```typescript
{
  videoPlatform: 'vimeo',
  videoId: '123456789',  // Vimeo video ID
}
```

### Custom Video Server

```typescript
{
  videoPlatform: 'custom',
  videoUrl: 'https://your-server.com/videos/lesson1.mp4',
}
```

## 📄 Adding PDF Course Materials

1. Place PDF files in `public/content/pdfs/`
2. Update course config:

```typescript
{
  id: '1-1',
  title: 'What are the SDGs?',
  pdfUrl: 'sdgs-guide.pdf',  // File name in public/content/pdfs/
}
```

## 🏢 Adding Real NGO/Company Information

### Update in `src/config/content.config.ts`:

```typescript
featured: [
  {
    id: "ngo-ocean-conservation",
    name: "Ocean Conservation Alliance",
    type: "ngo",
    logo: "/logos/ocean-conservation.png",
    description: "Dedicated to protecting marine ecosystems",
    website: "https://actual-ngo-website.com",
    coverImage: "/images/ngos/ocean-conservation-cover.jpg",
  },
  // Add more organizations...
];
```

## 🎨 Adding Logo and Images

### App Logo

1. Create or export your logo (PNG recommended, transparent background)
2. Save as `public/logos/app-logo.png`
3. Update in `src/config/content.config.ts`:
   ```typescript
   branding: {
     appName: 'Impact Platform',
     logo: '/logos/app-logo.png',
   }
   ```

### Course Thumbnails

1. Create course preview images (recommended: 400x250px)
2. Save in `public/images/courses/`
3. Reference in course config:
   ```typescript
   courseContent: {
     '1': {
       thumbnail: '/images/courses/sustainable-development.jpg',
     }
   }
   ```

### Project Images

1. Save project images in `public/images/projects/`
2. Update project template:
   ```typescript
   templates: [
     {
       id: "1",
       title: "Ocean Cleanup Initiative",
       image: "/images/projects/ocean-cleanup.jpg",
     },
   ];
   ```

## 🌐 Using CDN (Cloud Delivery)

### Option 1: Cloudinary (Image Hosting)

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get your credentials
3. Create `.env.local` file:
   ```
   REACT_APP_USE_CLOUDINARY=true
   REACT_APP_CLOUDINARY_CLOUD=your-cloud-name
   REACT_APP_CLOUDINARY_PRESET=your-upload-preset
   ```

### Option 2: Custom CDN

1. Set your CDN URL in `.env.local`:

   ```
   REACT_APP_CDN_URL=https://cdn.example.com
   ```

2. Update config:
   ```typescript
   media: {
     cdnUrl: process.env.REACT_APP_CDN_URL,
   }
   ```

### Option 3: External URLs

Use full URLs directly in config:

```typescript
courseContent: {
  '1': {
    thumbnail: 'https://example.com/course-image.jpg',
    lessons: [
      {
        videoUrl: 'https://youtube.com/embed/xyz123',
        pdfUrl: 'https://example.com/materials/lesson1.pdf',
      }
    ]
  }
}
```

## 🔗 Connecting to Real NGO APIs

### Using Backend API

1. Create `.env.local`:

   ```
   REACT_APP_API_BASE_URL=https://your-api-server.com/api
   REACT_APP_NGO_API=https://your-api-server.com/api/organizations
   REACT_APP_PROJECTS_API=https://your-api-server.com/api/projects
   ```

2. Fetch real data in components:

   ```typescript
   import { getApiUrl } from "../utils/mediaUtils";

   const fetchNGOs = async () => {
     const response = await fetch(getApiUrl("organizations"));
     const data = await response.json();
     // Use data...
   };
   ```

3. Update organizations in config or fetch dynamically:

   ```typescript
   // In OrgDashboard component
   const [orgs, setOrgs] = useState([]);

   useEffect(() => {
     fetch(appConfig.organizations.ngoBaseUrl)
       .then((res) => res.json())
       .then((data) => setOrgs(data));
   }, []);
   ```

## 🎓 Complete Course Example

Update `src/config/content.config.ts`:

```typescript
courseContent: {
  '1': {
    title: 'Sustainable Development Fundamentals',
    description: 'Learn the basics of sustainable development and SDGs',
    thumbnail: '/images/courses/sustainable-development.jpg',
    lessons: [
      {
        id: '1-1',
        title: 'What are the SDGs?',
        content: 'Introduction to 17 Sustainable Development Goals',
        videoId: 'YOUR_YOUTUBE_ID_1',  // Get from YouTube URL
        videoPlatform: 'youtube',
        pdfUrl: 'sdgs-introduction.pdf',  // File in public/content/pdfs/
        duration: 15,
        order: 1,
      },
      {
        id: '1-2',
        title: 'Climate Action',
        content: 'Understanding climate change and mitigation strategies',
        videoId: 'YOUR_YOUTUBE_ID_2',
        videoPlatform: 'youtube',
        pdfUrl: 'climate-action-guide.pdf',
        duration: 20,
        order: 2,
      },
      // Add more lessons...
    ],
  },
  // Add more courses...
}
```

## 📊 File Size Limits

Default limits (configurable in `src/config/content.config.ts`):

- Images: 5 MB
- Videos: 500 MB
- PDFs: 50 MB
- Logos: 2 MB

## 🚀 Best Practices

1. **Image Optimization**

   - Use optimized JPG/PNG files
   - Keep thumbnails under 300KB
   - Use WebP format for better compression

2. **Video Hosting**

   - Prefer YouTube/Vimeo for easy integration
   - Use HLS or DASH for custom videos
   - Always provide fallback content

3. **PDF Management**

   - Keep PDFs under 10MB
   - Use compression tools
   - Test download links

4. **Organization Data**

   - Validate URLs before adding
   - Keep logos consistent (aspect ratio)
   - Update information regularly

5. **Performance**
   - Lazy load images
   - Use CDN for distribution
   - Cache static content

## ✅ Checklist for Adding Real NGO

- [ ] Get organization logo (preferably PNG with transparency)
- [ ] Prepare cover image (1200x600px recommended)
- [ ] Get website URL and verify it works
- [ ] Write organization description (50-100 words)
- [ ] Create 2-3 project examples
- [ ] Add project images
- [ ] Create course materials (videos/PDFs)
- [ ] Update `src/config/content.config.ts`
- [ ] Test all links and images
- [ ] Verify responsive design on mobile

## 🔧 Troubleshooting

**Images not loading?**

- Check file path: `/images/courses/filename.jpg`
- Verify file exists in public folder
- Check file extension (case-sensitive)

**Videos not playing?**

- For YouTube: verify video ID is correct
- For custom: check URL is accessible
- Test in incognito mode

**PDFs not downloading?**

- Verify file is in `public/content/pdfs/`
- Check file size limit
- Test URL directly in browser

**Styles not applying?**

- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server: `npm run dev`
- Check CSS class names match

---

For more help, refer to the inline comments in `src/config/content.config.ts` and `src/utils/mediaUtils.ts`.
