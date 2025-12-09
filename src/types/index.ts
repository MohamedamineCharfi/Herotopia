export type UserRole = 'user' | 'ngo' | 'company';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  documentVerified: boolean;
  interests?: string[];
  completedCourses?: string[];
  matchedProjects?: string[];
  createdAt: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  isCritical: boolean;
  duration: number;
  lessons: Lesson[];
  createdBy: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  videoUrl?: string;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  createdBy: string;
  createdByRole: UserRole;
  maxParticipants: number;
  currentParticipants: number;
  tags: string[];
  status: 'open' | 'in-progress' | 'completed';
  fundingGoal?: number;
  fundingCurrent?: number;
  images?: string[];
  createdAt: string;
}

export interface Match {
  id: string;
  projectId: string;
  userId: string;
  status: 'pending' | 'accepted' | 'rejected';
  matchedAt: string;
}

export interface CollaborativeSession {
  id: string;
  projectId: string;
  participants: string[];
  whiteboardData: string;
  startedAt: string;
  updatedAt: string;
}

export interface DocumentVerification {
  userId: string;
  documentType: 'national-id' | 'passport' | 'business-license';
  documentUrl: string;
  status: 'pending' | 'verified' | 'rejected';
  uploadedAt: string;
}

export interface NGOCompanyProfile {
  id: string;
  userId: string;
  organizationName: string;
  organizationType: 'ngo' | 'company';
  description: string;
  website?: string;
  activeMembers: number;
  projects: string[];
  actions: string[];
  createdAt: string;
}
