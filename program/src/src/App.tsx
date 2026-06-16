import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Job, Application } from './types';
import { initialJobs, initialApplications } from './mockData';
import StudentBoard from './components/StudentBoard';
import AdminDashboard from './components/AdminDashboard';
import SpecViewer from './components/SpecViewer';
import { 
  Briefcase, 
  User, 
  Shield, 
  MapPin, 
  Layers, 
  Award, 
  Clock, 
  BookOpen, 
  CheckCircle, 
  Check, 
  ChevronRight, 
  ArrowRight,
  TrendingUp,
  Brain,
  Download,
  Flame,
  UserCheck
} from 'lucide-react';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<'job-board' | 'applications' | 'resources' | 'product-spec'>('job-board');
  
  // Active Role Toggle (Student vs Admin)
  const [userRole, setUserRole] = useState<'student' | 'admin'>('student');

  // Persistence State
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  
  // Highlighted click target
  const [selectedJobId, setSelectedJobId] = useState<string>('');

  // Initial Sync from LocalStorage
  useEffect(() => {
    const storedJobs = localStorage.getItem('placement_portal_jobs');
    const storedApps = localStorage.getItem('placement_portal_apps');
    const storedSaved = localStorage.getItem('placement_portal_saved');

    if (storedJobs) {
      setJobs(JSON.parse(storedJobs));
    } else {
      setJobs(initialJobs);
    }

    if (storedApps) {
      setApplications(JSON.parse(storedApps));
    } else {
      setApplications(initialApplications);
    }

    if (storedSaved) {
      setSavedJobIds(JSON.parse(storedSaved));
    } else {
      setSavedJobIds(['atlassian-101', 'google-step-intern']);
    }
  }, []);

  // Save changes to LocalStorage on updates
  useEffect(() => {
    if (jobs.length > 0) {
      localStorage.setItem('placement_portal_jobs', JSON.stringify(jobs));
    }
  }, [jobs]);

  useEffect(() => {
    if (applications.length > 0) {
      localStorage.setItem('placement_portal_apps', JSON.stringify(applications));
    }
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('placement_portal_saved', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  // Handle Toggle Bookmark
  const handleToggleBookmark = (jobId: string) => {
    setSavedJobIds(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  // Handle student submitting a dynamic application
  const handleApplyJob = (jobId: string, resumeName: string) => {
    const targetJob = jobs.find(j => j.id === jobId);
    if (!targetJob) return;

    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId,
      jobTitle: targetJob.title,
      company: targetJob.company,
      studentName: 'Arjun Mehta',
      studentEmail: 'arjun.mehta@university.edu',
      studentCourse: 'B.Tech CS',
      studentYear: '4th Year',
      appliedDate: new Date().toISOString(),
      resumeName,
      status: 'Applied',
      notes: 'Successfully submitted via UniConnect Quick Registry.'
    };

    setApplications(prev => [newApp, ...prev]);
  };

  // Handle Admin Posting a Job
  const handleAddJob = (newJobData: Omit<Job, 'id' | 'logoLetter' | 'logoColor'>) => {
    const firstLetter = newJobData.company.charAt(0).toUpperCase();
    
    // Choose a stylish background theme color based on company name
    const colors = [
      'bg-indigo-600', 'bg-emerald-600', 'bg-blue-600', 
      'bg-amber-600', 'bg-rose-600', 'bg-violet-600', 'bg-slate-900'
    ];
    const hash = newJobData.company.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const logoColor = colors[hash % colors.length];

    const newJob: Job = {
      ...newJobData,
      id: `job-${Date.now()}`,
      logoLetter: firstLetter,
      logoColor
    };

    setJobs(prev => [newJob, ...prev]);
  };

  // Handle Admin modifying dynamic status
  const handleUpdateStatus = (appId: string, newStatus: Application['status']) => {
    setApplications(prev => 
      prev.map(app => app.id === appId ? { ...app, status: newStatus } : app)
    );
  };

  // Handle Admin Deleting a Job
  const handleDeleteJob = (jobId: string) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
    // Also remove bookmarks
    setSavedJobIds(prev => prev.filter(id => id !== jobId));
  };

  // Reset defaults for easy testing
  const handleResetToDefaults = () => {
    if (confirm("Reset current database changes back to default recruiter state? This clears all submissions.")) {
      localStorage.removeItem('placement_portal_jobs');
      localStorage.removeItem('placement_portal_apps');
      localStorage.removeItem('placement_portal_saved');
      setJobs(initialJobs);
      setApplications(initialApplications);
      setSavedJobIds(['atlassian-101', 'google-step-intern']);
      setSelectedJobId('atlassian-101');
    }
  };

  return (
    <div className="bg-slate-50 w-full min-h-screen flex flex-col font-sans text-slate-900">
      
      {/* Top Professional Navigation Bar */}
      <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 shadow-xs z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-indigo-200">
            <span>U</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm tracking-tight text-slate-900 leading-none">UniConnect</span>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Placement Engine</span>
          </div>
        </div>

        {/* Dynamic Route toggles */}
        <div className="hidden md:flex items-center gap-5 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <button
            onClick={() => setCurrentView('job-board')}
            className={`transition-colors py-1 cursor-pointer ${currentView === 'job-board' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'hover:text-slate-800'}`}
          >
            Job Board
          </button>
          <button
            onClick={() => setCurrentView('applications')}
            className={`transition-colors py-1 cursor-pointer ${currentView === 'applications' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'hover:text-slate-800'}`}
          >
            My Applications
          </button>
          <button
            onClick={() => setCurrentView('resources')}
            className={`transition-colors py-1 cursor-pointer ${currentView === 'resources' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'hover:text-slate-800'}`}
          >
            Campus Resources
          </button>
          <button
            onClick={() => setCurrentView('product-spec')}
            className={`transition-colors py-1 cursor-pointer flex items-center gap-1 bg-slate-900 text-slate-100 px-3 py-1.5 rounded-lg hover:bg-indigo-600 ${currentView === 'product-spec' ? 'bg-indigo-600' : ''}`}
          >
            <BookOpen className="w-3 h-3" />
            <span>Product Spec</span>
          </button>
        </div>

        {/* Active Profile + Toggle Role System */}
        <div className="flex items-center gap-4">
          
          {/* Persona Swapping Controller (Student vs Placement Officer) */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
            <button
              onClick={() => {
                setUserRole('student');
                setCurrentView('job-board');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                userRole === 'student'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-400 hover:text-slate-700'
              }`}
              title="Switch to Student view"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Student</span>
            </button>
            <button
              onClick={() => {
                setUserRole('admin');
                setCurrentView('job-board'); // Default on admin view
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                userRole === 'admin'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-indigo-600'
              }`}
              title="Switch to Corporate Administrator Dashboard"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>

          <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>

          {/* Connected student profile badge */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-extrabold text-slate-900">Arjun Mehta</p>
              <p className="text-[9px] text-slate-400 font-mono font-bold leading-none">B.Tech CS • Batch of 2026</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center font-bold text-slate-700 shadow-xs">
              AM
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Nav strip */}
      <div className="md:hidden flex items-center justify-around h-11 bg-white border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
        <button
          onClick={() => setCurrentView('job-board')}
          className={`py-2 px-1 ${currentView === 'job-board' ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}
        >
          Board
        </button>
        <button
          onClick={() => setCurrentView('applications')}
          className={`py-2 px-1 ${currentView === 'applications' ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}
        >
          My Tracks
        </button>
        <button
          onClick={() => setCurrentView('resources')}
          className={`py-2 px-1 ${currentView === 'resources' ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}
        >
          Guides
        </button>
        <button
          onClick={() => setCurrentView('product-spec')}
          className={`py-2 px-1 inline-flex items-center gap-0.5 ${currentView === 'product-spec' ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}
        >
          Spec
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* VIEW 1: JOB BOARD (Conditional on UserRole) */}
        {currentView === 'job-board' && (
          userRole === 'student' ? (
            <StudentBoard
              jobs={jobs}
              applications={applications}
              savedJobIds={savedJobIds}
              onToggleBookmark={handleToggleBookmark}
              onApplyJob={handleApplyJob}
              selectedJobId={selectedJobId}
              setSelectedJobId={setSelectedJobId}
            />
          ) : (
            <AdminDashboard
              jobs={jobs}
              applications={applications}
              onAddJob={handleAddJob}
              onUpdateStatus={handleUpdateStatus}
              onDeleteJob={handleDeleteJob}
            />
          )
        )}

        {/* VIEW 2: MY APPLICATIONS TRACKER (Student specific timeline layout) */}
        {currentView === 'applications' && (
          <div className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full space-y-6">
            <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
                <div>
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[9px] font-mono font-bold tracking-widest uppercase">Verified Registration Code: U-8442</span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">Academic Recruiter Tracking</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Track your college recruitment cycles and interview scheduling steps.</p>
                </div>
                <button
                  onClick={handleResetToDefaults}
                  className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-500 cursor-pointer self-start sm:self-center"
                >
                  Reset Session
                </button>
              </div>

              {applications.filter(a => a.studentName === 'Arjun Mehta').length === 0 ? (
                <div className="py-16 text-center text-slate-400">
                  <Briefcase className="w-12 h-12 stroke-[1.2] mx-auto text-slate-300 mb-3" />
                  <p className="font-extrabold text-sm text-slate-700">No Applications Lodged</p>
                  <p className="text-xs max-w-md mx-auto mt-2 leading-relaxed">
                    Explore available positions on the main Board page, inspect minimal eligibility rules, and submit your CV to enter active candidate lists.
                  </p>
                  <button 
                    onClick={() => setCurrentView('job-board')} 
                    className="mt-6 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                  >
                    Browse Opportunities
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {applications
                    .filter(a => a.studentName === 'Arjun Mehta')
                    .map((app) => (
                      <div key={app.id} className="border-2 border-slate-150 rounded-2xl p-5 md:p-6 bg-slate-50/50 hover:bg-white transition-all shadow-xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-black flex items-center justify-center shrink-0">
                              {app.company.charAt(0)}
                            </div>
                            <div>
                              <h3 className="font-extrabold text-base text-slate-900">{app.jobTitle}</h3>
                              <p className="text-xs text-slate-500 font-semibold">{app.company} • Submitted {new Date(app.appliedDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider leading-none self-start sm:self-center ${
                            app.status === 'Shortlisted' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                            app.status === 'Interview Scheduled' ? 'bg-indigo-100 text-indigo-700 border border-indigo-200 font-extrabold' :
                            app.status === 'Offer Extended' ? 'bg-emerald-100 text-emerald-700 border border-emerald-300 font-black animate-bounce' :
                            app.status === 'Rejected' ? 'bg-rose-100 text-rose-700 border border-rose-200' :
                            'bg-slate-200 text-slate-700 border border-slate-300'
                          }`}>
                            {app.status}
                          </span>
                        </div>

                        {/* Interactive Steps timeline representation */}
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 border-t border-b border-slate-100 py-4 my-2 text-[10px] uppercase font-bold text-center">
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                            <span className="text-slate-900">1. Submited</span>
                          </div>
                          
                          <div className="flex flex-col items-center gap-1">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                              ['Shortlisted', 'Interview Scheduled', 'Offer Extended'].includes(app.status)
                                ? 'bg-green-500 text-white'
                                : 'bg-slate-100 text-slate-400'
                            }`}>
                              {['Shortlisted', 'Interview Scheduled', 'Offer Extended'].includes(app.status) ? <Check className="w-3.5 h-3.5" /> : '2'}
                            </div>
                            <span className={['Shortlisted', 'Interview Scheduled', 'Offer Extended'].includes(app.status) ? 'text-slate-900' : 'text-slate-400'}>2. Shortlist</span>
                          </div>

                          <div className="flex flex-col items-center gap-1">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                              ['Interview Scheduled', 'Offer Extended'].includes(app.status)
                                ? 'bg-green-500 text-white'
                                : 'bg-slate-100 text-slate-400'
                            }`}>
                              {['Interview Scheduled', 'Offer Extended'].includes(app.status) ? <Check className="w-3.5 h-3.5" /> : '3'}
                            </div>
                            <span className={['Interview Scheduled', 'Offer Extended'].includes(app.status) ? 'text-slate-900' : 'text-slate-400'}>3. Interviews</span>
                          </div>

                          <div className="flex flex-col items-center gap-1">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                              app.status === 'Offer Extended'
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 text-slate-400'
                            }`}>
                              {app.status === 'Offer Extended' ? <CheckCircle className="w-3.5 h-3.5" /> : '4'}
                            </div>
                            <span className={app.status === 'Offer Extended' ? 'text-indigo-600 font-extrabold' : 'text-slate-400'}>4. Offer Sheet</span>
                          </div>

                          <div className="flex flex-col items-center gap-1 col-span-2 md:col-span-1">
                            <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center font-mono">OK</div>
                            <span className="text-slate-400">5. Placement</span>
                          </div>
                        </div>

                        {app.notes && (
                          <div className="p-3.5 bg-indigo-50/50 rounded-xl text-xs text-indigo-700 mt-4 leading-relaxed border border-indigo-100/50">
                            <strong>Official update from Placement Officer:</strong> "{app.notes}"
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 3: PLACEMENT RESOURCES PANEL (Student helper libraries) */}
        {currentView === 'resources' && (
          <div className="flex-1 p-4 md:p-6 max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Library left guide */}
            <div className="md:col-span-2 bg-white border-2 border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              <div>
                <span className="px-2 py-0.5 bg-green-100 font-bold text-green-700 rounded text-[9px] font-mono tracking-widest uppercase">UNIVERSITY RECRUITMENT CELL</span>
                <h2 className="text-2xl font-black text-slate-950 mt-1">Resource Library</h2>
                <p className="text-xs text-slate-400 mt-0.5">Approved interview books, case study decks, and software engineering structures compiled by college seniors.</p>
              </div>

              <div className="h-0.5 bg-slate-100"></div>

              {/* Resource 1 */}
              <div className="flex gap-4 p-4 border border-slate-100 bg-slate-50 hover:bg-white rounded-2xl transition-all cursor-pointer">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center shrink-0">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Cracking the Software Engineering Coding Interview</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Review and refresh fundamental concepts of tree routing, graphs traversal, complex arrays, and system scaling architectures.
                  </p>
                  <div className="flex gap-2 mt-3 text-[10px] text-indigo-600 font-bold">
                    <span>PDF GUIDE • 4.2 MB</span>
                    <span>•</span>
                    <span className="hover:underline">Download Material</span>
                  </div>
                </div>
              </div>

              {/* Resource 2 */}
              <div className="flex gap-4 p-4 border border-slate-100 bg-slate-50 hover:bg-white rounded-2xl transition-all cursor-pointer">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Case Study & Strategy Frameworks (Consulting Roles)</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Master corporate operations modeling, McKinsey-style slide formulation, growth bottlenecks identification, and financial computations.
                  </p>
                  <div className="flex gap-2 mt-3 text-[10px] text-emerald-600 font-bold">
                    <span>DOCS BUNDLE • 1.8 MB</span>
                    <span>•</span>
                    <span className="hover:underline">Explore Slides</span>
                  </div>
                </div>
              </div>

              {/* Resource 3 */}
              <div className="flex gap-4 p-4 border border-slate-100 bg-slate-50 hover:bg-white rounded-2xl transition-all cursor-pointer opacity-75">
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Pre-placement Quantitative Aptitude Question Bank</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Solve actual test questions from Goldman Sachs, JPMorgan Chase, and Atlassian screening tests compiled during prior placement years.
                  </p>
                  <div className="flex gap-2 mt-3 text-[10px] text-amber-600 font-bold">
                    <span>ZIP FILE • 11.4 MB</span>
                    <span>•</span>
                    <span className="hover:underline">Unlock Bank</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Resume Checklist Quick Panel (Right bento) */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 flex flex-col justify-between shadow-md">
              <div className="space-y-4">
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-indigo-400 block">Placement Guidelines</span>
                <h3 className="text-lg font-black leading-tight">Elite Resume Checklist</h3>
                <p className="text-xs text-slate-400">All submitted resumes should satisfy our baseline standard prior to recruiter ingestion:</p>
                
                <ul className="space-y-3.5 pt-2">
                  <li className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>Single-page PDF format only.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>Focus on objective quant quantitative metrics (e.g., "boosted throughput by 42%").</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>Accurate GPA match with college records.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>All project repository URLs (GitHub/Figma) verified.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-800 mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center font-bold text-indigo-400">AM</div>
                  <div>
                    <p className="text-xs font-bold text-white">Arjun Mehta</p>
                    <p className="text-[9px] text-slate-400 uppercase font-bold">CGPA Status: Eligible for Dream Offers</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 4: PRODUCT SPECIFICATION DOCUMENT VIEWER */}
        {currentView === 'product-spec' && (
          <SpecViewer onClose={() => setCurrentView('job-board')} />
        )}

      </main>

      {/* Footer credits bar */}
      <footer className="h-10 bg-white border-t border-slate-200 flex items-center justify-between px-8 text-[10px] text-slate-400 font-mono shrink-0">
        <span>UniConnect Campus Portal • v1.0 Production Release</span>
        <span>SECURITY ENFORCED • TLS 1.3 • ROLE-ACCESS VALID</span>
      </footer>

    </div>
  );
}
