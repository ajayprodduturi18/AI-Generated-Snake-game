import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music2, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  { id: 1, title: 'CYBER_PULSE', artist: 'NEURAL_SYNTH', duration: '3:45', color: '#00ffff' },
  { id: 2, title: 'NEON_RIDE', artist: 'ARCADE_MIND', duration: '4:12', color: '#ff00ff' },
  { id: 3, title: 'DIGITAL_ECHO', artist: 'STATIC_GHOST', duration: '2:58', color: '#00ff00' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="terminal-border p-4 bg-black/40 flex flex-col gap-4 w-full">
      <div className="flex items-center gap-4">
        <div className="relative group">
          <motion.div 
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-2 border-[var(--color-glitch-cyan)] flex items-center justify-center bg-black"
          >
            <Music2 size={24} className="text-[var(--color-glitch-cyan)]" />
          </motion.div>
          <div className="absolute inset-0 border border-[var(--color-glitch-magenta)] -translate-x-1 translate-y-1 opacity-40 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform" />
        </div>
        
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-col"
            >
              <h3 className="font-pixel text-[10px] truncate text-[var(--color-glitch-cyan)] mb-1">
                {currentTrack.title}
              </h3>
              <p className="font-terminal text-sm opacity-40 truncate tracking-widest">
                BY: {currentTrack.artist}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-end gap-1">
          <Radio size={14} className={isPlaying ? "text-[var(--color-glitch-magenta)] animate-pulse" : "opacity-20"} />
          <span className="text-[8px] font-pixel text-white/20">LIVE</span>
        </div>
      </div>

      <div className="space-y-1">
        <div className="h-[2px] w-full bg-white/10 relative overflow-hidden">
          <motion.div 
            className="h-full bg-[var(--color-glitch-cyan)] shadow-[0_0_8px_rgba(0,255,255,0.8)]"
            animate={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between font-terminal text-xs opacity-40 tracking-tighter">
          <span>{Math.floor(progress / 20)}m {Math.floor((progress % 20) * 3)}s</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      <div className="flex justify-center items-center gap-6">
        <button 
          onClick={handlePrev}
          className="p-2 border border-[var(--color-glitch-cyan)]/20 hover:border-[var(--color-glitch-cyan)] text-[var(--color-glitch-cyan)] transition-colors"
        >
          <SkipBack size={18} />
        </button>
        
        <button
          onClick={togglePlay}
          className="w-12 h-12 border-2 border-[var(--color-glitch-magenta)] flex items-center justify-center hover:bg-[var(--color-glitch-magenta)] hover:text-black text-[var(--color-glitch-magenta)] transition-all"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
        </button>

        <button 
          onClick={handleNext}
          className="p-2 border border-[var(--color-glitch-cyan)]/20 hover:border-[var(--color-glitch-cyan)] text-[var(--color-glitch-cyan)] transition-colors"
        >
          <SkipForward size={18} />
        </button>
      </div>

      <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center opacity-20 font-pixel text-[6px]">
        <span>// STREAM_DECODE_01</span>
        <span>BR: 320KBPS</span>
      </div>
    </div>
  );
}
