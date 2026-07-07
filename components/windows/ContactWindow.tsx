'use client';

import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Terminal, Mail, Github, Linkedin, Send, Check } from 'lucide-react';

export default function ContactWindow() {
  const { contacts } = portfolioData;
  const [outputLines, setOutputLines] = useState<string[]>([
    "ADNAN_OS COMMUNICATIONS SUITE [Version 2.0]",
    "Initializing contact daemon...",
    "System status: ONLINE",
    "Type an option or click a link below to execute."
  ]);
  const [isCopied, setIsCopied] = useState(false);

  const handleAction = (type: 'email' | 'github' | 'linkedin') => {
    let lines: string[] = [];
    if (type === 'email') {
      lines = [
        `> PING ${contacts.email} -t`,
        "Pinging smtp.gmail.com with 32 bytes of data:",
        `Reply from ${contacts.email}: bytes=32 time=45ms TTL=64`,
        `Reply from ${contacts.email}: bytes=32 time=42ms TTL=64`,
        "Ping statistics:",
        "    Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)",
        "Opening mail client..."
      ];
      setOutputLines(prev => [...prev, ...lines]);
      setTimeout(() => {
        window.open(`mailto:${contacts.email}`, '_blank');
      }, 1000);
    } else if (type === 'github') {
      lines = [
        `> PING ${contacts.github} -t`,
        "Pinging github.com with 32 bytes of data:",
        "Reply from 140.82.112.4: bytes=32 time=12ms TTL=64",
        "Reply from 140.82.112.4: bytes=32 time=10ms TTL=64",
        "Opening browser connection to github.com..."
      ];
      setOutputLines(prev => [...prev, ...lines]);
      setTimeout(() => {
        window.open(contacts.githubUrl, '_blank');
      }, 1000);
    } else if (type === 'linkedin') {
      lines = [
        `> PING ${contacts.linkedin} -t`,
        "Pinging linkedin.com with 32 bytes of data:",
        "Reply from 108.174.10.10: bytes=32 time=18ms TTL=64",
        "Reply from 108.174.10.10: bytes=32 time=15ms TTL=64",
        "Opening browser connection to linkedin.com..."
      ];
      setOutputLines(prev => [...prev, ...lines]);
      setTimeout(() => {
        window.open(contacts.linkedinUrl, '_blank');
      }, 1000);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contacts.email);
    setIsCopied(true);
    setOutputLines(prev => [...prev, `> COPY_EMAIL: ${contacts.email} copied to clipboard.`]);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0c0d12] text-sm text-[#39ff14]/90 font-mono">
      {/* Simulation Terminal Screen */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1 select-text">
        {outputLines.map((line, idx) => (
          <div key={idx} className={line.startsWith('>') ? 'text-white' : ''}>
            {line}
          </div>
        ))}
      </div>

      {/* Action panel */}
      <div className="border-t border-retro-border bg-retro-panel-light p-4 space-y-3 shrink-0">
        <span className="text-[10px] text-retro-text/40 uppercase tracking-widest font-mono select-none block">
          Executable Operations
        </span>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Email button */}
          <button
            onClick={() => handleAction('email')}
            className="flex items-center gap-2 px-3 py-2 bg-black/40 border border-retro-border rounded hover:border-[#39ff14] hover:bg-[#39ff14]/5 text-retro-text hover:text-white transition-all text-left"
          >
            <Mail size={16} className="text-[#39ff14]" />
            <div className="min-w-0">
              <span className="text-[10px] text-retro-text/40 block font-sans">EMAIL</span>
              <span className="text-xs truncate block">{contacts.email}</span>
            </div>
          </button>

          {/* GitHub button */}
          <button
            onClick={() => handleAction('github')}
            className="flex items-center gap-2 px-3 py-2 bg-black/40 border border-retro-border rounded hover:border-[#39ff14] hover:bg-[#39ff14]/5 text-retro-text hover:text-white transition-all text-left"
          >
            <Github size={16} className="text-[#39ff14]" />
            <div className="min-w-0">
              <span className="text-[10px] text-retro-text/40 block font-sans">GITHUB</span>
              <span className="text-xs truncate block">{contacts.github}</span>
            </div>
          </button>

          {/* LinkedIn button */}
          <button
            onClick={() => handleAction('linkedin')}
            className="flex items-center gap-2 px-3 py-2 bg-black/40 border border-retro-border rounded hover:border-[#39ff14] hover:bg-[#39ff14]/5 text-retro-text hover:text-white transition-all text-left"
          >
            <Linkedin size={16} className="text-[#39ff14]" />
            <div className="min-w-0">
              <span className="text-[10px] text-retro-text/40 block font-sans">LINKEDIN</span>
              <span className="text-xs truncate block">{contacts.linkedin}</span>
            </div>
          </button>
        </div>

        {/* Action Tray */}
        <div className="flex items-center justify-between pt-1 text-[10px] select-none text-retro-text/60">
          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-1.5 hover:text-white transition-colors py-1"
          >
            {isCopied ? <Check size={12} className="text-[#39ff14]" /> : <Send size={12} />}
            <span>COPY EMAIL TO CLIPBOARD</span>
          </button>
          <span>SECURE PROTOCOL V2</span>
        </div>
      </div>
    </div>
  );
}
