export type UserRole = 'seeker' | 'recruiter' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  bio?: string;
  skills?: string[];
  experience?: string;
  resumeUrl?: string; // PDF link
  companyName?: string; // For recruiters
  companyLogo?: string;
  createdAt: number;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo?: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  salary: string;
  description: string;
  requirements: string[];
  postedAt: number;
  tags: string[];
}

export interface Application {
  id: string;
  jobId: string;
  seekerId: string;
  resumeUrl: string;
  status: 'applied' | 'shortlisted' | 'rejected';
  appliedAt: number;
}
