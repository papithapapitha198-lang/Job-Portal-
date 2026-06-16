import { Job, Application, PlacementStats } from './types';

export const initialJobs: Job[] = [
  {
    id: "atlassian-101",
    title: "Senior Product Analyst",
    company: "Atlassian",
    logoLetter: "A",
    logoColor: "bg-blue-600",
    location: "Bangalore, India (Remote)",
    type: "Full-time",
    category: "Product Management",
    salary: "22-28 LPA",
    experience: "1-2 Years",
    description: "Drive product strategy using deep data insights. Work with cross-functional teams to build the future of collaboration tools like Jira and Confluence. You will conduct product analysis, run A/B testing frameworks, design complex data models, and write highly optimized database scripts.",
    skills: ["SQL", "Python", "Product Strategy", "Amplitude", "Tableau"],
    requirements: [
      "Minimum 8.0 CGPA baseline requirement.",
      "Proficient in writing complex SQL joins and analytics queries.",
      "Prior exposure to data visualization tools and metrics definitions.",
      "Strong storytelling ability with quantitative evidence."
    ],
    deadline: "2026-06-25T18:30:00Z",
    timeLeft: "10 days left",
    isHighDemand: true
  },
  {
    id: "google-step-intern",
    title: "STEP Intern 2026",
    company: "Google",
    logoLetter: "G",
    logoColor: "bg-red-500",
    location: "Bangalore, India",
    type: "Internship",
    category: "Software Engineering",
    salary: "12-18 LPA equivalent",
    experience: "Fresher",
    description: "The Student Training in Engineering Program (STEP) is a focused developmental internship opportunity designed for CS undergrads. Work on fully interactive features alongside senior Google engineers to deliver massive scale cloud benefits.",
    skills: ["C++", "Java", "Data Structures", "Algorithms"],
    requirements: [
      "Must be currently enrolled in a Bachelor's degree in Computer Science or related fields.",
      "Solid knowledge of software architecture and core data structures.",
      "Prior participation in coding challenges is a strong advantage."
    ],
    deadline: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // Closes in 4 hours
    timeLeft: "04:00:00",
    isHighDemand: true
  },
  {
    id: "microsoft-sde-1",
    title: "Software Development Engineer (SDE-I)",
    company: "Microsoft",
    logoLetter: "M",
    logoColor: "bg-teal-600",
    location: "Hyderabad, India",
    type: "Full-time",
    category: "Software Engineering",
    salary: "28-34 LPA",
    experience: "Fresher",
    description: "Build robust, secure, and highly scalable cloud computing microservices within the Azure division. Collaborate on building modern development SDKs, optimizing distributed container grids, and enhancing AI-grounded database endpoints.",
    skills: ["C#", "TypeScript", "Azure", "System Design"],
    requirements: [
      "Graduating in current academic year or recent grad.",
      "First-class enrollment with minimum 8.5 CGPA.",
      "Clear conceptual grasp of object-oriented designs and network protocols."
    ],
    deadline: new Date(Date.now() + 28 * 60 * 60 * 1000).toISOString(), // Closes tomorrow
    timeLeft: "Closes Tomorrow",
    isHighDemand: true
  },
  {
    id: "razorpay-fe",
    title: "Frontend Engineer (Payments UI)",
    company: "Razorpay",
    logoLetter: "R",
    logoColor: "bg-indigo-600",
    location: "Bengaluru, India",
    type: "Full-time",
    category: "Software Engineering",
    salary: "18-24 LPA",
    experience: "0-1 Years",
    description: "Design and implement lightning-fast payment checkout checkout scripts and user interfaces. Collaborate with designers to construct clean interfaces that process hundreds of millions of daily transactions safely.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    requirements: [
      "Strong proficiency in JavaScript and React hooks.",
      "Understanding of browser performance auditing and caching patterns.",
      "A eye for micro-animations and pixel-perfect design executions."
    ],
    deadline: "2026-06-20T18:30:00Z",
    timeLeft: "5 days left",
    isHighDemand: false
  },
  {
    id: "mckinsey-consultant",
    title: "Associate Consultant",
    company: "McKinsey & Company",
    logoLetter: "K",
    logoColor: "bg-amber-600",
    location: "Mumbai, India",
    type: "Full-time",
    category: "Consulting",
    salary: "25 LPA",
    experience: "Fresher",
    description: "Join client service teams in solving high-stakes strategy and product challenges for market entities worldwide. Conduct market feasibility research, compute growth models, and draft strategic recommendations.",
    skills: ["Problem Solving", "Financial Modeling", "Excel", "Slide Deck Design"],
    requirements: [
      "Open to all engineering and economics streams with high academic standing.",
      "Superior quantitative ability and analytical logical reasoning.",
      "Exceptional communication skills under pressure."
    ],
    deadline: "2026-06-28T00:00:00Z",
    timeLeft: "13 days left",
    isHighDemand: true
  },
  {
    id: "zomato-ds",
    title: "Data Scientist (Logistics Analytics)",
    company: "Zomato",
    logoLetter: "Z",
    logoColor: "bg-red-600",
    location: "Gurgaon, India",
    type: "Full-time",
    category: "Data Science",
    salary: "15-20 LPA",
    experience: "1-2 Years",
    description: "Develop ML allocation and dispatch models to optimize shipping delivery latency. Analyze geographical data points, customer demand spikes, and pricing trends in live real-time contexts.",
    skills: ["Python", "Pandas", "Scikit-Learn", "Machine Learning"],
    requirements: [
      "B.Tech / Dual Degree with strong mathematics base.",
      "Proficient in constructing predictive algorithms and statistics analyses.",
      "Prior research papers in analytics or equivalent project repo is useful."
    ],
    deadline: "2026-06-22T18:30:00Z",
    timeLeft: "7 days left",
    isHighDemand: false
  },
  {
    id: "cred-design",
    title: "UX Design Trainee",
    company: "Cred",
    logoLetter: "C",
    logoColor: "bg-slate-900",
    location: "Bangalore, India",
    type: "Internship",
    category: "UI/UX Design",
    salary: "12-16 LPA",
    experience: "Fresher",
    description: "Design member journey pathways supporting payment logs and member premium rewards. Learn the processes of research, typography grid pairs, user behavioral loops, and high-fidelity mockups.",
    skills: ["Figma", "Interaction Design", "Prototyping", "User Research"],
    requirements: [
      "Portfolio demonstrating a deep understanding of layout, visual hierarchy, and color theory.",
      "Willingness to take rapid critical design reviews and iterate continuously.",
      "Familiarity with component libraries and responsive layout frameworks."
    ],
    deadline: "2026-06-18T18:30:00Z",
    timeLeft: "3 days left",
    isHighDemand: false
  },
  {
    id: "stripe-ops",
    title: "Deals & Finance Analyst",
    company: "Stripe",
    logoLetter: "S",
    logoColor: "bg-violet-600",
    location: "Bangalore, India (Hybrid)",
    type: "Full-time",
    category: "Deals & Finance",
    salary: "20-26 LPA",
    experience: "1-2 Years",
    description: "Manage strategic finance options, commercial banking alignments, and processing audits supporting Stripe's major corporate partnerships across APAC markets.",
    skills: ["Corporate Finance", "SQL", "Excel Analytics", "Valuations"],
    requirements: [
      "Strong grasp of accounting frameworks and SaaS financial metrics.",
      "Fluent in executing query loops on SQL servers.",
      "Prior internship at high-growth fintech or banking unit."
    ],
    deadline: "2026-06-29T18:30:00Z",
    timeLeft: "14 days left",
    isHighDemand: false
  }
];

export const initialApplications: Application[] = [
  {
    id: "app-1",
    jobId: "atlassian-101",
    jobTitle: "Senior Product Analyst",
    company: "Atlassian",
    studentName: "Arjun Mehta",
    studentEmail: "arjun.mehta@university.edu",
    studentCourse: "B.Tech CS",
    studentYear: "4th Year",
    appliedDate: "2026-06-14T10:30:00Z",
    resumeName: "Arjun_Mehta_Product_CV.pdf",
    status: "Shortlisted",
    notes: "Outstanding performance in analytical coding screening."
  },
  {
    id: "app-2",
    jobId: "razorpay-fe",
    jobTitle: "Frontend Engineer (Payments UI)",
    company: "Razorpay",
    studentName: "Arjun Mehta",
    studentEmail: "arjun.mehta@university.edu",
    studentCourse: "B.Tech CS",
    studentYear: "4th Year",
    appliedDate: "2026-06-15T01:15:00Z",
    resumeName: "Arjun_Mehta_Tech_CV.pdf",
    status: "Applied",
    notes: "Documents checked successfully. GPA requirement met."
  },
  {
    id: "app-3",
    jobId: "google-step-intern",
    jobTitle: "STEP Intern 2026",
    company: "Google",
    studentName: "Rohan sharma",
    studentEmail: "rohan.s@university.edu",
    studentCourse: "B.Tech IT",
    studentYear: "3rd Year",
    appliedDate: "2026-06-14T14:45:00Z",
    resumeName: "Rohan_Sharma_STEP.pdf",
    status: "Interview Scheduled",
    notes: "Interviews scheduled for June 22nd at 11:00 AM."
  },
  {
    id: "app-4",
    jobId: "mckinsey-consultant",
    jobTitle: "Associate Consultant",
    company: "McKinsey & Company",
    studentName: "Neera Alvi",
    studentEmail: "neera.a@university.edu",
    studentCourse: "B.Sc Economics",
    studentYear: "3rd Year",
    appliedDate: "2026-06-12T09:00:00Z",
    resumeName: "Neera_Alvi_Consulting.pdf",
    status: "Offer Extended",
    notes: "Received exceptional rating from case studies review panel."
  },
  {
    id: "app-5",
    jobId: "zomato-ds",
    jobTitle: "Data Scientist (Logistics Analytics)",
    company: "Zomato",
    studentName: "Tanmay Bhat",
    studentEmail: "tanmay.b@university.edu",
    studentCourse: "M.Tech AI",
    studentYear: "2nd Year",
    appliedDate: "2026-06-11T16:20:00Z",
    resumeName: "Tanmay_Bhat_DataScience.pdf",
    status: "Rejected",
    notes: "Candidate requested stream adjustments outside project specs."
  }
];

export const initialStats: PlacementStats = {
  totalJobs: 1482,
  activeApplications: 824,
  averageCTC: "18.5 LPA",
  highestCTC: "48.0 LPA",
  placedPercentage: 78.4
};
