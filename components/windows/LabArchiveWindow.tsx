'use client';

import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { FolderGit2, FlaskConical, Code } from 'lucide-react';

export default function LabArchiveWindow() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-base font-bold text-white tracking-wide border-b border-retro-border pb-2 flex items-center gap-2">
          <FlaskConical size={18} className="text-retro-accent animate-pulse" />
          LAB ARCHIVES: /ROOT/LAB_ARCHIVE
        </h2>
        <p className="text-xs text-retro-text/50 mt-1 select-none uppercase tracking-wider">
          Experimental scripts, small utilities, and interactive research notebooks.
        </p>
      </div>

      <div className="space-y-4">
        {portfolioData.labArchive.map((lab, index) => (
          <div 
            key={index}
            className="border border-retro-border bg-retro-panel-light p-4 rounded hover:border-retro-accent/40 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-white font-bold text-sm tracking-wide group-hover:text-retro-accent transition-colors">
                <FolderGit2 size={16} className="text-retro-text/50 group-hover:text-retro-accent transition-colors" />
                <span>{lab.name}</span>
              </div>
              <span className="text-[9px] font-mono text-retro-accent/60 uppercase tracking-widest border border-retro-accent/20 px-1.5 py-0.5 rounded">
                LOG_OK
              </span>
            </div>

            <p className="text-xs md:text-sm text-retro-text/80 leading-relaxed mb-4">
              {lab.description}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-retro-text/60">
              <Code size={12} className="text-retro-text/40" />
              <span className="text-[10px] uppercase font-mono mr-1 select-none">Stack:</span>
              {lab.tech.map((t, idx) => (
                <span 
                  key={idx}
                  className="px-1.5 py-0.5 bg-black/40 border border-retro-border rounded text-[10px] text-white/90"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
