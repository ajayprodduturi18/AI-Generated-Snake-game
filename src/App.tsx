/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Database, Cpu, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[var(--color-void)] text-[var(--color-glitch-cyan)] font-terminal relative overflow-hidden">
      {/* Visual Overlays */}
      <div className="scanline pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.05),transparent_70%)] pointer-events-none" />
      
      {/* Header / Nav */}
      <header className="h-16 border-b border-[var(--color-glitch-cyan)]/30 flex items-center justify-between px-6 bg-black/40 backdrop-blur-sm z-50">
        <div className="flex items-center gap-4">
          <Terminal size={24} className="text-[var(--color-glitch-magenta)]" />
          <h1 className="font-pixel text-xs tracking-tighter glitch-text" data-text="SIGNAL_LOST // NEURAL_GRID">
            SIGNAL_LOST // NEURAL_GRID
          </h1>
        </div>
        
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-[0.2em] opacity-60">
          <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[var(--color-glitch-cyan)] animate-pulse" /> UPLINK: STABLE</span>
          <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[var(--color-glitch-magenta)]" /> BUFFER: 98%</span>
        </div>

        <div className="flex items-center gap-4">
          <Database size={18} className="opacity-40" />
          <Cpu size={18} className="opacity-40" />
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row p-4 md:p-8 gap-8 overflow-y-auto z-10">
        {/* Left: The Grid (Snake) */}
        <section className="flex-1 flex flex-col items-center justify-center min-h-[500px]">
          <div className="relative">
            <div className="absolute -top-12 left-0 flex items-center gap-2">
              <span className="bg-[var(--color-glitch-magenta)] text-black font-pixel text-[8px] px-2 py-1">ACTIVE_PROCESS</span>
              <span className="text-[10px] opacity-40 font-mono tracking-widest">PID: 0x9f2a</span>
            </div>
            <SnakeGame />
          </div>
        </section>

        {/* Right: Modules */}
        <aside className="w-full lg:w-[400px] flex flex-col gap-6">
          {/* Status Module */}
          <div className="terminal-border p-4 bg-black/20 flex flex-col gap-2">
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-pixel text-[10px] text-[var(--color-glitch-magenta)]">SYS.REPORT</h2>
              <Activity size={14} className="animate-pulse" />
            </div>
            <p className="text-sm opacity-60 leading-relaxed">
              Neural oscillation confirmed. Grid sectors 1-400 initialized. 
              Data packets detected at random coordinates. 
              <span className="text-[var(--color-glitch-magenta)]"> CAUTION:</span> Segment collision results in total system wipe.
            </p>
          </div>

          {/* Audio Interface */}
          <div className="flex flex-col gap-2">
             <h2 className="font-pixel text-[8px] opacity-40 px-2 uppercase tracking-widest">VIBE.ENGINE</h2>
             <MusicPlayer />
          </div>

          {/* Nodes Activity */}
          <div className="terminal-border p-4 bg-black/40 border-l-4 border-l-[var(--color-glitch-magenta)]">
            <h2 className="font-pixel text-[10px] mb-4">NODES.CONNECTED</h2>
            <div className="space-y-4 font-terminal text-lg">
              {[
                { id: 'ROOT_SHELL', val: '99,402', status: 'SYNCHRONIZED' },
                { id: 'VOID_WALKER', val: '82,105', status: 'DEGRADED' },
                { id: 'NULL_POINTER', val: '45,660', status: 'OFFLINE' }
              ].map((node, i) => (
                <div key={i} className="flex justify-between items-end border-b border-[var(--color-glitch-cyan)]/10 pb-1">
                  <div className="flex flex-col">
                    <span className="text-xs opacity-40">{node.status}</span>
                    <span className={i === 0 ? "text-[var(--color-glitch-magenta)]" : ""}>{node.id}</span>
                  </div>
                  <span className="font-mono text-sm">{node.val}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Data */}
      <footer className="h-8 border-t border-[var(--color-glitch-cyan)]/10 flex items-center justify-between px-6 bg-black text-[10px] opacity-40 uppercase tracking-[0.3em]">
        <span>LOC: ASIA_EAST_1</span>
        <span className="animate-pulse">TRANSFERRING_DATA...</span>
        <span>AUTH: AJ_PROD_82</span>
      </footer>
    </div>
  );
}
