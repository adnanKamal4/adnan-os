'use client';

import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { FileText, Award, BookOpen, Layers, Terminal, Play } from 'lucide-react';

interface ResearchWindowProps {
  onLaunchNeuroScan: () => void;
}

export default function ResearchWindow({ onLaunchNeuroScan }: ResearchWindowProps) {
  const { research } = portfolioData;
  const [activeSection, setActiveSection] = useState<'abstract' | 'architecture' | 'findings'>('abstract');

  return (
    <div className="flex flex-col md:flex-row h-full bg-retro-panel text-sm text-retro-text/90">
      {/* Paper Index Sidebar */}
      <div className="w-full md:w-56 border-b md:border-b-0 md:border-r border-retro-border bg-[#0f1118] shrink-0 select-none">
        <div className="p-3 border-b border-retro-border bg-retro-panel-light flex items-center gap-2">
          <BookOpen size={16} className="text-retro-blue" />
          <span className="font-bold text-xs uppercase tracking-wider text-white">DOCUMENT INDEX</span>
        </div>
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible">
          <button
            onClick={() => setActiveSection('abstract')}
            className={`w-full text-left px-4 py-2.5 text-xs border-r md:border-r-0 md:border-b border-retro-border shrink-0 md:shrink font-semibold transition-all ${
              activeSection === 'abstract' ? 'bg-[#151c30] text-white border-l-2 border-l-retro-blue' : 'text-retro-text/60 hover:text-white'
            }`}
          >
            01. ABSTRACT & JOURNAL
          </button>
          <button
            onClick={() => setActiveSection('architecture')}
            className={`w-full text-left px-4 py-2.5 text-xs border-r md:border-r-0 md:border-b border-retro-border shrink-0 md:shrink font-semibold transition-all ${
              activeSection === 'architecture' ? 'bg-[#151c30] text-white border-l-2 border-l-retro-blue' : 'text-retro-text/60 hover:text-white'
            }`}
          >
            02. MODEL ARCHITECTURE
          </button>
          <button
            onClick={() => setActiveSection('findings')}
            className={`w-full text-left px-4 py-2.5 text-xs border-r md:border-r-0 md:border-b border-retro-border shrink-0 md:shrink font-semibold transition-all ${
              activeSection === 'findings' ? 'bg-[#151c30] text-white border-l-2 border-l-retro-blue' : 'text-retro-text/60 hover:text-white'
            }`}
          >
            03. EMPIRICAL FINDINGS
          </button>
        </div>
        
        {/* Connection Widget */}
        <div className="hidden md:block p-4 m-3 border border-retro-blue/20 bg-retro-blue/5 rounded text-xs space-y-2">
          <span className="text-[10px] font-bold text-retro-blue uppercase tracking-widest block">Associated Executable</span>
          <p className="text-[10px] text-retro-text/60 leading-normal">
            This study forms the theoretical backbone of NeuroScan_AI.
          </p>
          <button
            onClick={onLaunchNeuroScan}
            className="w-full py-1.5 px-2 bg-retro-blue hover:bg-retro-blue/80 text-white font-bold rounded flex items-center justify-center gap-1.5 border border-retro-blue text-[10px] uppercase tracking-wider transition-colors duration-150"
          >
            <Play size={10} fill="white" />
            Launch NeuroScan_AI
          </button>
        </div>
      </div>

      {/* Academic Panel Reader */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {/* Journal Header Badge */}
        <div className="border border-retro-border p-4 bg-retro-panel-light relative rounded">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-[#39ff14] font-bold flex items-center gap-1">
                <Award size={12} />
                PEER-REVIEWED JOURNAL PUBLICATION
              </span>
              <h1 className="text-sm md:text-base font-bold text-white leading-snug font-sans">
                {research.title}
              </h1>
              <p className="text-[10px] text-retro-text/50 font-semibold font-mono">
                {research.journal} | {research.date}
              </p>
            </div>
            <FileText size={28} className="text-retro-text/30 shrink-0 hidden sm:block" />
          </div>
        </div>

        {/* Dynamic section rendering */}
        {activeSection === 'abstract' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-xs uppercase text-retro-blue font-bold tracking-widest border-b border-retro-border pb-1">
                01 // Summary Abstract
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-retro-text/80 font-mono">
                {research.summary}
              </p>
            </div>
            
            {/* Quick stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="border border-retro-border p-3 rounded bg-black/20 text-xs">
                <span className="text-retro-text/40 uppercase block text-[8px]">Publication Index</span>
                <span className="text-white font-semibold font-mono mt-0.5 block">IRJMETS - NOV 2025</span>
              </div>
              <div className="border border-retro-border p-3 rounded bg-black/20 text-xs">
                <span className="text-retro-text/40 uppercase block text-[8px]">Core Architecture</span>
                <span className="text-retro-accent font-semibold font-mono mt-0.5 block">DenseNet121 Transfer Learning</span>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'architecture' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-xs uppercase text-retro-blue font-bold tracking-widest border-b border-retro-border pb-1">
                02 // Deep Learning Pipeline & Model Architecture
              </h3>
              <p className="text-xs text-retro-text/70 mb-3">
                The pipeline utilizes pre-trained ImageNet feature extractors adapted for gray-scale medical slices.
              </p>
              
              <div className="border border-retro-border bg-black/40 p-4 rounded text-xs space-y-2.5">
                <span className="text-[10px] text-[#39ff14] font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Layers size={12} /> Layer Configurations
                </span>
                <div className="space-y-1 font-mono text-[11px] md:text-xs">
                  {research.architectureDetails.map((layer, idx) => (
                    <div key={idx} className="flex items-start gap-2 border-b border-retro-border/20 py-1.5 last:border-b-0">
                      <span className="text-retro-text/40 select-none">L{idx + 1}:</span>
                      <span className="text-white">{layer}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'findings' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-xs uppercase text-retro-blue font-bold tracking-widest border-b border-retro-border pb-1">
                03 // Comparative Analysis Findings
              </h3>
              <p className="text-xs text-retro-text/70">
                Empirical validation and cross-entropy checks demonstrate clear structural efficiency markers:
              </p>
              
              <ul className="list-none space-y-2 text-xs md:text-sm text-retro-text/80">
                {research.findings.map((finding, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#39ff14] mt-1 select-none">&gt;&gt;</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile Associate Link */}
            <div className="block md:hidden border border-retro-blue/20 bg-retro-blue/5 p-4 rounded text-xs space-y-2">
              <span className="text-[10px] font-bold text-retro-blue uppercase tracking-widest block">Associated Executable</span>
              <button
                onClick={onLaunchNeuroScan}
                className="w-full py-2 px-3 bg-retro-blue hover:bg-retro-blue/80 text-white font-bold rounded flex items-center justify-center gap-1.5 text-xs uppercase tracking-wider transition-colors duration-150"
              >
                <Play size={12} fill="white" />
                Launch NeuroScan_AI
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
