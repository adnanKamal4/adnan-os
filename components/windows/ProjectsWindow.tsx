'use client';

import React, { useState } from 'react';
import { portfolioData, Project } from '../../data/portfolioData';
import { Folder, FileCode, ArrowLeft, Cpu, Activity, TrendingUp, ShieldAlert, BarChart3, Database } from 'lucide-react';

export default function ProjectsWindow({ defaultSelectedProjectId }: { defaultSelectedProjectId?: string }) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(defaultSelectedProjectId || null);

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
  };

  const handleBack = () => {
    setSelectedProjectId(null);
  };

  const currentProject = portfolioData.projects.find(p => p.id === selectedProjectId);

  if (currentProject) {
    return (
      <div className="flex flex-col h-full bg-retro-panel relative">
        {/* Project Header Bar */}
        <div className="flex items-center gap-2 p-2 border-b border-retro-border bg-retro-panel-light text-xs">
          <button 
            onClick={handleBack}
            className="flex items-center gap-1 px-2 py-1 bg-black/40 border border-retro-border rounded hover:border-retro-blue text-retro-text hover:text-white transition-all"
          >
            <ArrowLeft size={12} />
            <span>BACK TO DIR</span>
          </button>
          <span className="text-retro-text/30">|</span>
          <span className="text-[#39ff14]/80 select-none">root/projects/{currentProject.name}</span>
        </div>

        {/* Project Interactive Consoles */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {/* Main summary header */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-black`} style={{ backgroundColor: currentProject.accentColor }}>
                {currentProject.type}
              </span>
              <h2 className="text-lg md:text-xl font-bold text-white tracking-wide">{currentProject.name}</h2>
            </div>
            <p className="text-xs text-[#39ff14] font-semibold tracking-wider mb-2">{currentProject.tagline}</p>
            <p className="text-xs md:text-sm text-retro-text/80">{currentProject.summary}</p>
          </div>

          {/* Console layout depending on the project type */}
          {currentProject.id === 'neuroscan' && <NeuroScanConsole project={currentProject} />}
          {currentProject.id === 'jobintel' && <JobIntelConsole project={currentProject} />}
          {currentProject.id === 'forecast' && <ForecastConsole project={currentProject} />}
          {currentProject.id === 'oncodetect' && <OncoDetectConsole project={currentProject} />}

          {/* Core Project Details */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase text-retro-blue font-bold tracking-widest border-b border-retro-border pb-1">
              PROJ // Technical Specifications & Details
            </h3>
            <ul className="list-none space-y-2 text-xs md:text-sm text-retro-text/80">
              {currentProject.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#39ff14] mt-1 select-none">&gt;&gt;</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Module */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase text-retro-blue font-bold tracking-widest border-b border-retro-border pb-1">
              SYS // Installed Libraries & Packages
            </h3>
            <div className="flex flex-wrap gap-2">
              {currentProject.tech.map((t, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-1 bg-black/40 border border-retro-border rounded text-xs font-semibold text-white/90 hover:border-retro-blue/50 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-base font-bold text-white tracking-wide border-b border-retro-border pb-2 flex items-center gap-2">
          <Folder size={18} className="text-retro-blue" />
          DIRECTORY: /ROOT/PROJECTS
        </h2>
        <p className="text-xs text-retro-text/50 mt-1 select-none uppercase tracking-wider">
          Click an executable file to launch the console module.
        </p>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {portfolioData.projects.map((project) => (
          <button
            key={project.id}
            onClick={() => handleSelectProject(project.id)}
            className="flex items-start gap-3 p-4 border border-retro-border bg-retro-panel-light hover:border-retro-blue hover:shadow-[0_0_10px_rgba(0,102,204,0.15)] transition-all duration-200 text-left rounded group"
          >
            {/* File Icon */}
            <div className="p-2 border border-retro-border rounded bg-black/30 group-hover:bg-retro-blue/10 group-hover:border-retro-blue/30 text-retro-text/60 group-hover:text-retro-blue transition-colors">
              <FileCode size={20} />
            </div>

            {/* Description */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-white font-bold text-sm tracking-wide truncate group-hover:text-retro-blue transition-colors">
                  {project.name}
                </span>
                <span className="text-[9px] uppercase px-1 border border-retro-border text-retro-text/40 rounded scale-90">
                  {project.type}
                </span>
              </div>
              <p className="text-[10px] text-[#39ff14]/80 font-medium truncate mb-1">
                {project.tagline}
              </p>
              <p className="text-xs text-retro-text/50 line-clamp-2 leading-relaxed">
                {project.summary}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   CONSOLE MODULES
   ========================================== */

function NeuroScanConsole({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 border border-red-500/20 bg-red-950/5 p-4 rounded-md">
      {/* MRI Simulator */}
      <div className="md:col-span-2 border border-red-500/30 bg-black/40 rounded flex flex-col overflow-hidden">
        <div className="bg-red-500/10 border-b border-red-500/30 px-3 py-1 flex items-center justify-between text-[10px] text-red-400 font-bold uppercase tracking-widest select-none">
          <span className="flex items-center gap-1">
            <Activity size={10} className="animate-pulse" />
            MRI_SCAN_GRAD_CAM
          </span>
          <span className="text-[9px] text-red-500/60 font-mono">REC_SYS_ON</span>
        </div>
        
        {/* Scanner Canvas Mock */}
        <div className="flex-1 h-44 flex items-center justify-center relative bg-[#050000] p-4 select-none">
          {/* Simulated Brain Cross-Section */}
          <div className="w-28 h-28 rounded-full border-2 border-dashed border-red-500/25 flex items-center justify-center relative animate-[spin_40s_linear_infinite]">
            <div className="absolute w-20 h-24 rounded-tl-[40px] rounded-br-[50px] rounded-tr-[50px] rounded-bl-[40px] border border-white/20 bg-[#120000]/60 flex items-center justify-center">
              {/* Grad CAM Hotspot */}
              <div className="absolute w-10 h-10 top-4 right-3 bg-red-600/50 rounded-full blur-md animate-ping" />
              <div className="absolute w-6 h-6 top-6 right-5 bg-yellow-500/60 rounded-full blur-sm" />
              <div className="w-12 h-14 border border-dashed border-red-500/40 rounded-full" />
            </div>
          </div>
          
          {/* Grid lines overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.03)_1px,transparent_1px)] bg-[size:10px_10px]" />
          
          {/* Corner telemetry */}
          <div className="absolute top-2 left-2 text-[8px] text-red-500/60 font-mono">
            AXIAL SLICE #87<br/>SCANNING: MENINGIOMA
          </div>
          <div className="absolute bottom-2 right-2 text-[8px] text-red-500/80 font-bold font-mono">
            STATIONARY: DENSE_121
          </div>
        </div>
      </div>

      {/* Model metrics console */}
      <div className="md:col-span-3 flex flex-col justify-between space-y-4">
        {/* Model Accuracy Comparison */}
        <div>
          <h4 className="text-[10px] uppercase text-red-400 font-bold tracking-widest mb-2 flex items-center gap-1 select-none">
            <Cpu size={12} />
            Accuracy Evaluation Suite
          </h4>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[10px] mb-1 font-semibold">
                <span className="text-white">Densenet121 (Selected)</span>
                <span className="text-[#39ff14]">87.2%</span>
              </div>
              <div className="h-2 bg-black/40 border border-red-500/20 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full glow-green" style={{ width: '87.2%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-retro-text/60">EfficientNetB3</span>
                <span>84.5%</span>
              </div>
              <div className="h-2 bg-black/40 border border-retro-border rounded-full overflow-hidden">
                <div className="h-full bg-red-700/60 rounded-full" style={{ width: '84.5%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-retro-text/60">ResNet50</span>
                <span>82.1%</span>
              </div>
              <div className="h-2 bg-black/40 border border-retro-border rounded-full overflow-hidden">
                <div className="h-full bg-red-800/40 rounded-full" style={{ width: '82.1%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Telemetry Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          {project.stats?.map((stat, idx) => (
            <div key={idx} className="border border-red-500/10 bg-black/30 p-2 rounded">
              <span className="text-retro-text/40 block uppercase text-[8px]">{stat.label}</span>
              <span className="font-semibold text-white mt-0.5 block">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function JobIntelConsole({ project }: { project: Project }) {
  const skillsData = [
    { name: "Python", pct: "91%" },
    { name: "MySQL / SQL", pct: "84%" },
    { name: "Machine Learning (Supervised)", pct: "78%" },
    { name: "Deep Learning (CNN/TL)", pct: "72%" },
    { name: "Data Analytics (Pandas/Power BI)", pct: "88%" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 border border-blue-500/20 bg-blue-950/5 p-4 rounded-md">
      {/* Skill distributions */}
      <div className="md:col-span-3 space-y-3">
        <h4 className="text-[10px] uppercase text-blue-400 font-bold tracking-widest flex items-center gap-1 select-none">
          <BarChart3 size={12} />
          NLP Phrase Extraction (Skill Demand)
        </h4>
        <div className="space-y-2">
          {skillsData.map((skill, idx) => (
            <div key={idx} className="text-xs">
              <div className="flex justify-between text-[10px] text-white/90 mb-1">
                <span>{skill.name}</span>
                <span className="text-blue-400 font-bold">{skill.pct}</span>
              </div>
              <div className="h-1.5 bg-black/40 border border-blue-500/20 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: skill.pct }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Database stats */}
      <div className="md:col-span-2 flex flex-col justify-between space-y-4">
        <div className="border border-blue-500/25 bg-black/40 p-3 rounded flex flex-col justify-center h-28 relative">
          <div className="absolute top-2 right-2">
            <Database size={14} className="text-blue-500/60 animate-pulse" />
          </div>
          <span className="text-[28px] font-bold text-white leading-none">1,000+</span>
          <span className="text-[9px] text-blue-400 uppercase tracking-widest font-semibold mt-1">Processed Job Records</span>
          <p className="text-[10px] text-retro-text/50 mt-1 leading-normal">
            Correlated languages, libraries, experience limits, and compensation.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px]">
          {project.stats?.map((stat, idx) => (
            <div key={idx} className="border border-blue-500/10 bg-black/30 p-2 rounded">
              <span className="text-retro-text/40 block uppercase text-[8px]">{stat.label}</span>
              <span className="font-semibold text-white mt-0.5 block truncate">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ForecastConsole({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 border border-amber-500/20 bg-amber-950/5 p-4 rounded-md">
      {/* Price Simulation SVG */}
      <div className="md:col-span-3 border border-amber-500/30 bg-black/40 rounded flex flex-col overflow-hidden">
        <div className="bg-amber-500/10 border-b border-amber-500/30 px-3 py-1 flex items-center justify-between text-[10px] text-amber-400 font-bold uppercase tracking-widest select-none">
          <span className="flex items-center gap-1">
            <TrendingUp size={10} />
            LSTM_MODEL_PREDICTION
          </span>
          <span className="text-[9px] text-amber-500/60">TS_WINDOW=60</span>
        </div>
        
        {/* Draw mock chart */}
        <div className="h-32 p-2 relative select-none">
          <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
            {/* Grid Lines */}
            <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(245,158,11,0.06)" strokeWidth="0.2" />
            <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(245,158,11,0.06)" strokeWidth="0.2" />
            <line x1="33" y1="0" x2="33" y2="30" stroke="rgba(245,158,11,0.06)" strokeWidth="0.2" />
            <line x1="66" y1="0" x2="66" y2="30" stroke="rgba(245,158,11,0.06)" strokeWidth="0.2" />
            
            {/* Historical Train Path */}
            <path 
              d="M 0 25 Q 10 20 20 22 T 40 18 T 60 12 T 75 14" 
              fill="none" 
              stroke="#8b92a5" 
              strokeWidth="0.8" 
            />
            {/* Predicted LSTM Path */}
            <path 
              d="M 75 14 Q 85 8 92 10 T 100 6" 
              fill="none" 
              stroke="#f59e0b" 
              strokeWidth="1.2" 
              strokeDasharray="1, 0.5" 
            />
            {/* Baseline Regression Path */}
            <path 
              d="M 75 14 L 100 12" 
              fill="none" 
              stroke="#b45309" 
              strokeWidth="0.8" 
            />
          </svg>
          
          <div className="absolute bottom-2 left-2 flex gap-4 text-[8px]">
            <span className="flex items-center gap-1 text-retro-text/50">
              <span className="inline-block w-2 h-0.5 bg-retro-text/60" /> HISTORICAL
            </span>
            <span className="flex items-center gap-1 text-amber-500">
              <span className="inline-block w-2 h-0.5 bg-amber-500" /> LSTM PREDICT
            </span>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="md:col-span-2 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <span className="text-[9px] uppercase tracking-widest text-amber-500 font-bold block select-none">Prediction Metrics</span>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between border-b border-amber-500/10 py-1">
              <span className="text-retro-text/60">LSTM Test RMSE</span>
              <span className="font-semibold text-white">0.0142</span>
            </div>
            <div className="flex justify-between border-b border-amber-500/10 py-1">
              <span className="text-retro-text/60">Linear Reg. RMSE</span>
              <span className="font-semibold text-[#ef4444]">0.0389</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-1 text-[10px]">
          {project.stats?.slice(2, 4).map((stat, idx) => (
            <div key={idx} className="border border-amber-500/10 bg-black/30 p-2 rounded">
              <span className="text-retro-text/40 block uppercase text-[8px]">{stat.label}</span>
              <span className="font-semibold text-white mt-0.5 block truncate">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OncoDetectConsole({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 border border-emerald-500/20 bg-emerald-950/5 p-4 rounded-md">
      {/* Confusion Matrix Table */}
      <div className="md:col-span-2 border border-emerald-500/30 bg-black/40 rounded flex flex-col overflow-hidden">
        <div className="bg-emerald-500/10 border-b border-emerald-500/30 px-3 py-1 flex items-center justify-between text-[10px] text-emerald-400 font-bold uppercase tracking-widest select-none">
          <span className="flex items-center gap-1">
            <ShieldAlert size={10} />
            CONFUSION_MATRIX
          </span>
          <span className="text-[9px] text-emerald-500/60 font-mono">RECALL_OPTIMIZED</span>
        </div>
        
        {/* Table drawing */}
        <div className="p-3 text-[10px] font-mono text-center flex-1 flex flex-col justify-center select-none">
          <div className="grid grid-cols-3 gap-1 mb-1 font-bold text-emerald-400 border-b border-emerald-500/20 pb-1">
            <div></div>
            <div>Malignant</div>
            <div>Benign</div>
          </div>
          
          <div className="grid grid-cols-3 gap-1 mb-1 items-center">
            <div className="font-bold text-left text-emerald-400">Pred M</div>
            <div className="bg-emerald-500/20 text-white font-bold p-1 rounded">208 (TP)</div>
            <div className="bg-black/40 text-retro-text/40 p-1 rounded">7 (FP)</div>
          </div>

          <div className="grid grid-cols-3 gap-1 items-center">
            <div className="font-bold text-left text-emerald-400">Pred B</div>
            <div className="bg-red-500/10 text-red-400 p-1 rounded">3 (FN)</div>
            <div className="bg-emerald-500/20 text-white font-bold p-1 rounded={true}">351 (TN)</div>
          </div>
        </div>
      </div>

      {/* Model telemetry details */}
      <div className="md:col-span-3 flex flex-col justify-between space-y-4">
        <div>
          <span className="text-[9px] uppercase tracking-widest text-emerald-500 font-bold block mb-2 select-none">Optimization Criteria</span>
          <p className="text-xs text-retro-text/80 leading-relaxed">
            Engineered the model to prioritize **Recall / Sensitivity** (minimizing False Negatives). In clinical breast cancer diagnostics, missing a malignant tumor (FN) carries far greater risk than a false positive.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px]">
          {project.stats?.map((stat, idx) => (
            <div key={idx} className="border border-emerald-500/10 bg-black/30 p-2 rounded">
              <span className="text-retro-text/40 block uppercase text-[8px]">{stat.label}</span>
              <span className="font-semibold text-white mt-0.5 block truncate">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
