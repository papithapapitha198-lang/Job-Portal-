export interface Job {
  id: string;
  title: string;
  company: string;
  logoColor: string; // Tailind bg class
  logoLetter: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Part-time';
  category: 'Software Engineering' | 'Product Management' | 'Data Science' | 'Consulting' | 'Deals & Finance' | 'UI/UX Design';
  salary: string; // CTC (e.g. "18-24 LPA")
  experience: string; // e.g., "Fresher", "0-1 Years", "1-2 Years"
  description: string;
  skills: string[];
  requirements: string[];
  deadline: string; // e.g. UTC ISO / date
  timeLeft?: string; // countdown
  isHighDemand?: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  studentName: string;
  studentEmail: string;
  studentCourse: string; // e.g., "B.Tech CSE"
  studentYear: string;   // e.g., "4th Year"
  appliedDate: string;
  resumeName: string;
  status: 'Applied' | 'Shortlisted' | 'Interview Scheduled' | 'Offer Extended' | 'Rejected';
  notes?: string;
}

export interface JobFilters {
  search: string;
  category: string;
  location: string;
  type: string;
  experience: string;
  skill: string;
}

export interface PlacementStats {
  totalJobs: number;
  activeApplications: number;
  averageCTC: string; // e.g., "18.5 LPA"
  highestCTC: string; // e.g., "45 LPA"
  placedPercentage: number; // e.g. 78%
}
