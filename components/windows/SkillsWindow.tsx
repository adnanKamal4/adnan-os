'use client';

import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Cpu, Terminal, Layout, Layers, HeartPulse, Sliders } from 'lucide-react';

export default function SkillsWindow() {
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'analytics' | 'ml' | 'dl' | 'nlp' | 'tools'>('all');

  const categories = [
    { id: 'languages', label: 'Languages', data: portfolioData.skills.languages, icon: <Terminal size={14} />, color: '#3b82f6' },
    { id: 'analytics', label: 'Analytics & DS', data: portfolioData.skills.analytics, icon: <Layout size={14} />, color: '#10b981' },
    { id: 'ml', label: 'Machine Learning', data: portfolioData.skills.machineLearning, icon: <Sliders size={14} />, color: '#f59e0b' },
    { id: 'dl', label: 'Deep Learning', data: portfolioData.skills.deepLearning, icon: <Cpu size={14} />, color: '#ef4444' },
    { id: 'nlp', label: 'AI & NLP & LLM', data: portfolioData.skills.nlpLlm, icon: <Layers size={14} />, color: '#a855f7' },
    { id: 'tools', label: 'BI & Tools', data: portfolioData.skills.tools, icon: <HeartPulse size={14} />, color: '#06b6d4' },
  ];

  // Helper to assign a fake/simulated metric strength to skills to make the console look responsive and detailed
  const getSkillWeight = (skill: string) => {
    // Return custom weights just to render progress bars
    const weights: Record<string, string> = {
      'Python': '92%', 'MySQL': '85%', 'C': '70%',
      'Pandas': '90%', 'NumPy': '88%', 'EDA': '92%', 'Data Cleaning': '90%', 'ETL concepts': '80%', 'Data Visualization': '85%',
      'Supervised Learning': '90%', 'Unsupervised Learning': '80%', 'Feature Engineering': '88%', 'Model Evaluation': '85%', 'Cross-validation': '85%', 'Logistic Regression': '88%',
      'TensorFlow': '85%', 'Keras': '88%', 'CNNs': '85%', 'Transfer Learning': '90%', 'DenseNet / ResNet / EfficientNet': '88%', 'LSTM': '82%',
      'NLP': '85%', 'NLTK': '82%', 'Hugging Face Transformers': '80%', 'Prompt Engineering': '92%', 'LLM evaluation workflows': '85%',
      'Power BI': '88%', 'Excel': '85%', 'Git / GitHub': '88%', 'FastAPI': '82%', 'Postman': '80%', 'VS Code': '90%'
    };
    return weights[skill] || '80%';
  };

  return (
    <div className="flex flex-col h-full bg-retro-panel text-sm text-retro-text/90">
      {/* Category Tabs */}
      <div className="flex items-center gap-1 p-2 border-b border-retro-border bg-retro-panel-light overflow-x-auto select-none shrink-0">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3 py-1 text-xs border rounded transition-all shrink-0 ${
            activeTab === 'all' 
              ? 'bg-[#151c30] text-white border-retro-blue' 
              : 'bg-transparent border-retro-border text-retro-text/60 hover:text-retro-text'
          }`}
        >
          ALL_MODULES
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id as any)}
            className={`px-3 py-1 text-xs border rounded transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === cat.id 
                ? 'bg-[#151c30] text-white border-retro-blue' 
                : 'bg-transparent border-retro-border text-retro-text/60 hover:text-retro-text'
            }`}
          >
            {cat.icon}
            <span>{cat.label.toUpperCase()}</span>
          </button>
        ))}
      </div>

      {/* Main Grid display */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <div>
          <h2 className="text-base font-bold text-white tracking-wide border-b border-retro-border pb-2 flex items-center gap-2 select-none">
            <Cpu size={18} className="text-retro-blue" />
            SYSTEM CORE HARDWARE: SKILLS.SYS
          </h2>
          <p className="text-xs text-retro-text/50 mt-1 select-none uppercase tracking-wider">
            Allocated memory blocks and compiler optimizations per skill module.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories
            .filter((cat) => activeTab === 'all' || activeTab === cat.id)
            .map((cat) => (
              <div 
                key={cat.id} 
                className="border border-retro-border bg-retro-panel-light p-4 rounded flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-retro-border pb-2 mb-3">
                  <div className="flex items-center gap-2 font-bold text-white text-xs tracking-wider">
                    <span className="p-1 rounded bg-black/40 text-retro-text/60" style={{ color: cat.color }}>
                      {cat.icon}
                    </span>
                    <span>{cat.label.toUpperCase()}</span>
                  </div>
                  <span className="text-[9px] font-mono text-retro-text/30">MOD_{cat.id.toUpperCase()}_LOADED</span>
                </div>

                <div className="space-y-3.5">
                  {cat.data.map((skill, idx) => {
                    const weight = getSkillWeight(skill);
                    return (
                      <div key={idx} className="text-xs">
                        <div className="flex justify-between mb-1 text-[11px] font-semibold text-white/90">
                          <span>{skill}</span>
                          <span style={{ color: cat.color }} className="font-bold">{weight}</span>
                        </div>
                        <div className="h-2 bg-black/40 border border-retro-border rounded-full overflow-hidden relative">
                          <div 
                            className="h-full rounded-full transition-all duration-500 ease-out" 
                            style={{ 
                              width: weight,
                              backgroundColor: cat.color,
                              boxShadow: `0 0 10px ${cat.color}40`
                            }} 
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
