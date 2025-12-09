# Impact Platform Prototype

A comprehensive web application for connecting sustainability advocates, NGOs, and companies to collaborate on environmental and social impact projects aligned with the UN Sustainable Development Goals (SDGs).

## 🌍 Features

### For Users (Activists & Volunteers)

- **Project Discovery** - Swipe-style matching interface to find projects aligned with your interests
- **Online Courses** - Educational content on sustainability topics with integrated YouTube videos
- **Articles & Events** - Access curated articles and discover events from organizations
- **My Matches** - Track and manage project matches
- **Collaborative Workspaces** - Join collaborative whiteboards and workspaces

### For NGOs & Companies

- **Organization Dashboard** - Manage your organization and members
- **Create Projects** - Launch new projects with detailed descriptions and images
- **Recruitment** - Find and recruit activists and volunteers
- **Funding Management** - Manage project funding and campaigns
- **Browse Articles & Events** - Stay informed about sustainability content

### Global Features

- **SDG Dashboard** - View all 17 UN Sustainable Development Goals with impact statistics
- **Environmental News** - Stay updated with global sustainability challenges
- **Impact Statistics** - Track global reach, active projects, and climate action metrics
- **User Authentication** - Secure login/signup with role-based access control
- **Document Verification** - Identity verification system for users

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite 7
- **Routing**: React Router v6
- **Styling**: CSS Modules with responsive design
- **UI Icons**: React Icons (Feather Icons)
- **State Management**: React Hooks (useState, useEffect, useContext)
- **Video Integration**: YouTube iframe embeds

## 📋 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Chatbot.tsx     # Sustainability chatbot component
│   ├── Layout.tsx      # Main layout wrapper
│   ├── ProtectedRoute.tsx  # Route protection & role-based access
│   └── SolutionBoard.tsx   # Solution board component
├── context/            # React context for state management
│   └── AuthContext.tsx # Authentication context
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard with SDGs & news
│   ├── Articles.tsx    # Articles listing page
│   ├── Events.tsx      # Events discovery page
│   ├── Courses.tsx     # Online courses with videos
│   ├── ProjectMatching.tsx  # Project discovery (swipe interface)
│   ├── CreateProject.tsx    # Project creation form
│   ├── OrgDashboard.tsx     # Organization management
│   ├── CollaborativeWorkspace.tsx
│   ├── Login.tsx       # Authentication
│   ├── Signup.tsx      # Registration
│   └── DocumentVerification.tsx
├── styles/             # CSS modules for styling
├── config/             # Configuration files
│   └── content.config.ts # Course and content data
├── types/              # TypeScript type definitions
└── App.tsx            # Main app component with routing
```

## 🎯 Key Pages

| Page                    | Route             | Access                  | Description                              |
| ----------------------- | ----------------- | ----------------------- | ---------------------------------------- |
| Dashboard               | `/dashboard`      | All authenticated users | Main hub with SDGs, news, and navigation |
| Courses                 | `/courses`        | Users                   | Educational content with video lessons   |
| Projects                | `/projects`       | Users                   | Swipe-style project discovery interface  |
| Articles                | `/articles`       | All users               | Curated sustainability articles          |
| Events                  | `/events`         | All users               | NGO and company events                   |
| Create Project          | `/create-project` | NGOs, Companies         | Form to launch new projects              |
| Organization Dashboard  | `/org-dashboard`  | NGOs, Companies         | Org management and analytics             |
| Collaborative Workspace | `/workspaces/:id` | Authenticated           | Team collaboration tools                 |

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/impact-platform-prototype.git
cd impact-platform-prototype
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## 📁 Asset Structure

### Project Images

Local project images are stored in:

```
public/images/projects/
```

Includes images for:

- UNEP Zero Waste Initiative photos
- Smart garbage disposal systems
- Composting and resource management
- Community waste projects
- Resource parks and sustainable facilities

## 🎨 Design System

### Color Scheme

- **Primary Gradient**: `#17a2a2` → `#1f9a96` (Teal)
- **Accent Red**: `#ff4757` → `#ff6b7a` (For highlights/interactions)
- **Success Green**: `#52c41a`
- **Text Dark**: `#333333`
- **Text Light**: `#666666`

### Components

- **Cards**: White background with box-shadow, hover lift effect
- **Buttons**: Gradient backgrounds with smooth transitions
- **Forms**: Dark input backgrounds (#2c3e50) with white text
- **Grid Layouts**: Responsive auto-fit columns
- **Icons**: Feather icon set with 24-28px sizes

## 📊 Data Structure

### Project Type

```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  createdBy: string;
  createdByRole: "ngo" | "company";
  maxParticipants: number;
  currentParticipants: number;
  tags: string[];
  status: "open" | "closed";
  createdAt: string;
  images: string[];
}
```

### Course Type

```typescript
interface Course {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  duration: string;
  level: "beginner" | "intermediate" | "advanced";
}

interface Lesson {
  id: string;
  title: string;
  content: string;
  videoId?: string;
}
```

## 🔐 Authentication

The app uses a context-based authentication system with role-based access control:

- **User Roles**: `user`, `ngo`, `company`
- **Protected Routes**: Components wrapped with `<ProtectedRoute>`
- **Role Routes**: Role-specific access with `<RoleRoute>`
- **Document Verification**: Identity verification before full access

## 🌱 UN Sustainable Development Goals

The platform promotes all 17 SDGs:

1. No Poverty
2. Zero Hunger
3. Good Health and Well-being
4. Quality Education
5. Gender Equality
6. Clean Water and Sanitation
7. Affordable and Clean Energy
8. Decent Work and Economic Growth
9. Industry, Innovation and Infrastructure
10. Reduced Inequality
11. Sustainable Cities and Communities
12. Responsible Consumption and Production
13. Climate Action
14. Life Below Water
15. Life on Land
16. Peace, Justice and Strong Institutions
17. Partnerships for the Goals

## 📱 Responsive Design

The app is fully responsive with breakpoints at:

- **Desktop**: 1200px+ (4-column grids)
- **Tablet**: 768px-1199px (2-3 column grids)
- **Mobile**: 480px-767px (1-2 column grids)
- **Small Mobile**: <480px (single column)

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm tsc -b
```

## 📦 Dependencies

- `react` - UI library
- `react-router-dom` - Client-side routing
- `react-icons` - Icon library (Feather icons)
- `typescript` - Type safety
- `vite` - Build tool
- `css-modules` - Scoped styling

## 🤝 Contributing

This is a prototype project for impact-driven sustainability initiatives. Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is open source and available under the MIT License.

## 🔗 Resources

- [UN Sustainable Development Goals](https://sdgs.un.org/)
- [UN Environment Programme](https://www.unep.org/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

## 📧 Contact

For questions or feedback about this project, please reach out to the development team.

---

**Last Updated**: December 9, 2025
**Version**: 1.0.0
