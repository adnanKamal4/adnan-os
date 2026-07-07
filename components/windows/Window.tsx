'use client';

import React, { useRef } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Square, Shrink } from 'lucide-react';

interface WindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  isActive: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  defaultPosition?: { x: number; y: number };
  width?: string;
  height?: string;
}

export default function Window({
  title,
  isOpen,
  isMinimized,
  isMaximized,
  isActive,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  children,
  icon,
  defaultPosition = { x: 50, y: 50 },
  width = 'w-full max-w-2xl',
  height = 'h-[500px]'
}: WindowProps) {
  const constraintsRef = useRef(null);
  const dragControls = useDragControls();

  if (!isOpen || isMinimized) return null;

  return (
    <motion.div
      initial={isMaximized ? { x: 0, y: 0, scale: 1, opacity: 0 } : { x: defaultPosition.x, y: defaultPosition.y, scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      drag={!isMaximized}
      dragControls={dragControls}
      dragListener={false}
      dragElastic={0}
      dragMomentum={false}
      onPointerDown={onFocus}
      className={`absolute flex flex-col rounded border bg-retro-panel text-retro-text shadow-2xl overflow-hidden select-text ${
        isMaximized 
          ? 'left-0 top-0 w-full h-[calc(100vh-40px)] rounded-none border-b-0' 
          : `${width} ${height}`
      } ${
        isActive 
          ? 'border-retro-blue-glow glow-blue z-30' 
          : 'border-retro-border z-20'
      }`}
      style={{
        zIndex: isActive ? 30 : 20
      }}
    >
      {/* Title Bar */}
      <div 
        onDoubleClick={onMaximize}
        onPointerDown={(e) => {
          dragControls.start(e);
          onFocus();
        }}
        className={`window-drag-handle flex items-center justify-between px-3 py-1.5 border-b select-none cursor-move ${
          isActive 
            ? 'bg-[#151c30] border-retro-blue-glow text-white' 
            : 'bg-[#0f1118] border-retro-border text-retro-text/60'
        }`}
      >
        {/* Title & Icon */}
        <div className="flex items-center gap-2 text-xs md:text-sm font-semibold pointer-events-none">
          <span className="opacity-80 flex items-center justify-center">{icon}</span>
          <span className="truncate tracking-wider">{title}</span>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-1.5">
          {/* Minimize */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            title="Minimize"
            className="p-1 rounded bg-transparent hover:bg-white/10 text-retro-text hover:text-white transition-colors duration-150"
          >
            <Minus size={13} />
          </button>
          
          {/* Maximize / Demaximize */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMaximize();
            }}
            title={isMaximized ? 'Restore' : 'Maximize'}
            className="p-1 rounded bg-transparent hover:bg-white/10 text-retro-text hover:text-white transition-colors duration-150"
          >
            {isMaximized ? <Shrink size={13} /> : <Square size={11} />}
          </button>

          {/* Close */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            title="Close"
            className="p-1 rounded bg-transparent hover:bg-red-500/20 text-retro-text hover:text-red-400 transition-colors duration-150 ml-1 border border-transparent hover:border-red-500/30"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-retro-panel relative flex flex-col">
        {children}
      </div>

      {/* Window Status Bar */}
      <div className="flex items-center justify-between px-3 py-1 bg-[#0c0d12] border-t border-retro-border text-[9px] text-retro-text/40 select-none uppercase tracking-widest font-mono">
        <span>Status: Ready</span>
        <span>SYS_SECURE_LOCK_A1</span>
      </div>
    </motion.div>
  );
}
