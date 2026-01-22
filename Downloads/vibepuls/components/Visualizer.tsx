
import React, { useRef, useEffect } from 'react';
import { UserMood } from '../types';

interface VisualizerProps {
  isPlaying: boolean;
  mood: UserMood | null;
}

const Visualizer: React.FC<VisualizerProps> = ({ isPlaying, mood }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };

    // Fix: Updated opacity type to string to match hex alpha suffix usage in calls (e.g., '44')
    const drawWave = (color: string, amplitude: number, frequency: number, speed: number, opacity: string) => {
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);

      for (let x = 0; x <= canvas.width; x += 10) {
        const y = Math.sin(x * frequency + offset * speed) * amplitude + canvas.height / 2;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(canvas.width, canvas.height);
      ctx.fillStyle = `${color}${opacity}`;
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const themeColor = mood?.colorTheme || '#4f46e5';
      const intensity = isPlaying ? 1.5 : 0.3;
      
      // Hintergrund-Glow
      const grad = ctx.createRadialGradient(
        canvas.width/2, canvas.height/2, 0,
        canvas.width/2, canvas.height/2, canvas.width/1.2
      );
      grad.addColorStop(0, `${themeColor}22`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Mehrere überlagerte Wellen für "Liquid" Effekt
      offset += 0.02 * intensity;
      
      // Fix: Line numbers 63, 64, 65 now match the updated drawWave signature
      drawWave(themeColor, 40 * intensity, 0.005, 1, '44');
      drawWave(themeColor, 30 * intensity, 0.008, -0.8, '33');
      drawWave(themeColor, 50 * intensity, 0.003, 0.5, '22');

      // Zentrales pulsierendes Element
      if (isPlaying) {
        const pulse = Math.sin(offset * 2) * 15 + 100;
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, pulse, 0, Math.PI * 2);
        ctx.shadowBlur = 30;
        ctx.shadowColor = themeColor;
        ctx.strokeStyle = `${themeColor}88`;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [isPlaying, mood]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default Visualizer;