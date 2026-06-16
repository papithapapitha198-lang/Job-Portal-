import React, { useState } from 'react';
import { motion } from 'motion/react';
import { specSections } from '../specData';
import { FileText, BookOpen, UserCheck, Settings, Network, Layout, Database, Layers, Terminal, ShieldAlert, Cpu } from 'lucide-react';

interface SpecViewerProps {
  onClose?: () => void;
}

export default function SpecViewer({ onClose }: SpecViewerProps) {
  const [activeSectionId, setActiveSectionId] = useState(specSections[0].id);

  const getIcon = (id: string) => {
    switch (id) {
      case "problem-statement":
        return <FileText className="w-4 h-4" />;
      case "user-roles":
        return <UserCheck className="w-4 h-4" />;
      case "core-modules":
        return <Layers className="w-4 h-4" />;
      case "user-flows":
        return <Network className="w-4 h-4" />;
      case "wireframe-level":
        return <Layout className="w-4 h-4" />;
      case "database-schema":
        return <Database className="w-4 h-4" />;
      case "tech-stack":
        return <Cpu className="w-4 h-4" />;
      case "rest-api":
        return <Terminal className="w-4 h-4" />;
      case "security-exceptions":
        return <ShieldAlert className="w-4 h-4" />;
      case "future-roadmap":
        return <Settings className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  const currentSection = specSections.find(s => s.id === activeSectionId) || specSections[0];

  // Helper to parse dynamic lines of markdown style simple rendering
  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, idx) => {
      // Check for code blocks
      if (line.startsWith('```')) {
        return null; // Handle code blocks differently if grouped
      }
      
      // Headers
      if (line.startsWith('#### ')) {
        return <h4 key={idx} className="text-md font-bold text-slate-800 mt-5 mb-2">{line.replace('#### ', '')}</h4>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx} className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-1 mt-6 mb-3">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx} className="text-2xl font-black text-slate-900 mt-8 mb-4">{line.replace('## ', '')}</h2>;
      }

      // Check for bullet lists
      if (line.startsWith('* ') || line.startsWith('• ')) {
        const cleanContent = line.replace(/^[\*\•]\s+/, '');
        // simple bold parse
        const parts = cleanContent.split('**');
        return (
          <li key={idx} className="ml-5 list-disc text-slate-600 text-sm py-1">
            {parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="text-slate-900 font-semibold">{p}</strong> : p)}
          </li>
        );
      }

      // Check for list items like 1. 2.
      if (/^\d+\.\s+/.test(line)) {
        const cleanContent = line.replace(/^\d+\.\s+/, '');
        const parts = cleanContent.split('**');
        return (
          <li key={idx} className="ml-5 list-decimal text-slate-600 text-sm py-1">
            {parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="text-slate-900 font-semibold">{p}</strong> : p)}
          </li>
        );
      }

      // Check for nested lists (indented bullet)
      if (line.startsWith('  - ') || line.startsWith('   - ') || line.startsWith('  * ')) {
        const cleanContent = line.trim().replace(/^[\-\*]\s+/, '');
        const parts = cleanContent.split('**');
        return (
          <li key={idx} className="ml-10 list-[circle] text-slate-500 text-xs py-0.5">
            {parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="text-slate-800 font-semibold">{p}</strong> : p)}
          </li>
        );
      }

      // Check for diagrams
      if (line.includes('──') || line.includes('│') || line.includes('▼') || line.includes('├─')) {
        return <div key={idx} className="font-mono text-xs text-indigo-600 whitespace-pre py-0.5 leading-tight">{line}</div>;
      }

      // Check for table lines
      if (line.startsWith('|')) {
        // We will parse simple tables or display as a pre-block for safety. But we can parse nice markdown tables if desired.
        // Let's identify headers vs separators
        if (line.includes('---')) return null;
        const cols = line.split('|').map(c => c.trim()).filter((_, i) => i > 0 && i < line.split('|').length - 1);
        const isHeader = idx === 0 || text.split('\n')[idx + 1]?.includes('---');
        return (
          <div key={idx} className={`grid grid-cols-4 gap-2 px-3 py-2 text-xs ${isHeader ? 'bg-slate-100 font-bold border-b border-slate-300' : 'border-b border-slate-100 hover:bg-slate-50/50'}`}>
            {cols.map((col, cIdx) => {
              // replace html breaks with react line breaks
              const cleanCol = col.replace(/<br>/g, '\n');
              return (
                <div key={cIdx} className="whitespace-pre-line text-slate-700">
                  {cleanCol}
                </div>
              );
            })}
          </div>
        );
      }

      // Default paragraph
      if (line.trim() === '') return <div key={idx} className="h-2"></div>;
      
      const parts = line.split('**');
      return (
        <p key={idx} className="text-slate-600 text-sm leading-relaxed mb-3">
          {parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="text-slate-900 font-semibold">{p}</strong> : p)}
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col md:flex-row h-full w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-200">
      {/* Sidenav */}
      <div className="w-full md:w-64 bg-slate-900 shrink-0 flex flex-col border-r border-slate-800">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <span className="font-bold text-sm tracking-tight text-white uppercase">Product Strategy Spec</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {specSections.map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all text-left ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/30' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {getIcon(section.id)}
                <span>{section.title.split('. ')[1]}</span>
              </button>
            );
          })}
        </div>
        
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col gap-1.5 text-[10px] text-slate-500 font-mono">
          <p>AUTHOR: Senior Solutions Architect</p>
          <p>STAGE: APPROVED FOR IMPLEMENTATION</p>
          <p>REVISION: v2.4 (React 19 Core)</p>
        </div>
      </div>

      {/* Main Spec Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        <div className="h-14 border-b border-slate-200 flex items-center justify-between px-6 shrink-0 bg-white">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-600 rounded text-[9px] font-mono font-bold">RELEASE DRAFT</span>
            <span className="text-slate-400 text-xs">/</span>
            <span className="text-slate-800 text-xs font-bold font-mono">{currentSection.title}</span>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all"
            >
              Back to Job Portal
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="border-l-4 border-indigo-600 pl-4 py-1.5 bg-indigo-50/50 rounded-r-lg mb-8">
              <span className="text-[10px] text-indigo-600 uppercase font-bold tracking-widest block">Section Scope</span>
              <h1 className="text-2xl font-black text-slate-950 tracking-tight mt-0.5">
                {currentSection.title}
              </h1>
            </div>

            <div className="prose prose-slate prose-sm max-w-none text-slate-700 leading-relaxed font-sans">
              {/* If it's a code block page, we format it with special visual classes */}
              {currentSection.id === "rest-api" || currentSection.id === "database-schema" || currentSection.id === "user-flows" ? (
                <div className="space-y-4">
                  {/* Custom Markdown formatting logic */}
                  {renderMarkdown(currentSection.content)}
                </div>
              ) : (
                <div className="space-y-3">
                  {renderMarkdown(currentSection.content)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
