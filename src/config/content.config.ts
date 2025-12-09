// Content configuration for courses, media, and real NGO integration
// Update this file with your actual content URLs, NGO details, and media links

export const appConfig = {
  // App branding
  branding: {
    appName: 'Green Vibe Tunisia',
    logo: '/logos/app-logo.png', // Add your logo here
    favicon: '/logos/favicon.ico',
    tagline: 'Connect. Learn. Impact.',
  },

  // Collaboration & Whiteboarding
  collaboration: {
    solutionBoardId: 'green-vibe-tunisia-main', // Main solution whiteboard for the platform
    enableTeamBoards: true,
    wboServerUrl: 'https://wbo.ophir.dev', // Can use self-hosted WBO server
    shareableLinks: true, // Allow users to share board links
    autoSaveInterval: 30000, // Auto-save drawings every 30 seconds
  },

  // Course content configuration
  courses: {
    // Add video and PDF URLs from your content providers
    videoPlatform: 'youtube', // 'youtube', 'vimeo', 'custom'
    videoBaseUrl: import.meta.env.VITE_VIDEO_BASE_URL || '/content/videos',
    pdfBaseUrl: import.meta.env.VITE_PDF_BASE_URL || '/content/pdfs',
    
    // Individual course content mapping
    courseContent: {
      '1': {
        title: 'Sustainable Development Fundamentals',
        description: 'Learn the basics of sustainable development and SDGs',
        thumbnail: '/images/courses/sustainable-development.jpg',
        lessons: [
          {
            id: '1-1',
            title: 'What are the SDGs?',
            content: 'Introduction to Sustainable Development Goals',
            videoUrl: 'https://www.youtube.com/watch?v=hsomzuNWD8E&t=5s',
            videoPlatform: 'youtube',
            videoId: 'hsomzuNWD8E',
            pdfUrl: '',
            duration: 15,
            order: 1,
          },
          {
            id: '1-2',
            title: 'Climate Action',
            content: 'Understanding climate change and mitigation',
            videoUrl: 'https://www.youtube.com/watch?v=C4LtKGz4kDw',
            videoPlatform: 'youtube',
            videoId: 'C4LtKGz4kDw',
            pdfUrl: '',
            duration: 20,
            order: 2,
          },
          {
            id: '1-3',
            title: 'Taking Action',
            content: 'How you can contribute to sustainable development',
            videoUrl: '',
            videoPlatform: 'youtube',
            videoId: '',
            pdfUrl: '',
            duration: 18,
            order: 3,
          },
        ],
      },
      '2': {
        title: 'Environmental Justice',
        description: 'Understand environmental justice principles and practices',
        thumbnail: '/images/courses/environmental-justice.jpg',
        lessons: [
          {
            id: '2-1',
            title: 'Justice Principles',
            content: 'Core concepts of environmental justice',
            videoUrl: 'https://www.youtube.com/watch?v=y8cAhsr5j6U',
            videoPlatform: 'youtube',
            videoId: 'y8cAhsr5j6U',
            pdfUrl: '',
            duration: 22,
            order: 1,
          },
          {
            id: '2-2',
            title: 'Community Advocacy',
            content: 'Advocating for environmental rights',
            videoUrl: '',
            videoPlatform: 'youtube',
            videoId: '',
            pdfUrl: '',
            duration: 25,
            order: 2,
          },
        ],
      },
      '3': {
        title: 'Community Organizing',
        description: 'Master community organizing techniques',
        thumbnail: '/images/courses/community-organizing.jpg',
        lessons: [
          {
            id: '3-1',
            title: 'Building Relationships',
            content: 'How to build strong community relationships',
            videoUrl: 'https://www.youtube.com/watch?v=cBmMZFMPf18',
            videoPlatform: 'youtube',
            videoId: 'cBmMZFMPf18',
            pdfUrl: '',
            duration: 20,
            order: 1,
          },
          {
            id: '3-2',
            title: 'Leadership Development',
            content: 'Developing leadership skills in communities',
            videoUrl: '',
            videoPlatform: 'youtube',
            videoId: '',
            pdfUrl: '',
            duration: 30,
            order: 2,
          },
          {
            id: '3-3',
            title: 'Campaign Strategy',
            content: 'Planning and executing community campaigns',
            videoUrl: '',
            videoPlatform: 'youtube',
            videoId: '',
            pdfUrl: '',
            duration: 28,
            order: 3,
          },
        ],
      },
    },
  },

  // Real NGO and Company integration
  organizations: {
    ngoBaseUrl: import.meta.env.VITE_NGO_API || '/api/organizations',
    
    // Featured NGOs and Companies
    featured: [
      {
        id: 'ngo-1',
        name: 'Ocean Conservation Alliance',
        type: 'ngo',
        logo: '/logos/ocean-conservation.png',
        description: 'Dedicated to protecting marine ecosystems',
        website: 'https://example-ngo.com',
        coverImage: '/images/ngos/ocean-conservation-cover.jpg',
      },
      {
        id: 'company-1',
        name: 'TechForChange Inc',
        type: 'company',
        logo: '/logos/techforchange.png',
        description: 'Technology solutions for social impact',
        website: 'https://example-company.com',
        coverImage: '/images/ngos/techforchange-cover.jpg',
      },
      {
        id: 'ngo-2',
        name: 'Community Gardens Initiative',
        type: 'ngo',
        logo: '/logos/gardens-initiative.png',
        description: 'Growing food and community together',
        website: 'https://example-ngo2.com',
        coverImage: '/images/ngos/gardens-cover.jpg',
      },
      {
        id: 'ngo-3',
        name: 'Mental Health Network',
        type: 'ngo',
        logo: '/logos/mental-health.png',
        description: 'Mental health awareness and support',
        website: 'https://example-ngo3.com',
        coverImage: '/images/ngos/mental-health-cover.jpg',
      },
    ],
  },

  // Project templates from NGOs
  projectTemplates: {
    baseUrl: import.meta.env.VITE_PROJECTS_API || '/api/projects',
    
    templates: [
      {
        id: '1',
        title: 'Ocean Cleanup Initiative',
        ngoId: 'ngo-1',
        description: 'Join us in cleaning coastal areas and protecting marine life',
        category: 'environment',
        image: '/images/projects/ocean-cleanup.jpg',
        videoUrl: '', // Add promotional video
        documentUrl: '', // Add project PDF
      },
      {
        id: '2',
        title: 'Tech for Education',
        ngoId: 'company-1',
        description: 'Bring digital literacy to underserved communities',
        category: 'education',
        image: '/images/projects/tech-education.jpg',
        videoUrl: '',
        documentUrl: '',
      },
      {
        id: '3',
        title: 'Community Garden Project',
        ngoId: 'ngo-2',
        description: 'Transform urban spaces into productive gardens',
        category: 'community',
        image: '/images/projects/community-garden.jpg',
        videoUrl: '',
        documentUrl: '',
      },
      {
        id: '4',
        title: 'Mental Health Awareness',
        ngoId: 'ngo-3',
        description: 'Support mental health through workshops and awareness',
        category: 'health',
        image: '/images/projects/mental-health.jpg',
        videoUrl: '',
        documentUrl: '',
      },
    ],
  },

  // Media settings
  media: {
    // Accepted image formats
    imageFormats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    videoFormats: ['mp4', 'webm', 'mov'],
    documentFormats: ['pdf', 'doc', 'docx'],
    
    // Max file sizes (in MB)
    maxSizes: {
      image: 5,
      video: 500,
      document: 50,
      logo: 2,
    },

    // CDN configuration (optional)
    cdnUrl: import.meta.env.VITE_CDN_URL || '',
    useCloudinary: import.meta.env.VITE_USE_CLOUDINARY === 'true',
    cloudinaryConfig: {
      cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD || '',
      uploadPreset: import.meta.env.VITE_CLOUDINARY_PRESET || '',
    },
  },

  // API endpoints for real data
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
    endpoints: {
      auth: '/auth',
      courses: '/courses',
      projects: '/projects',
      organizations: '/organizations',
      matches: '/matches',
      documents: '/documents',
      media: '/media',
      users: '/users',
    },
  },

  // Feature flags
  features: {
    enableRealTimeCollaboration: import.meta.env.VITE_ENABLE_REALTIME === 'true',
    enableVideoConferencing: import.meta.env.VITE_ENABLE_VIDEO === 'true',
    enablePayments: import.meta.env.VITE_ENABLE_PAYMENTS === 'true',
    enableNotifications: import.meta.env.VITE_ENABLE_NOTIFICATIONS === 'true',
  },
};

export default appConfig;
