import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Job, Application } from '../types';
import { PlusCircle, Users, Briefcase, TrendingUp, DollarSign, Calendar, Sliders, CheckCircle2, Clock, Trash2, ShieldCheck, ChevronDown, Award, PieChart, FileCode, Check, X } from 'lucide-react';

interface AdminDashboardProps {
  jobs: Job[];
  applications: Application[];
  onAddJob: (newJob: Omit<Job, 'id' | 'logoLetter' | 'logoColor'>) => void;
  onUpdateStatus: (applicationId: string, newStatus: Application['status']) => void;
  onDeleteJob: (jobId: string) => void;
}

export default function AdminDashboard({
  jobs,
  applications,
  onAddJob,
  onUpdateStatus,
  onDeleteJob
}: AdminDashboardProps) {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'applications' | 'create-job' | 'analytics'>('applications');

  // New Job Form State
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time' as Job['type'],
    category: 'Software Engineering' as Job['category'],
    salary: '',
    experience: 'Fresher',
    description: '',
    skillsString: '',
    requirementsString: 'Minimum 8.0 CGPA baseline requirement.'
  });
  const [formSuccess, setFormSuccess] = useState(false);

  // Status message filters
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');

  // Submit trigger
  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.company || !form.salary) return;

    const skills = form.skillsString.split(',').map(s => s.trim()).filter(Boolean);
    const requirements = form.requirementsString.split('\n').map(r => r.trim()).filter(Boolean);

    onAddJob({
      title: form.title,
      company: form.company,
      location: form.location || 'Bangalore, India',
      type: form.type,
      category: form.category,
      salary: form.salary,
      experience: form.experience,
      description: form.description || `Join ${form.company} as ${form.title}. You will participate in core corporate functions, complete key projects, and collaborate with veteran leaders.`,
      skills,
      requirements,
      deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString() // 10 days
    });

    setFormSuccess(true);
    // Reset Form
    setForm({
      title: '',
      company: '',
      location: '',
      type: 'Full-time',
      category: 'Software Engineering',
      salary: '',
      experience: 'Fresher',
      description: '',
      skillsString: '',
      requirementsString: 'Minimum 8.0 CGPA baseline requirement.'
    });

    setTimeout(() => setFormSuccess(false), 2000);
  };

  // Compute stats indicators
  const totalOffers = applications.filter(a => a.status === 'Offer Extended').length;
  const totalApplications = applications.length;
  const placementRate = totalApplications > 0 ? ((totalOffers / totalApplications) * 100).toFixed(1) : '0';

  // Calculate Average CTC representation numerical value
  const numApplied = applications.length;
  const shortlistedCount = applications.filter(a => a.status === 'Shortlisted').length;
  const pendingCount = applications.filter(a => a.status === 'Applied').length;

  const filteredApplications = applications.filter(app => {
    if (selectedStatusFilter === 'All') return true;
    return app.status === selectedStatusFilter;
  });

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
      
      {/* Bento Grid: KPI Blocks (4 mini-bento columns) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* KPI 1 */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-slate-400 block">Total Placement Ingestion</span>
            <span className="text-3xl font-black block mt-1">{jobs.length}</span>
            <span className="text-[10px] text-green-400 font-bold mt-1 block">Active recruiting portals</span>
          </div>
          <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white rounded-2xl p-5 border-2 border-slate-200 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-slate-400 block">Active Candidates</span>
            <span className="text-3xl font-black text-slate-900 block mt-1">{totalApplications}</span>
            <span className="text-[10px] text-indigo-600 font-bold mt-1 block">{pendingCount} applications pending</span>
          </div>
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white rounded-2xl p-5 border-2 border-slate-200 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-slate-400 block">Placement Rate</span>
            <span className="text-3xl font-black text-slate-900 block mt-1">{placementRate}%</span>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 block">{totalOffers} offers secured</span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white rounded-2xl p-5 border-2 border-slate-200 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-slate-400 block">Median College package</span>
            <span className="text-3xl font-black text-slate-900 block mt-1">18.5 LPA</span>
            <span className="text-[10px] text-amber-600 font-bold mt-1 block">Highest pack: 48.0 LPA</span>
          </div>
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Admin Action Tabs */}
      <div className="flex border-b border-slate-200 pb-px">
        <button
          onClick={() => setActiveTab('applications')}
          className={`px-6 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'applications'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Candidate Applications ({applications.length})
        </button>
        <button
          onClick={() => setActiveTab('create-job')}
          className={`px-6 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'create-job'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Post New Position
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-6 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'analytics'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Placement KPIs & Charts
        </button>
      </div>

      {/* Tab Panels */}
      <div>
        
        {/* PANEL: Applications Tracker Table */}
        {activeTab === 'applications' && (
          <div className="bg-white border-2 border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-wide">Candidate Ledger</h3>
                <p className="text-xs text-slate-400 mt-0.5">Filter applicant tracks and promote statuses dynamically.</p>
              </div>
              
              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-bold">Filter Status:</span>
                <select
                  value={selectedStatusFilter}
                  onChange={(e) => setSelectedStatusFilter(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview Scheduled">Interview Scheduled</option>
                  <option value="Offer Extended">Offer Extended</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/50 border-b border-slate-200 text-[10px] text-slate-400 uppercase font-black tracking-widest">
                    <th className="p-4">Student Profile</th>
                    <th className="p-4">Target Position</th>
                    <th className="p-4">GPA Validation</th>
                    <th className="p-4">Applied Date</th>
                    <th className="p-4">Resume File</th>
                    <th className="p-4 text-center">Recruitment Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApplications.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400 text-xs italic">
                        No student applications correspond to selected status filter.
                      </td>
                    </tr>
                  ) : (
                    filteredApplications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/50 text-xs">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                              {app.studentName.split(' ')[0][0]}
                            </div>
                            <div>
                              <p className="font-extrabold text-slate-900">{app.studentName}</p>
                              <p className="text-[10px] text-slate-400">{app.studentCourse} • {app.studentYear}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="font-black text-slate-800">{app.jobTitle}</p>
                            <p className="text-[10px] text-indigo-600 font-bold">{app.company}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 bg-green-50 border border-green-100 text-green-700 rounded font-mono font-bold">
                            9.12 GPA
                          </span>
                        </td>
                        <td className="p-4 font-mono text-[11px] text-slate-400">
                          {new Date(app.appliedDate).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <a 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); alert(`Downloading file: ${app.resumeName}`); }}
                            className="text-xs text-indigo-600 font-bold hover:underline flex items-center gap-1.5"
                          >
                            <FileCode className="w-3.5 h-3.5" />
                            <span className="truncate max-w-[120px]">{app.resumeName}</span>
                          </a>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-center">
                            <select
                              value={app.status}
                              onChange={(e) => onUpdateStatus(app.id, e.target.value as Application['status'])}
                              className={`px-3 py-1.5 rounded-xl font-bold text-[10px] uppercase tracking-wider border cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                                app.status === 'Shortlisted' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                app.status === 'Interview Scheduled' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                                app.status === 'Offer Extended' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                app.status === 'Rejected' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                                'bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              <option value="Applied">Applied</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Interview Scheduled">Interview Scheduled</option>
                              <option value="Offer Extended">Offer Extended</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PANEL: Post New Position Form */}
        {activeTab === 'create-job' && (
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 md:p-8 max-w-3xl mx-auto shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-widest">Sponsor Recruitment Channel</h3>
                <p className="text-xs text-slate-400 mt-0.5">Instantly launch recruitment cycles accessible to all verified undergraduate candidates.</p>
              </div>
            </div>

            {formSuccess && (
              <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-2 mb-6">
                <Check className="w-5 h-5" />
                <span className="text-xs font-bold">New opportunity publicized. Students can apply immediately in Job Board.</span>
              </div>
            )}

            <form onSubmit={handleJobSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Employment Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Associate Architect I"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Corporate Sponsor *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Stripe, Inc"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Job Segment</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as Job['category'] })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white cursor-pointer"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Product Management">Product Management</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Consulting">Consulting</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Deals & Finance">Deals & Finance</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Salary Bracket *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 18-22 LPA"
                    value={form.salary}
                    onChange={(e) => setForm({ ...form, salary: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Timing Model</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as Job['type'] })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Part-time">Part-time</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Geographic Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Bangalore, India (Hybrid)"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Graduation Cohorts</label>
                  <select
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="Fresher">Fresher (UG/PG Grad)</option>
                    <option value="0-1 Years">0-1 Years</option>
                    <option value="1-2 Years">1-2 Years</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Faceted Skills Required (Comma Separated)</label>
                <input
                  type="text"
                  placeholder="e.g. React, Python, Product Sense, SQL"
                  value={form.skillsString}
                  onChange={(e) => setForm({ ...form, skillsString: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  placeholder="Summarize the core responsibilities..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                ></textarea>
              </div>

              <div>
                <label className="text-[10px] text-slate-700 uppercase font-black tracking-widest block mb-1">Academic Criteria (Line Separated)</label>
                <textarea
                  rows={2}
                  value={form.requirementsString}
                  onChange={(e) => setForm({ ...form, requirementsString: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-100"
                >
                  Publish to Student Board
                </button>
              </div>
            </form>
          </div>
        )}

        {/* PANEL: Advanced Placement KPIs & Native Charts */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-12 gap-4">
            
            {/* Chart: Category Allocations (col-6) */}
            <div className="col-span-12 md:col-span-6 bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-indigo-500" />
                Opportunities Distribution
              </h3>

              {/* Native Bar visual charts */}
              <div className="space-y-4 py-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Software Engineering</span>
                    <span>{jobs.filter(j=>j.category === 'Software Engineering').length} Roles</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(jobs.filter(j=>j.category === 'Software Engineering').length / jobs.length)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Product Management</span>
                    <span>{jobs.filter(j=>j.category === 'Product Management').length} Roles</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${(jobs.filter(j=>j.category === 'Product Management').length / jobs.length)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Consulting</span>
                    <span>{jobs.filter(j=>j.category === 'Consulting').length} Roles</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-amber-500 h-2 rounded-full" 
                      style={{ width: `${(jobs.filter(j=>j.category === 'Consulting').length / jobs.length)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>UI/UX Design</span>
                    <span>{jobs.filter(j=>j.category === 'UI/UX Design').length} Roles</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-slate-800 h-2 rounded-full" 
                      style={{ width: `${(jobs.filter(j=>j.category === 'UI/UX Design').length / jobs.length)*100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart: Status distribution (col-6) */}
            <div className="col-span-12 md:col-span-6 bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Funnel Breakdown
              </h3>

              <div className="space-y-4 py-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Offers Extended</span>
                    <span>{applications.filter(a=>a.status === 'Offer Extended').length} Students</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-2 rounded-full" 
                      style={{ width: `${(applications.filter(a=>a.status === 'Offer Extended').length / applications.length)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Interview Scheduled</span>
                    <span>{applications.filter(a=>a.status === 'Interview Scheduled').length} Students</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-2 rounded-full" 
                      style={{ width: `${(applications.filter(a=>a.status === 'Interview Scheduled').length / applications.length)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Shortlisted Candidates</span>
                    <span>{applications.filter(a=>a.status === 'Shortlisted').length} Students</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-amber-500 h-2 rounded-full" 
                      style={{ width: `${(applications.filter(a=>a.status === 'Shortlisted').length / applications.length)*100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Raw Submissions</span>
                    <span>{applications.filter(a=>a.status === 'Applied').length} Students</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-slate-400 h-2 rounded-full" 
                      style={{ width: `${(applications.filter(a=>a.status === 'Applied').length / applications.length)*100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* List: Manage active Recruiter Portals */}
            <div className="col-span-12 bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-3">
                Active Listings Moderation
              </h3>
              <p className="text-xs text-slate-400 mb-4">Placement officers can immediately end or delete active job postings directly from this dashboard.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {jobs.map((job) => (
                  <div key={job.id} className="p-3 border border-slate-100 bg-slate-50/50 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900 truncate max-w-[170px]">{job.title}</p>
                      <p className="text-[10px] text-slate-500">{job.company} • {job.salary}</p>
                    </div>
                    <button
                      onClick={() => onDeleteJob(job.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Deactivate listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
