import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCcw, Power } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(150);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setSpeed(150);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (!isGameOver) setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake((prev) => {
        const head = { x: prev[0].x + direction.x, y: prev[0].y + direction.y };

        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setIsGameOver(true);
          return prev;
        }

        if (prev.some((segment) => segment.x === head.x && segment.y === head.y)) {
          setIsGameOver(true);
          return prev;
        }

        const newSnake = [head, ...prev];

        if (head.x === food.x && head.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore > highScore) setHighScore(nextScore);
            return nextScore;
          });
          setFood(generateFood(newSnake));
          setSpeed(prevSpeed => Math.max(70, prevSpeed - 3));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [direction, food, isPaused, isGameOver, speed, highScore, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0); ctx.lineTo(i * cellSize, canvas.height); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize); ctx.lineTo(canvas.width, i * cellSize); ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(food.x * cellSize + 2, food.y * cellSize + 2, cellSize - 4, cellSize - 4);

    // Draw Snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00ffff' : 'rgba(0, 255, 255, 0.3)';
      ctx.shadowBlur = isHead ? 20 : 0;
      ctx.shadowColor = '#00ffff';
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
    });

    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex justify-between w-full max-w-[400px] mb-2 px-1">
        <div className="flex flex-col">
          <span className="font-pixel text-[8px] text-[var(--color-glitch-magenta)]">SCORE</span>
          <span className="font-pixel text-lg">{score.toString().padStart(5, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-pixel text-[8px] opacity-40">BEST_RUN</span>
          <span className="font-pixel text-lg text-[var(--color-glitch-cyan)]">{highScore.toString().padStart(5, '0')}</span>
        </div>
      </div>

      <div className="relative terminal-border p-2 bg-black overflow-hidden">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="block"
        />

        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center cursor-pointer z-50 overflow-hidden"
              onClick={() => setIsPaused(false)}
            >
              <motion.div
                animate={{ 
                  x: [0, -2, 2, -1, 1, 0],
                  filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(-90deg)", "hue-rotate(0deg)"]
                }}
                transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror" }}
                className="flex flex-col items-center"
              >
                <span className="font-pixel text-4xl md:text-5xl glitch-text text-[var(--color-glitch-cyan)] tracking-tighter" data-text="SYSTEM_IDLE">
                  SYSTEM_IDLE
                </span>
                <span className="mt-12 font-pixel text-[10px] md:text-xs uppercase tracking-[0.8em] text-[var(--color-glitch-cyan)] opacity-80 animate-pulse">
                  PRESS SPACE TO RESUME
                </span>
              </motion.div>

              {/* Decorative background glitches */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
                <div className="absolute top-1/4 left-0 w-full h-px bg-[var(--color-glitch-magenta)] animate-bounce" />
                <div className="absolute top-3/4 left-0 w-full h-px bg-[var(--color-glitch-cyan)] animate-bounce delay-75" />
              </div>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 bg-[rgba(255,0,255,0.1)] backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
            >
              <h2 className="font-pixel text-xl text-[var(--color-glitch-magenta)] glitch-text mb-6" data-text="FATAL_ERROR">FATAL_ERROR</h2>
              <p className="font-terminal text-2xl mb-8 uppercase text-white/80">Segment integrity failure.<br/>Session terminated.</p>
              
              <button
                onClick={resetGame}
                className="flex items-center gap-4 border-2 border-[var(--color-glitch-magenta)] px-8 py-4 font-pixel text-[10px] hover:bg-[var(--color-glitch-magenta)] hover:text-black transition-colors group"
              >
                <RefreshCcw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                RESTORE_LINK
              </button>
              
              <div className="mt-8 flex gap-2">
                <Power size={14} className="text-[var(--color-glitch-magenta)] animate-pulse" />
                <span className="font-terminal text-sm opacity-40 uppercase">Reboot sequence ready</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full max-w-[400px] flex justify-between px-2 opacity-20 font-pixel text-[6px]">
        <span>// AXIS_X_Y_CONTROL</span>
        <span>// BUF_SIZE_400K</span>
      </div>
    </div>
  );
}
