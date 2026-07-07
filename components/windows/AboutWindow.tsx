'use client';

import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { User, GraduationCap, MapPin, Award, CheckSquare } from 'lucide-react';

export default function AboutWindow() {
  const { profile } = portfolioData;
  const [imageError, setImageError] = useState(false);
  const [scanActive, setScanActive] = useState(true);

  return (
    <div className="p-4 md:p-6 space-y-6 text-sm leading-relaxed text-retro-text/90">
      {/* Split Profile Console Layout */}
      <div className="flex flex-col md:flex-row gap-6 border border-retro-border p-4 bg-retro-panel-light relative overflow-hidden rounded">
        {/* Left Side: Large Portrait Scan Panel */}
        <div className="flex flex-col items-center shrink-0 w-full md:w-56">
          <div className="w-full h-80 border border-retro-accent/30 rounded bg-black/40 relative overflow-hidden group select-none flex items-center justify-center">
            {imageError ? (
              <div className="flex flex-col items-center justify-center p-4 text-center text-retro-text/30">
                <User size={64} className="text-retro-text/10 mb-3" />
                <span className="text-[10px] uppercase tracking-widest leading-normal">
                  NO_IMAGE_LOADED
                </span>
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src="/images/profile-portrait.png"
                alt={profile.name}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            )}
            
            {/* HUD / Scanning overlays */}
            {scanActive && (
              <>
                {/* Horizontal scan line bar */}
                <div className="photo-scan-line" />
                {/* Retro CRT Grid Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.03)_1px,transparent_1px)] bg-[size:100%_6px] pointer-events-none" />
              </>
            )}
            
            {/* Corner Bracket Elements */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-retro-accent/40" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-retro-accent/40" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-retro-accent/40" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-retro-accent/40" />

            {/* Bottom telemetry overlay */}
            <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-black/80 border border-retro-border rounded text-[8px] text-[#39ff14] font-mono uppercase tracking-widest pointer-events-none z-10">
              SYS_SCAN_OK
            </div>
            
            {/* Top scanning tag */}
            <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/80 border border-retro-border rounded text-[8px] text-retro-blue font-mono uppercase tracking-widest pointer-events-none z-10">
              ADK_4219
            </div>
          </div>

          {/* Controller toggle */}
          <button
            onClick={() => setScanActive(!scanActive)}
            className="w-full mt-2.5 py-1 px-3 border border-retro-border hover:border-retro-accent/40 bg-black/40 rounded text-[9px] uppercase tracking-wider text-retro-text/60 hover:text-white transition-all font-mono cursor-pointer"
          >
            Toggle HUD Overlay: {scanActive ? "ACTIVE" : "STANDBY"}
          </button>
        </div>

        {/* Right Side: Credentials & Bio details */}
        <div className="flex-1 flex flex-col justify-between space-y-5">
          {/* Header Info */}
          <div>
            <h2 className="text-lg md:text-xl font-bold text-white tracking-wide border-b border-retro-border pb-2 mb-2 flex items-center gap-2">
              <User size={18} className="text-retro-blue" />
              SYSTEM PROFILE : {profile.name.toUpperCase()}
            </h2>
            <p className="text-[#39ff14] text-xs font-bold tracking-wider leading-relaxed text-glow-green">
              &gt;&gt; {profile.tagline}
            </p>
          </div>

          {/* Primary stats parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-retro-border/20 bg-black/35 p-3 rounded">
            <div className="flex items-center gap-2.5">
              <MapPin size={16} className="text-retro-blue shrink-0" />
              <div>
                <span className="text-retro-text/40 block text-[9px] uppercase tracking-wider font-mono">Location Target</span>
                <span className="font-semibold text-white text-xs md:text-sm">{profile.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <GraduationCap size={16} className="text-retro-blue shrink-0" />
              <div>
                <span className="text-retro-text/40 block text-[9px] uppercase tracking-wider font-mono">Degree Stream</span>
                <span className="font-semibold text-white text-xs md:text-sm">{profile.education}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Award size={16} className="text-retro-blue shrink-0" />
              <div>
                <span className="text-retro-text/40 block text-[9px] uppercase tracking-wider font-mono">Academic CGPA</span>
                <span className="font-semibold text-retro-accent text-xs md:text-sm">{profile.cgpa}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <GraduationCap size={16} className="text-retro-blue shrink-0" />
              <div>
                <span className="text-retro-text/40 block text-[9px] uppercase tracking-wider font-mono">Affiliated Institute</span>
                <span className="font-semibold text-white text-xs md:text-sm truncate max-w-[200px]" title={profile.institute}>
                  ADGIPS, New Delhi
                </span>
              </div>
            </div>
          </div>

          {/* Quick HUD indicator details */}
          <div className="grid grid-cols-3 gap-2 text-[9px] font-mono text-retro-text/40 uppercase tracking-widest">
            <div className="border border-retro-border/30 px-2 py-1.5 bg-black/25 rounded flex items-center justify-between">
              <span>Status:</span>
              <span className="text-[#39ff14] font-bold">ONLINE</span>
            </div>
            <div className="border border-retro-border/30 px-2 py-1.5 bg-black/25 rounded flex items-center justify-between">
              <span>Cores:</span>
              <span className="text-white font-bold">CUDA_ON</span>
            </div>
            <div className="border border-retro-border/30 px-2 py-1.5 bg-black/25 rounded flex items-center justify-between">
              <span>Security:</span>
              <span className="text-retro-blue font-bold">ADMIN_P</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Summary */}
      <div className="space-y-2">
        <h3 className="text-xs uppercase text-retro-blue font-bold tracking-widest border-b border-retro-border pb-1">
          01 // Executive Summary
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-retro-text/80 font-mono">
          {profile.summary}
        </p>
      </div>

      {/* Focus Areas */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase text-retro-blue font-bold tracking-widest border-b border-retro-border pb-1">
          02 // Primary Research & Focus Areas
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {profile.focusAreas.map((area, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 px-3 py-2 bg-retro-panel-light border border-retro-border rounded hover:border-retro-blue/40 transition-colors duration-150 group"
            >
              <CheckSquare size={13} className="text-retro-accent group-hover:text-retro-blue transition-colors" />
              <span className="text-xs font-semibold text-white/90">{area}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
