'use client';

import React, { useState } from 'react';
import { portfolioData, Experience } from '../../data/portfolioData';
import { Briefcase, Calendar, ChevronRight, Image as ImageIcon, Users } from 'lucide-react';

export default function ExperienceWindow() {
  const [selectedRoleIndex, setSelectedRoleIndex] = useState<number>(0);
  const [imageError, setImageError] = useState(false);

  const activeRole = portfolioData.experience[selectedRoleIndex];

  return (
    <div className="flex flex-col md:flex-row h-full bg-retro-panel text-sm text-retro-text/90">
      {/* Sidebar Selector */}
      <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-retro-border bg-retro-panel-light flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible md:overflow-y-auto shrink-0 select-none">
        {portfolioData.experience.map((exp, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedRoleIndex(idx)}
            className={`w-full text-left px-4 py-3 border-r md:border-r-0 md:border-b border-retro-border transition-all duration-150 flex items-center justify-between gap-3 shrink-0 md:shrink ${
              selectedRoleIndex === idx 
                ? 'bg-[#151c30] text-white border-l-2 border-l-retro-blue' 
                : 'bg-transparent text-retro-text/60 hover:bg-black/15 hover:text-retro-text'
            }`}
          >
            <div className="min-w-0">
              <span className="text-xs font-bold block truncate">{exp.company}</span>
              <span className="text-[10px] opacity-60 block truncate mt-0.5">{exp.role}</span>
            </div>
            <ChevronRight size={14} className={`hidden md:block opacity-40 transition-transform ${selectedRoleIndex === idx ? 'translate-x-1 opacity-100 text-retro-blue' : ''}`} />
          </button>
        ))}
      </div>

      {/* Role Details Logger */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
        {/* Role Header */}
        <div className="border-b border-retro-border pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
            <h2 className="text-base md:text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <Briefcase size={18} className="text-retro-blue" />
              {activeRole.role}
            </h2>
            <span className="flex items-center gap-1 text-[10px] uppercase font-mono tracking-widest text-[#39ff14]/80">
              <Calendar size={12} />
              {activeRole.period}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-retro-blue bg-retro-blue/15 border border-retro-blue/20 px-2 py-0.5 rounded uppercase">
              {activeRole.company}
            </span>
            <span className="text-[9px] text-retro-text/30 font-mono">SYS_LOG_ENTRY #{selectedRoleIndex + 1}</span>
          </div>
        </div>

        {/* Role Summary */}
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase tracking-widest text-retro-text/40 block select-none">Summary / Context</span>
          <p className="text-xs md:text-sm text-retro-text/80 leading-relaxed font-mono">
            {activeRole.description}
          </p>
        </div>

        {/* Bullet Points */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-retro-text/40 block select-none">Action items & logs</span>
          <ul className="list-none space-y-2 text-xs md:text-sm text-retro-text/80">
            {activeRole.bulletPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#39ff14] mt-1 select-none">&gt;&gt;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Custom Section for Enactus VP (including photo container) */}
        {activeRole.company === 'Enactus ADGIPS' && (
          <div className="pt-4 border-t border-retro-border space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-retro-text/40 block select-none">
              Attachment // Leadership Media Log
            </span>
            <div className="flex flex-col sm:flex-row gap-4 border border-retro-border bg-black/30 p-3 rounded">
              {/* Photo Box */}
              <div className="w-full sm:w-36 h-36 border border-retro-border bg-[#07080b] rounded flex items-center justify-center relative overflow-hidden shrink-0 select-none">
                {imageError ? (
                  <div className="flex flex-col items-center justify-center p-3 text-center text-retro-text/30">
                    <Users size={32} className="text-retro-text/20 mb-2" />
                    <span className="text-[8px] uppercase tracking-widest leading-normal">
                      VP_LEADERSHIP<br/>IMAGE_FALLBACK
                    </span>
                  </div>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/images/enactus-vp.png"
                    alt="Adnan Kamal - Enactus VP"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                )}
                {/* Overlay Scanning Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,102,204,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />
                <div className="absolute bottom-1 right-1 px-1 bg-black/80 border border-retro-border rounded text-[7px] text-[#39ff14] font-mono uppercase tracking-widest">
                  IMG_V1
                </div>
              </div>

              {/* Box Description */}
              <div className="flex-1 flex flex-col justify-between py-1 text-xs">
                <div>
                  <h4 className="font-bold text-white text-sm mb-1 flex items-center gap-1.5">
                    <Users size={14} className="text-retro-blue" />
                    Enactus VP Executive Operations
                  </h4>
                  <p className="text-retro-text/60 leading-relaxed text-[11px]">
                    This module represents Adnan&apos;s leadership credentials directing outreach, community actions, and environmental micro-enterprises. Visual records include cross-functional collaborations with external stakeholders.
                  </p>
                </div>
                <div className="text-[9px] text-[#39ff14]/70 font-mono uppercase tracking-widest mt-3">
                  Verification Status: verified_by_institution_log
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
