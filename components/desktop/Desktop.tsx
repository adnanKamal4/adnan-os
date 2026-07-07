'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Folder, Briefcase, FileText, Cpu, Terminal as TermIcon, 
  Mail, FlaskConical, HelpCircle, FileSignature, ArrowUpRight 
} from 'lucide-react';

import Window from '../windows/Window';
import AboutWindow from '../windows/AboutWindow';
import ProjectsWindow from '../windows/ProjectsWindow';
import ExperienceWindow from '../windows/ExperienceWindow';
import SkillsWindow from '../windows/SkillsWindow';
import ResearchWindow from '../windows/ResearchWindow';
import ContactWindow from '../windows/ContactWindow';
import TerminalWindow from '../windows/TerminalWindow';
import LabArchiveWindow from '../windows/LabArchiveWindow';
import SystemWidget from './SystemWidget';
import Taskbar from './Taskbar';
import { portfolioData } from '../../data/portfolioData';

interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  icon: React.ReactNode;
  defaultPosition: { x: number; y: number };
  width?: string;
  height?: string;
}

export default function Desktop() {
  const [windows, setWindows] = useState<WindowState[]>([
    { id: 'about', title: 'About.exe', isOpen: true, isMinimized: false, isMaximized: false, icon: <User size={14} />, defaultPosition: { x: 40, y: 30 }, width: 'w-full max-w-2xl', height: 'h-[500px]' },
    { id: 'projects', title: 'Projects/', isOpen: false, isMinimized: false, isMaximized: false, icon: <Folder size={14} />, defaultPosition: { x: 70, y: 50 }, width: 'w-full max-w-3xl', height: 'h-[560px]' },
    { id: 'experience', title: 'Experience.log', isOpen: false, isMinimized: false, isMaximized: false, icon: <Briefcase size={14} />, defaultPosition: { x: 100, y: 80 }, width: 'w-full max-w-3xl', height: 'h-[540px]' },
    { id: 'research', title: 'Research.paper', isOpen: false, isMinimized: false, isMaximized: false, icon: <FileText size={14} />, defaultPosition: { x: 130, y: 60 }, width: 'w-full max-w-3xl', height: 'h-[520px]' },
    { id: 'skills', title: 'Skills.sys', isOpen: false, isMinimized: false, isMaximized: false, icon: <Cpu size={14} />, defaultPosition: { x: 160, y: 90 }, width: 'w-full max-w-2xl', height: 'h-[480px]' },
    { id: 'resume', title: 'Resume.pdf', isOpen: false, isMinimized: false, isMaximized: false, icon: <FileSignature size={14} />, defaultPosition: { x: 80, y: 100 }, width: 'w-full max-w-xl', height: 'h-[480px]' },
    { id: 'terminal', title: 'Terminal.bat', isOpen: false, isMinimized: false, isMaximized: false, icon: <TermIcon size={14} />, defaultPosition: { x: 190, y: 120 }, width: 'w-full max-w-2xl', height: 'h-[400px]' },
    { id: 'contact', title: 'Contact.bat', isOpen: false, isMinimized: false, isMaximized: false, icon: <Mail size={14} />, defaultPosition: { x: 220, y: 140 }, width: 'w-full max-w-xl', height: 'h-[420px]' },
    { id: 'lab', title: 'Lab_Archive/', isOpen: false, isMinimized: false, isMaximized: false, icon: <FlaskConical size={14} />, defaultPosition: { x: 110, y: 120 }, width: 'w-full max-w-2xl', height: 'h-[460px]' },
    { id: 'origin', title: 'Origin.txt', isOpen: false, isMinimized: false, isMaximized: false, icon: <FileText size={14} />, defaultPosition: { x: 50, y: 150 }, width: 'w-full max-w-md', height: 'h-[360px]' }
  ]);

  const [activeWindowId, setActiveWindowId] = useState<string | null>('about');
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>(undefined);

  // Desktop Icons Configuration
  const desktopIcons = [
    { id: 'about', label: 'About.exe', icon: <User size={24} className="text-[#3b82f6]" />, type: 'app' },
    { id: 'projects', label: 'Projects/', icon: <Folder size={24} className="text-yellow-500" />, type: 'folder' },
    { id: 'experience', label: 'Experience.log', icon: <Briefcase size={24} className="text-[#39ff14]" />, type: 'log' },
    { id: 'research', label: 'Research.paper', icon: <FileText size={24} className="text-purple-400" />, type: 'paper' },
    { id: 'skills', label: 'Skills.sys', icon: <Cpu size={24} className="text-cyan-400" />, type: 'sys' },
    { id: 'resume', label: 'Resume.pdf', icon: <FileSignature size={24} className="text-pink-400" />, type: 'pdf' },
    { id: 'terminal', label: 'Terminal.bat', icon: <TermIcon size={24} className="text-[#39ff14]" />, type: 'terminal' },
    { id: 'contact', label: 'Contact.bat', icon: <Mail size={24} className="text-red-400" />, type: 'bat' },
    { id: 'lab', label: 'Lab_Archive/', icon: <FlaskConical size={24} className="text-emerald-400" />, type: 'folder' },
    { id: 'origin', label: 'Origin.txt', icon: <FileText size={24} className="text-amber-400" />, type: 'txt' },
    { id: 'hire', label: 'hire_me.sh', icon: <ArrowUpRight size={24} className="text-[#39ff14]" />, type: 'sh' }
  ];

  const handleOpenWindow = (id: string, projectId?: string) => {
    if (id === 'hire') {
      // hire_me.sh routes directly to contact
      handleOpenWindow('contact');
      return;
    }

    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isOpen: true, isMinimized: false };
      }
      return w;
    }));
    setActiveWindowId(id);
    if (projectId) {
      setSelectedProjectId(projectId);
    }
  };

  const handleCloseWindow = (id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) return { ...w, isOpen: false };
      return w;
    }));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const handleMinimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) return { ...w, isMinimized: true };
      return w;
    }));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const handleMaximizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) return { ...w, isMaximized: !w.isMaximized };
      return w;
    }));
  };

  const handleFocusWindow = (id: string) => {
    setActiveWindowId(id);
  };

  const handleToggleMinimizeFromTaskbar = (id: string) => {
    const win = windows.find(w => w.id === id);
    if (!win) return;

    if (win.isMinimized || activeWindowId !== id) {
      // Restore and focus
      setWindows(prev => prev.map(w => {
        if (w.id === id) return { ...w, isMinimized: false };
        return w;
      }));
      setActiveWindowId(id);
    } else {
      // Minimize
      handleMinimizeWindow(id);
    }
  };

  // Shortcut inside ResearchWindow to launch NeuroScan
  const handleLaunchNeuroScanFromResearch = () => {
    handleOpenWindow('projects', 'neuroscan');
  };

  return (
    <div className="flex-1 w-full flex flex-col relative bg-retro-bg overflow-hidden p-2 select-none h-[calc(100vh-40px)]">
      {/* Desktop Main Grid (Split into Icons Left, Center space, Widget Right) */}
      <div className="flex-1 flex gap-4 w-full h-full relative">
        {/* Left Side Icons Grid */}
        <div className="flex flex-col flex-wrap gap-4 h-full content-start justify-start w-28 md:w-32 shrink-0 z-10 select-none pt-2">
          {desktopIcons.map((icon) => (
            <button
              key={icon.id}
              onClick={() => handleOpenWindow(icon.id)}
              className="flex flex-col items-center justify-center p-1.5 w-20 hover:bg-white/5 border border-transparent hover:border-white/10 hover:shadow-[0_0_8px_rgba(255,255,255,0.05)] rounded group transition-all duration-150 text-center select-none"
            >
              {/* Icon Image Holder */}
              <div className="p-2 border border-transparent group-hover:border-retro-blue-glow group-hover:bg-retro-blue/10 rounded transition-all duration-150">
                {icon.icon}
              </div>
              
              {/* Text label */}
              <span className="text-[10px] md:text-xs font-mono text-white/80 group-hover:text-white mt-1 truncate max-w-full tracking-wide">
                {icon.label}
              </span>
            </button>
          ))}
        </div>

        {/* Center / Window Area Container */}
        <div className="flex-1 relative h-full z-20">
          <AnimatePresence>
            {/* 1. About Window */}
            {windows.find(w => w.id === 'about')?.isOpen && (
              <Window
                key="about-win"
                {...windows.find(w => w.id === 'about')!}
                isActive={activeWindowId === 'about'}
                onClose={() => handleCloseWindow('about')}
                onMinimize={() => handleMinimizeWindow('about')}
                onMaximize={() => handleMaximizeWindow('about')}
                onFocus={() => handleFocusWindow('about')}
              >
                <AboutWindow />
              </Window>
            )}

            {/* 2. Projects Window */}
            {windows.find(w => w.id === 'projects')?.isOpen && (
              <Window
                key="projects-win"
                {...windows.find(w => w.id === 'projects')!}
                isActive={activeWindowId === 'projects'}
                onClose={() => handleCloseWindow('projects')}
                onMinimize={() => handleMinimizeWindow('projects')}
                onMaximize={() => handleMaximizeWindow('projects')}
                onFocus={() => handleFocusWindow('projects')}
              >
                <ProjectsWindow 
                  defaultSelectedProjectId={selectedProjectId} 
                  key={selectedProjectId} /* Force re-mount if project id changes */
                />
              </Window>
            )}

            {/* 3. Experience Window */}
            {windows.find(w => w.id === 'experience')?.isOpen && (
              <Window
                key="experience-win"
                {...windows.find(w => w.id === 'experience')!}
                isActive={activeWindowId === 'experience'}
                onClose={() => handleCloseWindow('experience')}
                onMinimize={() => handleMinimizeWindow('experience')}
                onMaximize={() => handleMaximizeWindow('experience')}
                onFocus={() => handleFocusWindow('experience')}
              >
                <ExperienceWindow />
              </Window>
            )}

            {/* 4. Research Window */}
            {windows.find(w => w.id === 'research')?.isOpen && (
              <Window
                key="research-win"
                {...windows.find(w => w.id === 'research')!}
                isActive={activeWindowId === 'research'}
                onClose={() => handleCloseWindow('research')}
                onMinimize={() => handleMinimizeWindow('research')}
                onMaximize={() => handleMaximizeWindow('research')}
                onFocus={() => handleFocusWindow('research')}
              >
                <ResearchWindow onLaunchNeuroScan={handleLaunchNeuroScanFromResearch} />
              </Window>
            )}

            {/* 5. Skills Window */}
            {windows.find(w => w.id === 'skills')?.isOpen && (
              <Window
                key="skills-win"
                {...windows.find(w => w.id === 'skills')!}
                isActive={activeWindowId === 'skills'}
                onClose={() => handleCloseWindow('skills')}
                onMinimize={() => handleMinimizeWindow('skills')}
                onMaximize={() => handleMaximizeWindow('skills')}
                onFocus={() => handleFocusWindow('skills')}
              >
                <SkillsWindow />
              </Window>
            )}

            {/* 6. Resume PDF Window */}
            {windows.find(w => w.id === 'resume')?.isOpen && (
              <Window
                key="resume-win"
                {...windows.find(w => w.id === 'resume')!}
                isActive={activeWindowId === 'resume'}
                onClose={() => handleCloseWindow('resume')}
                onMinimize={() => handleMinimizeWindow('resume')}
                onMaximize={() => handleMaximizeWindow('resume')}
                onFocus={() => handleFocusWindow('resume')}
              >
                <div className="p-4 md:p-6 space-y-6 h-full flex flex-col bg-retro-panel text-xs text-retro-text/80 justify-between">
                  <div className="space-y-4">
                    <h2 className="text-base font-bold text-white tracking-wide border-b border-retro-border pb-2 flex items-center gap-2 select-none">
                      <FileSignature size={18} className="text-retro-blue" />
                      RESUME METADATA FILE: RESUME.PDF
                    </h2>
                    <p className="leading-relaxed font-mono">
                      PDF Document mounted successfully. This file describes Adnan Kamal&apos;s educational timeline, key machine learning projects, software tooling sets, and professional internships.
                    </p>
                    
                    <div className="border border-retro-border bg-black/40 p-4 rounded space-y-2 select-none font-mono text-[10px]">
                      <div className="flex justify-between border-b border-retro-border/20 pb-1.5">
                        <span className="text-retro-text/40">File Size:</span>
                        <span className="text-white">124 KB</span>
                      </div>
                      <div className="flex justify-between border-b border-retro-border/20 pb-1.5">
                        <span className="text-retro-text/40">Checksum MD5:</span>
                        <span className="text-white font-semibold">D83A92CE104F5E68C</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-retro-text/40">Target Format:</span>
                        <span className="text-retro-accent">Standard Recruiter PDF (A4)</span>
                      </div>
                    </div>
                  </div>

                  <div className="border border-retro-blue/20 bg-retro-blue/5 p-4 rounded text-center space-y-3">
                    <span className="text-[10px] font-bold text-retro-blue uppercase tracking-widest block select-none">Download Binary</span>
                    <p className="text-[10px] text-retro-text/50 max-w-sm mx-auto select-none">
                      To download or view the resume in a printable PDF format, click the command button below.
                    </p>
                    <a
                      href="/resume.pdf" /* Fallback to a local path which user can place */
                      download="Adnan_Kamal_Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex py-2 px-6 bg-retro-blue hover:bg-retro-blue/80 text-white font-bold rounded items-center gap-2 border border-retro-blue text-xs uppercase tracking-wider transition-colors duration-150 select-none"
                    >
                      <span>Download Resume.pdf</span>
                    </a>
                  </div>
                </div>
              </Window>
            )}

            {/* 7. Terminal Window */}
            {windows.find(w => w.id === 'terminal')?.isOpen && (
              <Window
                key="terminal-win"
                {...windows.find(w => w.id === 'terminal')!}
                isActive={activeWindowId === 'terminal'}
                onClose={() => handleCloseWindow('terminal')}
                onMinimize={() => handleMinimizeWindow('terminal')}
                onMaximize={() => handleMaximizeWindow('terminal')}
                onFocus={() => handleFocusWindow('terminal')}
              >
                <TerminalWindow onTriggerWindow={handleOpenWindow} />
              </Window>
            )}

            {/* 8. Contact Window */}
            {windows.find(w => w.id === 'contact')?.isOpen && (
              <Window
                key="contact-win"
                {...windows.find(w => w.id === 'contact')!}
                isActive={activeWindowId === 'contact'}
                onClose={() => handleCloseWindow('contact')}
                onMinimize={() => handleMinimizeWindow('contact')}
                onMaximize={() => handleMaximizeWindow('contact')}
                onFocus={() => handleFocusWindow('contact')}
              >
                <ContactWindow />
              </Window>
            )}

            {/* 9. Lab Window */}
            {windows.find(w => w.id === 'lab')?.isOpen && (
              <Window
                key="lab-win"
                {...windows.find(w => w.id === 'lab')!}
                isActive={activeWindowId === 'lab'}
                onClose={() => handleCloseWindow('lab')}
                onMinimize={() => handleMinimizeWindow('lab')}
                onMaximize={() => handleMaximizeWindow('lab')}
                onFocus={() => handleFocusWindow('lab')}
              >
                <LabArchiveWindow />
              </Window>
            )}

            {/* 10. Origin Window */}
            {windows.find(w => w.id === 'origin')?.isOpen && (
              <Window
                key="origin-win"
                {...windows.find(w => w.id === 'origin')!}
                isActive={activeWindowId === 'origin'}
                onClose={() => handleCloseWindow('origin')}
                onMinimize={() => handleMinimizeWindow('origin')}
                onMaximize={() => handleMaximizeWindow('origin')}
                onFocus={() => handleFocusWindow('origin')}
              >
                <div className="p-4 md:p-6 space-y-4 font-mono text-xs text-retro-text leading-relaxed select-text">
                  <span className="text-[10px] font-bold text-retro-blue uppercase tracking-widest block mb-2 select-none">
                    Origin Story / System Metadata
                  </span>
                  <div className="border-l-2 border-retro-blue/30 pl-3 py-1 space-y-2">
                    <p className="font-semibold text-white">System Node: Adnan Kamal Workstation</p>
                    <p>Designed as an interactive retro terminal OS portfolio reflecting an AI & Data Science background.</p>
                    <p>
                      Adnan is dedicated to developing applied machine learning tools, transfer learning architectures, and structured analytics dashboards. This interface acts as a personal portal demonstrating his engineering skills in full workstation environments.
                    </p>
                  </div>
                  <div className="border border-retro-border bg-black/40 p-3 rounded mt-4 text-[10px] text-retro-text/50 select-none">
                    COMPILE_DATE: 2026.07.07<br/>
                    CORE_FLAVOR: Next.js, Framer Motion, Tailwind CSS<br/>
                    TARGET_ENVIRONMENT: Recruiter Review Console
                  </div>
                </div>
              </Window>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side Widgets Sidebar */}
        <div className="hidden lg:block w-72 shrink-0 h-full overflow-y-auto space-y-4 pr-2 select-none z-10 pt-2">
          {/* Workstation specs / Hero Widget */}
          <div className="border border-retro-border bg-retro-panel-light p-3.5 rounded-md font-mono text-xs text-retro-text/80 space-y-2">
            <span className="text-[9px] uppercase tracking-widest text-[#39ff14] font-bold block select-none">Workstation Specs</span>
            <div className="space-y-1 text-[11px]">
              <div><span className="text-retro-text/40">NAME:</span> <span className="font-semibold text-white">Adnan Kamal</span></div>
              <div><span className="text-retro-text/40">ROLE:</span> <span className="text-[#39ff14]/80">AI & DS Undergraduate</span></div>
              <div><span className="text-retro-text/40">UNITS:</span> <span className="font-semibold text-white">4 Main Consoles, 2 Labs</span></div>
              <div><span className="text-retro-text/40">SYSTEM:</span> <span className="font-semibold text-white">ADNAN_OS v2.0</span></div>
            </div>
          </div>
          
          {/* OS Telemetry Monitor */}
          <SystemWidget />
        </div>
      </div>

      {/* Taskbar Integration */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        onToggleMinimize={handleToggleMinimizeFromTaskbar}
        onOpenWindow={handleOpenWindow}
      />
    </div>
  );
}
