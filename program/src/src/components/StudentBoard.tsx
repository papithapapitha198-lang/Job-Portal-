import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Job, Application } from '../types';
import { Search, MapPin, Briefcase, Calendar, Clock, Bookmark, BookmarkCheck, Star, Sparkles, FileUp, AlertCircle, CheckCircle2, DollarSign, Award, ArrowUpRight } from 'lucide-react';

interface StudentBoardProps {
  jobs: Job[];
  applications: Application[];
  savedJobIds: string[];
  onToggleBookmark: (jobId: string) => void;
  onApplyJob: (jobId: string, resumeName: string) => void;
  selectedJobId: string;
  setSelectedJobId: (id: string) => void;
}

export default function StudentBoard({
  jobs,
  applications,
  savedJobIds,
  onToggleBookmark,
  onApplyJob,
  selectedJobId,
  setSelectedJobId
}: StudentBoardProps) {
  // Search & Filter State
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState('All');
  
  // Show only bookmarked items toggle
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  // Application micro-form state
  const [isApplying, setIsApplying] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Arjun Mehta',
    email: 'arjun.mehta@university.edu',
    degree: 'B.Tech CSE',
    year: '4th Year',
    gpa: '9.12',
    resumeFile: null as File | null,
    resumeFileName: '',
    agreedToTerms: false
  });
  const [formError, setFormError] = useState('');
  const [applySuccess, setApplySuccess] = useState(false);

  // Extract unique locations, types, categories, and skills for filters
  const locations = ['All', ...Array.from(new Set(jobs.map(j => j.location.split('(')[0].trim())))];
  const types = ['All', 'Full-time', 'Internship'];
  const categories = ['All', ...Array.from(new Set(jobs.map(j => j.category)))];
  const experiences = ['All', 'Fresher', '0-1 Years', '1-2 Years'];
  const allSkills = ['All', ...Array.from(new Set(jobs.flatMap(j => j.skills)))];

  // Set initial selected job if none is selected
  useEffect(() => {
    if (!selectedJobId && jobs.length > 0) {
      setSelectedJobId(jobs[0].id);
    }
  }, [selectedJobId, jobs, setSelectedJobId]);

  // Current active job
  const selectedJob = jobs.find(j => j.id === selectedJobId) || jobs[0];

  // Check if student is already applied to selected job
  const existingApplication = selectedJob 
    ? applications.find(app => app.jobId === selectedJob.id && app.studentName === 'Arjun Mehta') 
    : undefined;

  // Filter logic
  const filteredJobs = jobs.filter(job => {
    // 1. Bookmarks filter
    if (showBookmarksOnly && !savedJobIds.includes(job.id)) {
      return false;
    }

    // 2. Search match (title, company, description, skills)
    const matchesSearch = 
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.description.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));

    if (!matchesSearch) return false;

    // 3. Facets mapping
    if (selectedType !== 'All' && job.type !== selectedType) return false;
    if (selectedLocation !== 'All' && !job.location.includes(selectedLocation)) return false;
    if (selectedCategory !== 'All' && job.category !== selectedCategory) return false;
    if (selectedExperience !== 'All' && job.experience !== selectedExperience) return false;
    if (selectedSkill !== 'All' && !job.skills.includes(selectedSkill)) return false;

    return true;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setFormError('Only authentic PDF resumes are accepted under Placement cell rules.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFormError('File size is too large. Maximum size cap of 5MB.');
        return;
      }
      setFormData({
        ...formData,
        resumeFile: file,
        resumeFileName: file.name
      });
      setFormError('');
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.resumeFileName) {
      setFormError('Please select or upload a resume PDF file.');
      return;
    }
    const gpaNum = parseFloat(formData.gpa);
    if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 10) {
      setFormError('Please input a valid university CGPA score between 0.00 and 10.00.');
      return;
    }
    if (!formData.agreedToTerms) {
      setFormError('You must verify and agree to represent all transcript data truthfully.');
      return;
    }

    // Call apply parent trigger
    onApplyJob(selectedJob.id, formData.resumeFileName);
    setApplySuccess(true);
    setFormError('');

    // Auto close overlay with delayed anim
    setTimeout(() => {
      setIsApplying(false);
      setApplySuccess(false);
      // Reset document states
      setFormData(prev => ({ ...prev, resumeFile: null, resumeFileName: '', agreedToTerms: false }));
    }, 1800);
  };

  // Timer simulation countdowns
  const [googleCountdown, setGoogleCountdown] = useState("03:59:44");
  useEffect(() => {
    const timer = setInterval(() => {
      const parts = googleCountdown.split(':');
      let h = parseInt(parts[0]);
      let m = parseInt(parts[1]);
      let s = parseInt(parts[2]);

      s--;
      if (s < 0) {
        s = 59;
        m--;
        if (m < 0) {
          m = 59;
          h--;
          if (h < 0) {
            h = 0;
            m = 0;
            s = 0;
            clearInterval(timer);
          }
        }
      }
      const fh = h.toString().padStart(2, '0');
      const fm = m.toString().padStart(2, '0');
      const fs = s.toString().padStart(2, '0');
      setGoogleCountdown(`${fh}:${fm}:${fs}`);
    }, 1000);
    return () => clearInterval(timer);
  }, [googleCountdown]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
      {/* Bento Row 1: Search, Filter Facets, Toggle Bookmarks */}
      <div className="bg-white border-2 border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="flex-1 relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles, software skills, tech stacks..."
            className="w-full bg-slate-100 border-none rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-sans"
          />
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="All">Category: All</option>
            {categories.filter(c => c !== 'All').map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Type dropdown */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="All">Type: All</option>
            <option value="Full-time">Full-time</option>
            <option value="Internship">Internship</option>
          </select>

          {/* Location Dropdown */}
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="All">Location: All</option>
            {locations.filter(l => l !== 'All').map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          {/* Experience Filter */}
          <select
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value)}
            className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="All">Experience: All</option>
            <option value="Fresher">Fresher (Campus)</option>
            <option value="0-1 Years">0-1 Years</option>
            <option value="1-2 Years">1-2 Years</option>
          </select>

          {/* Bookmark Trigger Button */}
          <button
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              showBookmarksOnly
                ? 'bg-amber-100 text-amber-700 border border-amber-300'
                : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${showBookmarksOnly ? 'fill-amber-600 text-amber-600' : ''}`} />
            <span>Saved ({savedJobIds.length})</span>
          </button>
        </div>
      </div>

      {/* Main Grid: col-12 */}
      <div className="grid grid-cols-12 gap-4">
        
        {/* LEFT COLUMN: Featured Job Detail (Major Bento - col-span-8) */}
        <div className="col-span-12 lg:col-span-8 bg-white border-2 border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-sm">
          {selectedJob ? (
            <>
              {/* Decorative high demand label */}
              {selectedJob.isHighDemand && (
                <div className="absolute top-6 right-6">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[9px] font-extrabold uppercase tracking-widest flex items-center gap-1 shadow-sm border border-green-200">
                    <Sparkles className="w-2.5 h-2.5 fill-current" /> High Demand
                  </span>
                </div>
              )}

              <div className="space-y-6">
                {/* Company Logo and Core Info */}
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 ${selectedJob.logoColor || 'bg-indigo-600'} rounded-2xl flex items-center justify-center text-white font-extrabold text-xl shadow-md shrink-0`}>
                    {selectedJob.logoLetter}
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">{selectedJob.title}</h2>
                    <p className="text-slate-500 font-bold text-sm tracking-tight flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                      <span className="text-slate-900">{selectedJob.company}</span>
                      <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" /> {selectedJob.location}</span>
                      <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                      <span className="flex items-center gap-1 border border-slate-200 px-1.5 py-0.5 rounded bg-slate-50 text-[10px] text-slate-600 font-bold uppercase">{selectedJob.type}</span>
                    </p>
                  </div>
                </div>

                <div className="h-0.5 bg-slate-100 w-full"></div>

                {/* Grid stats parameters */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-1">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Expected CTC</span>
                    <span className="font-extrabold text-slate-900 text-sm">{selectedJob.salary}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Domain Category</span>
                    <span className="font-extrabold text-indigo-600 text-xs truncate block mt-0.5">{selectedJob.category}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Eligible Cohorts</span>
                    <span className="font-extrabold text-slate-900 text-xs block mt-0.5">{selectedJob.experience === 'Fresher' ? 'UG / PG Graduating' : selectedJob.experience}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Submission Deadline</span>
                    <span className="font-extrabold text-rose-600 text-xs flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-rose-500" />
                      <span>{selectedJob.id === 'google-step-intern' ? 'In 4 hours' : '10 days left'}</span>
                    </span>
                  </div>
                </div>

                {/* Overview descriptions */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-l-2 border-indigo-600 pl-2">Role Overview</h3>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-sans">{selectedJob.description}</p>
                </div>

                {/* Technical Skills and requirements */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-l-2 border-indigo-600 pl-2">Required Skills</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJob.skills.map((skill, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* College Recruitment criteria list */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-l-2 border-indigo-600 pl-2">University Eligibility Safeguards</h3>
                  <ul className="space-y-2">
                    {selectedJob.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons Panel */}
              <div className="border-t border-slate-100 pt-6 mt-8 flex flex-col sm:flex-row items-center gap-4">
                {existingApplication ? (
                  <div className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">Already Applied</p>
                        <p className="text-[10px] text-slate-500">Resume Attached: {existingApplication.resumeName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-wider">
                        {existingApplication.status}
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => setIsApplying(true)}
                      className="w-full sm:flex-1 bg-indigo-600 text-white py-4 px-6 rounded-2xl font-bold text-sm shadow-xl shadow-indigo-100 transition-all hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Proceed to Quick Register</span>
                    </button>

                    <button
                      onClick={() => onToggleBookmark(selectedJob.id)}
                      className={`w-full sm:w-16 h-14 border-2 rounded-2xl flex items-center justify-center transition-all ${
                        savedJobIds.includes(selectedJob.id)
                          ? 'border-amber-300 bg-amber-50 text-amber-500 hover:bg-amber-100'
                          : 'border-slate-200 text-slate-400 hover:text-amber-500 hover:border-amber-200 hover:bg-slate-50'
                      }`}
                      title={savedJobIds.includes(selectedJob.id) ? "Remove Bookmark" : "Save for later review"}
                    >
                      <Bookmark className={`w-5 h-5 ${savedJobIds.includes(selectedJob.id) ? 'fill-amber-500' : ''}`} />
                    </button>
                  </>
                )}
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8">
              <AlertCircle className="w-12 h-12 mb-2 text-slate-300" />
              <p className="text-sm font-semibold">No opportunities match your current search.</p>
              <p className="text-xs mt-1 text-slate-400">Try modifying your filter categories or checking bookmarks.</p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Stats & Countdown Alerts (col-span-4) */}
        <div className="col-span-12 lg:col-span-4 space-y-4 flex flex-col justify-between">
          
          {/* STATS BENTO PANEL */}
          <div className="bg-indigo-600 rounded-3xl p-6 text-white relative overflow-hidden group shadow-md shadow-indigo-100">
            <div className="absolute top-0 right-0 p-4 opacity-15">
              <Award className="w-24 h-24 stroke-[1.5]" />
            </div>
            
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-80 mb-1 block">Placement Openings</span>
            
            <div className="flex items-end gap-2 mb-4">
              <span className="text-4xl font-extrabold">{filteredJobs.length}</span>
              <span className="text-xs font-bold text-indigo-200 mb-1">filtered roles</span>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-indigo-500 pt-4 mt-2">
              <div>
                <span className="text-[9px] text-indigo-200 block uppercase font-bold">SAVED JOBS</span>
                <span className="text-lg font-black">{savedJobIds.length} roles</span>
              </div>
              <div>
                <span className="text-[9px] text-indigo-200 block uppercase font-bold">MY APPLICATIONS</span>
                <span className="text-lg font-black">
                  {applications.filter(a => a.studentName === 'Arjun Mehta').length} active
                </span>
              </div>
            </div>
          </div>

          {/* DEADLINES COUNTDOWN ALERTS PANEL */}
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 flex-1 shadow-sm">
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse border-2 border-rose-200"></span>
              Deadlines Alert Center
            </h3>

            <div className="space-y-4">
              {/* Expiring Item 1 */}
              <div className="flex items-center gap-3 p-2 border border-rose-100 bg-rose-50/50 rounded-xl">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 font-black text-sm flex items-center justify-center shrink-0">
                  G
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-slate-900 truncate">Google STEP Intern</p>
                  <p className="text-[10px] text-slate-500">Minimum 8.0 CGPA</p>
                </div>
                <div className="text-right text-[10px] font-mono font-bold text-rose-600 shrink-0">
                  {googleCountdown}
                </div>
              </div>

              {/* Expiring Item 2 */}
              <div className="flex items-center gap-3 p-2 border border-orange-100 bg-orange-50/20 rounded-xl">
                <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 font-black text-sm flex items-center justify-center shrink-0">
                  M
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-slate-900 truncate">Microsoft SDE-I</p>
                  <p className="text-[10px] text-slate-500">Minimum 8.5 CGPA</p>
                </div>
                <div className="text-right text-[10px] font-mono font-bold text-orange-600 shrink-0">
                  Tomorrow
                </div>
              </div>

              {/* Expiring Item 3 */}
              <div className="flex items-center gap-3 p-2 border border-slate-100 bg-slate-50/50 rounded-xl opacity-75">
                <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-600 font-bold text-sm flex items-center justify-center shrink-0Name">
                  C
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">Cred UX Trainee</p>
                  <p className="text-[10px] text-slate-400">Portfolio required</p>
                </div>
                <div className="text-right text-[10px] text-slate-400 shrink-0">
                  3 days left
                </div>
              </div>
            </div>
          </div>

          {/* APPLICATION PROGRESS SUMMARY */}
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 shadow-sm">
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-3">
              Application Tracker
            </h3>
            
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {applications.filter(a => a.studentName === 'Arjun Mehta').length === 0 ? (
                <p className="text-[11px] text-slate-400 italic">No submitted applications yet.</p>
              ) : (
                applications
                  .filter(a => a.studentName === 'Arjun Mehta')
                  .map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                      <div>
                        <p className="font-bold text-slate-950 truncate max-w-[140px]">{app.jobTitle}</p>
                        <p className="text-[10px] text-slate-400">{app.company}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase ${
                        app.status === 'Shortlisted' ? 'bg-amber-100 text-amber-700' :
                        app.status === 'Interview Scheduled' ? 'bg-indigo-100 text-indigo-700' :
                        app.status === 'Offer Extended' ? 'bg-emerald-100 text-emerald-700 font-extrabold shadow-sm' :
                        app.status === 'Rejected' ? 'bg-rose-100 text-rose-700' :
                        'bg-slate-200 text-slate-700'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Bento Row 3: Opportunities Grid (Bento Header + List - col-span-12) */}
      <div className="col-span-12 bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-extrabold text-sm text-slate-800 tracking-tight uppercase tracking-wider">Latest Opportunities Panel</h3>
            <p className="text-xs text-slate-400 mt-0.5">Click any job cards below to view complete details in the Featured panel above.</p>
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold">
            Showing {filteredJobs.length} Positions
          </span>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs">
            No listings match current filtering criteria. Update filters above to reload.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {filteredJobs.map((job) => {
              const isSelected = job.id === selectedJobId;
              const saved = savedJobIds.includes(job.id);
              const applied = applications.find(app => app.jobId === job.id && app.studentName === 'Arjun Mehta');
              
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`p-4 border-2 rounded-2xl transition-all cursor-pointer relative flex flex-col justify-between h-44 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/20 shadow-md shadow-indigo-100/50'
                      : 'border-slate-100 bg-slate-50/40 hover:border-indigo-200 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[9px] font-extrabold text-slate-400 uppercase font-mono">
                        {job.id === 'google-step-intern' ? 'EXPIRING' : job.experience}
                      </p>
                      
                      {/* Badge Applied or Saved status */}
                      <div className="flex gap-1">
                        {applied && (
                          <span className="px-1.5 py-0.5 bg-green-100 border border-green-200 text-green-700 rounded text-[8px] font-bold">
                            APPLIED
                          </span>
                        )}
                        {saved && (
                          <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        )}
                      </div>
                    </div>

                    <h4 className="text-xs md:text-sm font-extrabold text-slate-900 group-hover:text-indigo-600 leading-tight truncate">
                      {job.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 mb-3 font-semibold">
                      {job.company} • {job.location.split(',')[0]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto border-t border-slate-100/80 pt-2 shrink-0">
                    <span className="text-[10px] font-bold text-slate-600 font-mono italic">
                      {job.salary}
                    </span>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedJobId(job.id);
                        if (!applied) setIsApplying(true);
                      }}
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                        applied
                          ? 'bg-slate-100 text-slate-500'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                    >
                      {applied ? 'View' : 'Apply'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* QUICK APPLY MODAL OVERLAY */}
      <AnimatePresence>
        {isApplying && selectedJob && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-lg p-6 relative shadow-2xl border border-slate-100 overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-2 bg-indigo-600 w-full"></div>
              
              <button 
                onClick={() => setIsApplying(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-lg font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100"
              >
                ✕
              </button>

              <div className="mb-6">
                <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-500 rounded text-[9px] font-mono font-bold tracking-widest uppercase block w-max mb-1">
                  University Placement Form
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  Apply for {selectedJob.title}
                </h3>
                <p className="text-xs text-indigo-600 font-bold">{selectedJob.company}</p>
              </div>

              {applySuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900">Application Submitted!</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Your candidate registration was recorded in the database. Selection metrics are active.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  
                  {/* Prefilled Cohorts Fields */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-widest block">Student Name</label>
                      <input
                        type="text"
                        readOnly
                        value={formData.name}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-widest block">University Email</label>
                      <input
                        type="email"
                        readOnly
                        value={formData.email}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-widest block">Registered Stream</label>
                      <input
                        type="text"
                        readOnly
                        value={formData.degree}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-widest block">Academic Year</label>
                      <input
                        type="text"
                        readOnly
                        value={formData.year}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Editable GPA Verification */}
                  <div>
                    <label className="text-[10px] text-slate-800 uppercase font-black tracking-widest block">Verify CGPA (Strict Transcript Match)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.gpa}
                      onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                    />
                    <p className="text-[9px] text-slate-400 mt-1">Applications with GPA scores differing from university sheets are immediately void.</p>
                  </div>

                  {/* Drag and drop resume container */}
                  <div>
                    <label className="text-[10px] text-slate-800 uppercase font-black tracking-widest block mb-1">Resume Upload (PDF Format, Max 5MB)</label>
                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:border-indigo-400 transition-colors bg-slate-50/50 cursor-pointer relative">
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <FileUp className="w-8 h-8 text-slate-400 mx-auto mb-1.5" />
                      {formData.resumeFileName ? (
                        <p className="text-xs font-black text-indigo-600 truncate">{formData.resumeFileName}</p>
                      ) : (
                        <>
                          <p className="text-xs font-bold text-slate-700">Drag or select your latest PDF resume</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">Formats approved: PDF only</p>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Error view */}
                  {formError && (
                    <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2 text-red-700 text-xs text-left">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Eligibility Terms check */}
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="agreed"
                      checked={formData.agreedToTerms}
                      onChange={(e) => setFormData({ ...formData, agreedToTerms: e.target.checked })}
                      className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                    />
                    <label htmlFor="agreed" className="text-[10px] text-slate-500 leading-tight select-none">
                      I declare that all entries in this form, including my CGPA and stream, match my college transcript. I recognize that any mismatch will result in disciplinary blacklist status.
                    </label>
                  </div>

                  {/* Action row */}
                  <div className="pt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setIsApplying(false)}
                      className="flex-1 py-3 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100 transition-all"
                    >
                      Submit Candidate Registry
                    </button>
                  </div>

                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
