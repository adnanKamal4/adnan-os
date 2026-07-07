'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Terminal, Folder, Briefcase, FileText, Cpu, Mail, Globe, Menu, Shield } from 'lucide-react';

interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  icon: React.ReactNode;
}

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: string | null;
  onToggleMinimize: (id: string) => void;
  onOpenWindow: (id: string) => void;
}

export default function Taskbar({ windows, activeWindowId, onToggleMinimize, onOpenWindow }: TaskbarProps) {
  const [time, setTime] = useState("");
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const startMenuRef = useRef<HTMLDivElement>(null);

  // Update Clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTime(date.toTimeString().split(' ')[0]);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close Start Menu if clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target as Node)) {
        setStartMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const openProgram = (id: string) => {
    onOpenWindow(id);
    setStartMenuOpen(false);
  };

  const programs = [
    { id: 'about', label: 'About.exe', desc: 'System bio profile', icon: <Cpu size={14} className="text-retro-blue" /> },
    { id: 'projects', label: 'Projects/', desc: 'Source directory explorer', icon: <Folder size={14} className="text-yellow-500" /> },
    { id: 'experience', label: 'Experience.log', desc: 'Work history log file', icon: <Briefcase size={14} className="text-[#39ff14]" /> },
    { id: 'research', label: 'Research.paper', desc: 'Academic study viewer', icon: <FileText size={14} className="text-purple-400" /> },
    { id: 'skills', label: 'Skills.sys', desc: 'Core library metrics', icon: <Cpu size={14} className="text-cyan-400" /> },
    { id: 'terminal', label: 'Terminal.bat', desc: 'Interactive workstation command line', icon: <Terminal size={14} className="text-retro-accent" /> },
    { id: 'contact', label: 'Contact.bat', desc: 'Ping connection targets', icon: <Mail size={14} className="text-red-400" /> },
  ];

  return (
    <div className="h-10 w-full border-t border-retro-border bg-[#0b0c12] flex items-center justify-between px-2 text-xs select-none z-40 relative">
      {/* Start Button */}
      <div className="relative" ref={startMenuRef}>
        <button
          onClick={() => setStartMenuOpen(!startMenuOpen)}
          className={`flex items-center gap-1.5 px-3 py-1 border rounded text-xs font-bold font-mono tracking-wider transition-all cursor-pointer ${
            startMenuOpen 
              ? 'bg-[#151c30] text-white border-retro-blue glow-blue' 
              : 'bg-black/30 border-retro-border text-retro-text hover:border-retro-blue hover:text-white'
          }`}
        >
          <Menu size={14} className={startMenuOpen ? 'animate-spin' : ''} />
          <span>ADNAN_OS</span>
        </button>

        {/* Floating Start Menu */}
        {startMenuOpen && (
          <div className="absolute bottom-11 left-0 w-64 border border-retro-border bg-retro-panel rounded shadow-2xl overflow-hidden animate-[slideUp_0.15s_ease-out]">
            {/* Header branding */}
            <div className="bg-[#151c30] border-b border-retro-border p-3 flex items-center gap-2 select-none">
              <Shield size={16} className="text-retro-blue" />
              <div>
                <span className="font-bold text-[10px] text-white block uppercase tracking-widest leading-none">ADNAN_OS WORKSTATION</span>
                <span className="text-[8px] text-retro-text/40 block mt-0.5 uppercase">SECURE SHELL V2.0</span>
              </div>
            </div>

            {/* Menu List */}
            <div className="p-1.5 bg-[#090a0e]/40 max-h-72 overflow-y-auto">
              {programs.map((prog) => (
                <button
                  key={prog.id}
                  onClick={() => openProgram(prog.id)}
                  className="w-full text-left px-3 py-2 rounded flex items-center gap-3 hover:bg-retro-blue/15 hover:text-white transition-all group"
                >
                  <span className="p-1 border border-retro-border/40 rounded bg-black/30 group-hover:border-retro-blue/30 transition-colors">
                    {prog.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="font-bold text-xs block text-white/90 group-hover:text-retro-blue transition-colors">
                      {prog.label}
                    </span>
                    <span className="text-[9px] text-retro-text/40 block truncate">
                      {prog.desc}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-[#0b0c12] border-t border-retro-border p-2 text-center text-[8px] text-retro-text/30 uppercase tracking-widest">
              adnan_kamal_workstation_local
            </div>
          </div>
        )}
      </div>

      {/* Taskbar Windows Array */}
      <div className="flex-1 px-4 flex items-center gap-1.5 overflow-x-auto h-full scrollbar-none justify-start select-none">
        {windows
          .filter((w) => w.isOpen)
          .map((w) => {
            const isActive = activeWindowId === w.id;
            return (
              <button
                key={w.id}
                onClick={() => onToggleMinimize(w.id)}
                className={`flex items-center gap-1.5 px-3 py-1 border rounded max-w-[150px] truncate transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#151c30] text-white border-retro-blue glow-blue font-semibold'
                    : 'bg-[#0f1118]/60 border-retro-border text-retro-text/60 hover:border-retro-border/80 hover:text-retro-text'
                }`}
              >
                <span className="opacity-75 flex items-center justify-center shrink-0">{w.icon}</span>
                <span className="truncate text-[10px] tracking-wide uppercase font-mono">{w.title}</span>
              </button>
            );
          })}
      </div>

      {/* Clock Tray */}
      <div className="flex items-center gap-3 border-l border-retro-border/30 pl-3 h-full select-none text-[10px] font-mono text-retro-text/60">
        <span className="flex items-center gap-1 text-[9px] uppercase tracking-widest text-[#39ff14]/70 hidden sm:flex">
          <Globe size={11} className="animate-spin" style={{ animationDuration: '8s' }} />
          SECURE_CON
        </span>
        <div className="bg-[#07080b] border border-retro-border px-2 py-0.5 text-white font-bold tracking-wider rounded">
          {time}
        </div>
      </div>
    </div>
  );
}
