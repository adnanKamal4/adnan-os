'use client';

import React, { useState, useRef, useEffect } from 'react';
import { portfolioData } from '../../data/portfolioData';

interface TerminalWindowProps {
  onTriggerWindow: (windowId: string, projectId?: string) => void;
}

export default function TerminalWindow({ onTriggerWindow }: TerminalWindowProps) {
  const [history, setHistory] = useState<string[]>([
    "ADNAN_OS CORE v2.0 Terminal Daemon Started.",
    "Type 'help' to view available commands.",
    ""
  ]);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    focusInput();
  }, []);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputValue.trim().toLowerCase();
    setHistory(prev => [...prev, `adnanks@adnan_os:~$ ${inputValue}`]);
    setInputValue("");

    if (!cmd) return;

    const parts = cmd.split(" ");
    const primary = parts[0];
    const argument = parts[1];

    let response: string[] = [];

    switch (primary) {
      case 'help':
        response = [
          "Available Commands:",
          "  help           Display this reference sheet",
          "  whoami         Display current session user",
          "  about          Print system profile bio",
          "  projects       List available software projects",
          "  open [id]      Open project console (neuroscan|jobintel|forecast|oncodetect)",
          "  experience     Print professional experience logs",
          "  skills         Print technical skills modules",
          "  research       Print publication metadata",
          "  resume         Launch resume document viewer",
          "  contact        Print social and contact info",
          "  clear          Flush terminal output history",
          "  sudo hire adnan   Initialize recruiting integration protocol"
        ];
        break;

      case 'whoami':
        response = [
          "Session User: Adnan Kamal",
          "Role: AI & Data Science Undergraduate",
          "Terminal Shell: ZSH / ADNAN_OS",
          "Security Level: SYSTEM_ADMIN"
        ];
        break;

      case 'about':
        response = [
          `Name: ${portfolioData.profile.name}`,
          `Role: ${portfolioData.profile.role}`,
          `Education: ${portfolioData.profile.education}`,
          `CGPA: ${portfolioData.profile.cgpa}`,
          `Summary: ${portfolioData.profile.summary}`
        ];
        break;

      case 'projects':
        response = [
          "Core Executables:",
          "  neuroscan      Brain Tumor MRI Classification & Explainability (Hero)",
          "  jobintel       Job Market Intelligence Platform",
          "  forecast       Stock Price Prediction LSTM Engine",
          "  oncodetect     Breast Cancer Wisconsin Diagnosis Pipeline",
          "",
          "Command Usage: open [neuroscan|jobintel|forecast|oncodetect]"
        ];
        break;

      case 'open':
        if (!argument) {
          response = ["Error: Argument expected. Try 'open neuroscan'."];
        } else if (['neuroscan', 'jobintel', 'forecast', 'oncodetect'].includes(argument)) {
          response = [`Launching project console for: ${argument}...`];
          setTimeout(() => {
            onTriggerWindow('projects', argument);
          }, 600);
        } else {
          response = [`Error: Project '${argument}' not found.`];
        }
        break;

      case 'experience':
        response = [
          "Experience Logs Mounted:",
          ...portfolioData.experience.map(exp => `  - ${exp.company} // ${exp.role} (${exp.period})`)
        ];
        break;

      case 'skills':
        response = [
          "Technical Stack Modules:",
          `  Languages: ${portfolioData.skills.languages.join(", ")}`,
          `  Data Science: ${portfolioData.skills.analytics.slice(0, 4).join(", ")}...`,
          `  Machine Learning: ${portfolioData.skills.machineLearning.slice(0, 3).join(", ")}...`,
          `  Deep Learning: ${portfolioData.skills.deepLearning.slice(0, 3).join(", ")}...`,
          `  Tools/BI: ${portfolioData.skills.tools.slice(0, 3).join(", ")}...`
        ];
        break;

      case 'research':
        response = [
          "Publication Record:",
          `  Title: ${portfolioData.research.title}`,
          `  Journal: ${portfolioData.research.journal}`,
          `  Date: ${portfolioData.research.date}`,
          "Type 'open research' or click the icon on the desktop to view the document panel."
        ];
        break;

      case 'resume':
        response = ["Loading resume pdf viewer..."];
        setTimeout(() => {
          onTriggerWindow('resume');
        }, 500);
        break;

      case 'contact':
        response = [
          "Contact Daemons:",
          `  Email: ${portfolioData.contacts.email}`,
          `  GitHub: ${portfolioData.contacts.github}`,
          `  LinkedIn: ${portfolioData.contacts.linkedin}`
        ];
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'sudo':
        if (parts[1] === 'hire' && parts[2] === 'adnan') {
          response = [
            "--------------------------------------------------",
            "ACCESS PROTOCOL: GRANTED.",
            "ADNAN_OS: Initializing recruiting sequence...",
            "Status: Recruiter-Friendly interface active.",
            "Opening communications bat file...",
            "--------------------------------------------------",
            "Welcome to the team! Email sent trigger active."
          ];
          setTimeout(() => {
            onTriggerWindow('contact');
          }, 800);
        } else {
          response = ["Permission denied: System admin access required."];
        }
        break;

      default:
        response = [`Command not found: '${primary}'. Type 'help' to review available commands.`];
    }

    setHistory(prev => [...prev, ...response, ""]);
  };

  return (
    <div 
      onClick={focusInput}
      className="flex-1 bg-[#090a0e] text-[#39ff14] font-mono text-xs p-4 flex flex-col overflow-y-auto cursor-text select-text"
      ref={containerRef}
    >
      <div className="flex-1 space-y-1.5">
        {history.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap leading-relaxed">
            {line}
          </div>
        ))}
      </div>

      {/* Input line */}
      <form onSubmit={handleCommandSubmit} className="flex items-center mt-3 border-t border-retro-border/20 pt-2 shrink-0">
        <span className="text-[#0088ff] font-bold mr-2">adnanks@adnan_os:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-[#39ff14] font-mono text-xs focus:ring-0 p-0"
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
        />
      </form>
    </div>
  );
}
