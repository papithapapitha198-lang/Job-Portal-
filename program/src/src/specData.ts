export interface SpecSection {
  id: string;
  title: string;
  content: string;
}

export const specSections: SpecSection[] = [
  {
    id: "problem-statement",
    title: "1. Problem & Objectives",
    content: `### Executive Summary

In modern higher-education settings, managing job recruitment cycles is plagued by decentralized communications, stale spreadsheet tracking, and unequal access to opportunity. University Placement Cells require a reliable, high-performing centralized hub.

#### Problem Statement
1. **Information Asymmetries:** Students frequently miss crucial application deadlines because openings are scattered across emails, chat groups, and physical bulletin boards.
2. **Administrative Fatigue:** Placement officers spend over 60% of their work hours manually compiling student profiles, verifying registrations, verifying eligibility criteria, and updating application sheets.
3. **Stale Portals:** Existing college ERP systems are rarely design-focused, resulting in poor mobile usability, slow filtering, and friction in the application process.
4. **Data Isolation:** Internally posted jobs are separate from external job boards, limiting student choice.

#### Business Objectives
* **Consolidate Operations:** Provide a centralized system uniting static internal jobs and API-based external listings.
* **Streamline Application Workflows:** Reduce the average application submission time to under 1 minute.
* **Eliminate Communication Gaps:** Deliver dynamic deadline alerts and automated status tracking to keep students updated.
* **Synthesize Placement Insights:** Build a Bento Grid analytics panel to display crucial metrics (such as active offers, average CTC, and conversion rates) for administrators in real time.
* **Enhance Accessibility:** Provide desktop-optimized bento-grid components and touch-friendly targets for mobile devices.`
  },
  {
    id: "user-roles",
    title: "2. User Roles & RBAC",
    content: `### Role-Based Access Control (RBAC) Schema

The platform implements strict compartmentalization of data based on three authenticated student and staff personas:

| User Role | Responsibilities | Data Access Scope | Core Actions |
| :--- | :--- | :--- | :--- |
| **Student** | • Search, filter, and discover jobs.<br>• Bookmarks/Saves jobs for consideration.<br>• Submits profiles & custom resume PDFs.<br>• Monitors step-by-step application statuses. | • Read-only access to Job listings.<br>• Read/Write access to owned Applications & Bookmarks.<br>• Read-only access to own profile records. | • Search & Filter Jobs<br>• Save Job Card<br>• Submit Resume PDF<br>• Track Selection Status |
| **Placement Officer** | • Approves/Shortlists applications.<br>• Coordinates interview schedules.<br>• Curates and edits college-specific job listings.<br>• Generates placement statistical exports. | • Read/Write access to all application statuses.<br>• Read/Write access to internally posted Jobs.<br>• Read-only access to student profile lists. | • Change Status to 'Shortlisted' or 'Offer'<br>• Curate Internal Jobs<br>• Download Candidates CSV |
| **Administrator** | • Manages system settings and user accounts.<br>• Audits security logs.<br>• Integrates external recruiter indexing APIs.<br>• Inspects global placement dashboard data. | • Full access (Read, Write, Delete) across all DB records.<br>• Write access to environment variables. | • Authorize API integrations<br>• Bulk upload student lists<br>• Manage portal configuration |`
  },
  {
    id: "core-modules",
    title: "3. Core Module Design",
    content: `### Architectural Breakdowns of Core Modules

#### A. Job Listings Hub
* **Unified Inventory Engine:** Combines internal manual job entries with external API feeds (such as Indeed, LinkedIn, or greenfield recruitment REST streams).
* **Latency Management:** External API integrations utilize cached endpoints with background updates every 30 minutes to ensure load speeds under 200ms.
* **Eligibility Filter Safeguard:** Automatic logic flags and restricts students from clicking "Apply" if their registry profile GPA falls below the recruiter's minimum parameter.

#### B. Multi-Faceted Filters & Search Engine
* **Incremental Text Querying:** Supports full-text search across job titles, company profiles, and skill keywords.
* **Facet Coordinates:**
  * **Role:** Developer, Product, Consultant, Designer, etc.
  * **Location:** Remote, On-Site, Hybrid, Specific metro regions.
  * **Company Segment:** Dream (>= 20 LPA), Super Dream (>= 10 LPA), Regular.
  * **Job Type:** Full-time, Internship, Co-op.
  * **Skills:** Precompiled tags (React, Python, SQL, Excel, Figma).

#### C. Details Panel & Interactive Application Flow
* **Frictionless Apply:** Dynamic sliding overlays render the complete job descriptions, skills, and timeline.
* **Quick Apply Portal:** Pre-fills basic database fields (student name, GPA, department, email) directly from the registered user profile session.
* **Drag-n-Drop File Upload:** Accepts PDF format, validating file headers and matching the file size criteria to prevent injection risks before storage.`
  },
  {
    id: "user-flows",
    title: "4. Unified User Flow",
    content: `### Step-by-Step recruitment flow

Below is the user flow mapping the Student journey from initial login to eventual job placement:

\`\`\`
[1. University Single Sign-On (SSO / Auth)]
                    │
                    ▼
[2. Personalized Bento Grid Dashboard] 
   ├─► Track upcoming application deadlines
   └─► View placement statistics and news
                    │
                    ▼
[3. Explore Openings (Filter & Search)]
   ├─► Filter by Location, CTC Range, or Role
   └─► Save interesting jobs for later view
                    │
                    ▼
[4. Open Job Details Panel] ◄────── [Check Eligibility Criteria]
                    │                       │  (Verify GPA & Stream)
                    ▼                       ▼
    [Eligible: Yes]                     [Eligible: No]
          │                                 │
          ▼                                 ▼
[5. Dynamic Upload & Profile Confirm]   [Display Red Explaining Overlay]
   ├─► Prefilled academic resume data        (Disable Apply button)
   └─► Drag-and-drop latest resume PDF
                    │
                    ▼
[6. Real-time Database Registration]
                    │
                    ▼
[7. Student Tracks Status] ◄────────────┐
   ├─► "Applied"                        │  (Placement Officer changes 
   ├─► "Shortlisted"                    │   statuses via dashboard to
   ├─► "Interview Scheduled"            ├─► Trigger status transition)
   ├─► "Offer Extended"                 │
   └─► "Rejected"                       │
                                        ▼
                            [Recruitment Cycle Closes]
\`\`\``
  },
  {
    id: "wireframe-level",
    title: "5. Wireframe Blueprints",
    content: `### Page-by-Page Wireframe Specifications

#### A. Home Page (Bento Layout)
* **Header Bar:** Platform Identity with Logo, Profile state avatar, View/Role Swapping Controller.
* **Top Left Grid Card (col-span-12) - Filter Panel:** Search input field, location facets, and "Apply Filters" button.
* **Center Left Card (col-span-8) - Featured Showcase:** Full representation of the selected job with core descriptions, CTC tags, technical demands, and "Quick Apply" button.
* **Center Right Card (col-span-4) - Dynamic countdown alerts:** Countdown timers for applications closing within 24 hours.
* **Bottom Grid Card (col-span-12) - Opportunities Strip:** Multi-card listing for rapid selection and exploration.

#### B. Saved Jobs Page
* **Structured List Format:** Simple columns tracking Company name, Position title, Salary range, Remaining time, and "Revoke Bookmark" command button.
* **Action Center:** Single-click "Bulk Apply" for pre-bookmarked postings where matching specs exist.

#### C. Placement Officer & Admin Dashboard
* **Dynamic Analytics Panel:** KPI blocks representing Placement rate (%), Total recruits, Median salary packages (LPA), and Recruitment funnel stages.
* **Interactive Recruiter Creator:** Web-based form enabling immediate posting of new opportunities (inputs: roles, companies, deadlines, skills).
* **Funnel Command Center:** Master candidate list showing names, GPAs, and file downloads. Placement cell staff can update application states dynamically via dropdown selectors.`
  },
  {
    id: "database-schema",
    title: "6. Database Schema",
    content: `### Entity-Relationship (ER) Schema Specifications

Below is the database table design. All relational tables use UUID-based Primary Keys for consistent scaling.

#### 1. \`users\` Table (Authentication, Profile details)
| Column Name | Data Type | Constraints | Remarks |
| :--- | :--- | :--- | :--- |
| \`id\` | UUID | PRIMARY KEY, DEFAULT \`uuid_generate_v4()\` | Unique student/staff ID |
| \`email\` | VARCHAR(255) | UNIQUE, NOT NULL | University email account |
| \`name\` | VARCHAR(128) | NOT NULL | Student/Officer name |
| \`role\` | VARCHAR(32) | NOT NULL, DEFAULT 'student' | enum: \{'student', 'officer', 'admin'\} |
| \`gpa\` | DECIMAL(4,2) | NULL | Academic CGPA (Student only) |
| \`stream\` | VARCHAR(64) | NULL | e.g. "Computer Science & Eng" |
| \`enrollment_no\`| VARCHAR(64) | UNIQUE, NULL | University student ID number |

#### 2. \`jobs\` Table (Opportunities repository)
| Column Name | Data Type | Constraints | Remarks |
| :--- | :--- | :--- | :--- |
| \`id\` | UUID | PRIMARY KEY | Unique ID |
| \`title\` | VARCHAR(255) | NOT NULL | Job title |
| \`company\` | VARCHAR(255) | NOT NULL | Hiring corporate partner |
| \`location\` | VARCHAR(128) | NOT NULL | e.g. "Bangalore, India" |
| \`type\` | VARCHAR(64) | NOT NULL | enum: \{'Full-time', 'Internship', 'Part-time'\} |
| \`salary\` | VARCHAR(64) | NOT NULL | CTC Representation (e.g., "18 LPA") |
| \`min_gpa\` | DECIMAL(4,2) | DEFAULT 0.00 | Eligibility minimum GPA threshold |
| \`skills\` | VARCHAR(64)[] | NOT NULL | Skills tags array |
| \`deadline\` | TIMESTAMP | NOT NULL | Application close date/time |
| \`is_external\` | BOOLEAN | DEFAULT FALSE | TRUE if pulled from Recruiter API |

#### 3. \`applications\` Table (Many-to-Many Enrollment ledger)
| Column Name | Data Type | Constraints | Remarks |
| :--- | :--- | :--- | :--- |
| \`id\` | UUID | PRIMARY KEY | Unique Application ID |
| \`job_id\` | UUID | REFERENCES \`jobs(id)\` ON DELETE CASCADE | Target opportunity |
| \`user_id\` | UUID | REFERENCES \`users(id)\` ON DELETE CASCADE | Associated student user |
| \`status\` | VARCHAR(64) | NOT NULL DEFAULT 'Applied' | enum: \{'Applied', 'Shortlisted', 'Interview Scheduled', 'Offer Extended', 'Rejected'\} |
| \`resume_url\`| VARCHAR(512) | NOT NULL | Remote URL of uploaded PDF booklet |
| \`applied_at\`| TIMESTAMP | DEFAULT NOW() | Time of submission |

#### 4. \`saved_jobs\` Table (Relational Bookmarks)
| Column Name | Data Type | Constraints | Remarks |
| :--- | :--- | :--- | :--- |
| \`id\` | UUID | PRIMARY KEY | Primary Index |
| \`user_id\` | UUID | REFERENCES \`users(id)\` ON DELETE CASCADE | Student bookmarking target |
| \`job_id\` | UUID | REFERENCES \`jobs(id)\` ON DELETE CASCADE | Associated job bookmark |`
  },
  {
    id: "tech-stack",
    title: "7. Tech Stack Checklist",
    content: `### Recommended Professional Tech-Stack Configuration

We propose a production-grade decoupled full-stack stack designed for load, high reliability, and accessibility parameters:

\`\`\`
                  ┌──────────────────────────────────────────────┐
                  │    FRONTEND CANVAS: React 19 + Vite + TS     │
                  │  (Tailwind CSS for Layouts, Motion for FX)   │
                  └──────────────────────┬───────────────────────┘
                                         │  HTTPS / JSON
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │    BACKEND GATEWAY: Node.js + Express 4      │
                  │   (TypeScript - robust MVC Layer Routing)    │
                  └──────────────────────┬───────────────────────┘
                                         │  TypeORM / Drizzle
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │ DATABASE SYSTEM: PostgreSQL (AWS / CloudSQL) │
                  │     (Highly indexed tables with RBAC)        │
                  └──────────────────────────────────────────────┘
\`\`\`

#### Detailed Specs:
1. **Frontend:**
   * **Language:** TypeScript (~5.8.2) for compile-time safety and type validation.
   * **Base Framework:** **React 19** with Vite for fast build, rapid page loads, and SPA behavior.
   * **Layouts & Styles:** **Tailwind CSS 4** for fluid responsive designs; Lucide-react for icon elements.
   * **Transitions:** Framer Motion for micro-interactions and grid entrance wipes.

2. **Backend Engine:**
   * **Server Framework:** **Node.js (v20+) with Express (v4.21.2)** for API endpoints.
   * **Type Validation:** **Zod** schema wrappers for input sanitization and payload mapping.
   * **Execution Helper:** **tsx** for modern ESM execution.

3. **Storage & Infrastructure:**
   * **Primary Relational DB:** **PostgreSQL** on Google Cloud SQL (or Amazon RDS) for transactional data.
   * **Document Blobs (Resumes):** AWS S3 or GCP Cloud Storage for storing PDF documents securely.
   * **Cache:** Redis for external API caching and fast user session indexing.`
  },
  {
    id: "rest-api",
    title: "8. REST API Contracts",
    content: `### Production-Ready REST API Endpoints

#### 1. Fetch Filtered Opportunities
* **Endpoint:** \`GET /api/jobs\`
* **Query Parameters:** \`search\`, \`category\`, \`location\`, \`type\`, \`experience\`
* **Success Response (200 OK):**
\`\`\`json
[
  {
    "id": "e0a5bd71-b1e6-42ef-a477-80be40a6b571",
    "title": "Software Engineer I",
    "company": "Razorpay",
    "location": "Bengaluru, India",
    "type": "Full-time",
    "salary": "18-24 LPA",
    "skills": ["React", "TypeScript", "Node.js"],
    "deadline": "2026-06-30T18:30:00Z",
    "isHighDemand": true
  }
]
\`\`\`

#### 2. Apply for a Job Opening
* **Endpoint:** \`POST /api/applications\`
* **Headers:** \`Content-Type: multipart/form-data\`
* **Payload Structure:**
  * \`jobId\`: UUID (string)
  * \`resume\`: File (Binary PDF document, max 5MB)
* **Success Response (201 Created):**
\`\`\`json
{
  "applicationId": "ca71-4822-ba33-80129bc7",
  "jobId": "e0a5bd71-b1e6-42ef-a477-80be40a6b571",
  "status": "Applied",
  "appliedDate": "2026-06-15T08:30:00Z"
}
\`\`\`

#### 3. Update Application Status (Placement Officer Only)
* **Endpoint:** \`PATCH /api/applications/:id/status\`
* **Payload Structure:**
\`\`\`json
{
  "status": "Shortlisted",
  "notes": "Excellent project work in student profile."
}
\`\`\`
* **Success Response (200 OK):**
\`\`\`json
{
  "applicationId": "ca71-4822-ba33-80129bc7",
  "newStatus": "Shortlisted",
  "updatedAt": "2026-06-15T09:12:00Z"
}
\`\`\``
  },
  {
    id: "security-exceptions",
    title: "9. Validation & Safety",
    content: `### Security Hardening Protocol & Code Validations

The platform integrates deep sanitization checkpoints across the application flow:

#### A. File Upload Protections
1. **Magic Number Signatures Check:** Verifies file structures to ensure PDF files are authentic representations (rejecting execution payloads masked with a \`.pdf\` extension).
2. **Byte Limits:** Strict maximum size caps of **5MB** enforced on the server-side to prevent memory overflow.
3. **Randomized S3 Path Suffixes:** Saves documents in private containers using hashed unique UUIDs, preventing file listing exposure.

#### B. Access Control & SQL Shielding
1. **Parameterized Queries:** We employ ORM interfaces (such as TypeORM or Drizzle) to completely prevent SQL Injection (SQLi) attacks.
2. **RBAC Token Decoders:** Decodes JsonWebTokens (JWT) to check matching roles before processing state modifications.

#### C. Validation Rules Logic
* **GPA Formatter:** GPA inputs must fall strictly between \`0.00\` and \`10.00\` (or \`4.00\` based on university scales).
* **Deadline Validator:** Prevent posting listings where the deadline timestamp is set in the past.`
  },
  {
    id: "future-roadmap",
    title: "10. Future Enhancements",
    content: `### Strategic Innovation Roadmap

We suggest extending the platform to integrate key intelligence features:

#### 1. LLM-Based Resume Matcher
Integrate the Gemini Pro model to parse and scan students' uploaded resumes against active job listings. The engine can generate a percentage score matching active requirements, helping students identify skills gaps before submitting their resumes.

#### 2. Institutional Analytics System
Display historical statistics of placement rates over physical college years. Predict prospective recruiting trends, such as top hiring domains (Software Eng vs Consultant), or find placement bottle-necks based on graduation classes.

#### 3. Automated Interview Coordinators
Complete synchronization with calendar APIs (Google Calendar, Outlook) to auto-book scheduling slots without manual email ping-pongs when a student moves to the "Interview Scheduled" stage.`
  }
];
