'use client';

import React, { useEffect, useState } from 'react';
import { Cpu, Server, LineChart, Activity } from 'lucide-react';

export default function SystemWidget() {
  const [cpu, setCpu] = useState(24);
  const [ram, setRam] = useState(4.8);
  const [epoch, setEpoch] = useState(1);
  const [loss, setLoss] = useState(0.85);

  // Animate metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.round(20 + Math.random() * 25));
      setRam(parseFloat((4.7 + Math.random() * 0.3).toFixed(1)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Simulate ML training loss reduction
  useEffect(() => {
    const interval = setInterval(() => {
      setEpoch(prev => {
        const next = prev + 1 > 100 ? 1 : prev + 1;
        if (next === 1) setLoss(0.85);
        else setLoss(parseFloat((0.85 * Math.exp(-next * 0.05) + Math.random() * 0.02).toFixed(4)));
        return next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full border border-retro-border bg-retro-panel-light p-3 space-y-4 rounded-md font-mono select-none">
      {/* Title block */}
      <div className="flex items-center justify-between border-b border-retro-border pb-1.5">
        <span className="text-[10px] font-bold text-retro-blue uppercase tracking-widest flex items-center gap-1.5">
          <Activity size={12} className="animate-pulse text-[#39ff14]" />
          OS MONITOR DAEMON
        </span>
        <span className="text-[8px] text-[#39ff14] font-bold blink">ONLINE</span>
      </div>

      {/* Telemetry rows */}
      <div className="space-y-3">
        {/* CPU */}
        <div className="text-[10px] space-y-1">
          <div className="flex justify-between items-center text-retro-text/60">
            <span className="flex items-center gap-1">
              <Cpu size={11} /> CPU LOAD (ML Core)
            </span>
            <span className="text-white font-bold">{cpu}%</span>
          </div>
          <div className="h-1.5 bg-black/40 border border-retro-border rounded overflow-hidden">
            <div className="h-full bg-retro-blue" style={{ width: `${cpu}%` }} />
          </div>
        </div>

        {/* RAM */}
        <div className="text-[10px] space-y-1">
          <div className="flex justify-between items-center text-retro-text/60">
            <span className="flex items-center gap-1">
              <Server size={11} /> MEMORY BLOCK
            </span>
            <span className="text-white font-bold">{ram} GB / 8.0 GB</span>
          </div>
          <div className="h-1.5 bg-black/40 border border-retro-border rounded overflow-hidden">
            <div className="h-full bg-retro-blue" style={{ width: `${(ram / 8) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Loss convergence graph */}
      <div className="border border-retro-border bg-black/30 p-2 rounded text-[10px] space-y-1.5">
        <span className="flex items-center gap-1 text-retro-text/60 font-semibold uppercase text-[9px]">
          <LineChart size={11} />
          Loss Convergence (Train)
        </span>
        
        {/* Graph display */}
        <div className="h-12 relative flex items-center justify-center border-b border-l border-retro-border/30">
          {/* Simulated Graph Curve */}
          <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
            <path 
              d="M 0 18 Q 10 12 20 8 T 40 4 T 60 2.5 T 80 2 T 100 1.8" 
              fill="none" 
              stroke="#39ff14" 
              strokeWidth="0.8" 
              className="glow-green"
            />
          </svg>
          <div className="absolute top-1 right-1 text-[8px] text-[#39ff14]/70">
            EPOCH: {epoch}/100
          </div>
          <div className="absolute bottom-1 left-1 text-[8px] text-[#39ff14]/70">
            LOSS: {loss}
          </div>
        </div>
      </div>

      {/* Mini info indicators */}
      <div className="grid grid-cols-2 gap-1.5 text-[8px] text-retro-text/40 font-mono uppercase tracking-wider">
        <div className="border border-retro-border/20 px-1.5 py-1 bg-black/10">
          CUDA VERSION: 12.1
        </div>
        <div className="border border-retro-border/20 px-1.5 py-1 bg-black/10">
          GPU TEMP: 68&deg;C
        </div>
      </div>
    </div>
  );
}
