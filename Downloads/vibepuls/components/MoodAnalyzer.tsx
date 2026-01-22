
import React, { useRef, useEffect, useState } from 'react';
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { UserMood } from '../types';

interface MoodAnalyzerProps {
  onMoodDetected: (mood: UserMood) => void;
  isActive: boolean;
  themeColor: string;
}

const MoodAnalyzer: React.FC<MoodAnalyzerProps> = ({ onMoodDetected, isActive, themeColor }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    async function setupCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsCapturing(true);
        }
      } catch (err) {
        console.error("Camera access denied", err);
      }
    }

    if (isActive) {
      setupCamera();
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;
    
    const interval = setInterval(analyzeFrame, 12000); 
    return () => clearInterval(interval);
  }, [isActive, isCapturing, isAnalyzing]);

  const analyzeFrame = async () => {
    if (!videoRef.current || !canvasRef.current || !isCapturing || isAnalyzing) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(videoRef.current, 0, 0, 320, 240);
    const base64Image = canvasRef.current.toDataURL('image/jpeg', 0.7).split(',')[1];

    setIsAnalyzing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: {
          parts: [
            { text: "Analyze the facial expression. Expert psychology. JSON format. Required fields: emotion (string), confidence (number 0-1), explanation (string poetic short), suggestedGenres (array of 3 strings), colorTheme (vibrant hex color for this aura)." },
            { inlineData: { mimeType: "image/jpeg", data: base64Image } }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              emotion: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              explanation: { type: Type.STRING },
              suggestedGenres: { type: Type.ARRAY, items: { type: Type.STRING } },
              colorTheme: { type: Type.STRING }
            },
            required: ["emotion", "confidence", "explanation", "suggestedGenres", "colorTheme"]
          }
        }
      });

      const jsonStr = response.text?.trim();
      if (jsonStr) {
        const result = JSON.parse(jsonStr);
        onMoodDetected(result);
      }
    } catch (err) {
      console.error("AI Mood analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="relative w-40 h-40 md:w-56 md:h-56 group">
      {/* Pulsing Aura Rings */}
      <div 
        className={`absolute inset-0 rounded-full transition-all duration-1000 ${isAnalyzing ? 'scale-110 opacity-40' : 'scale-100 opacity-20'}`}
        style={{ border: `4px solid ${themeColor}`, boxShadow: `0 0 30px ${themeColor}` }}
      />
      <div 
        className={`absolute inset-2 rounded-full border border-white/10 animate-spin-slow`}
        style={{ borderTopColor: themeColor }}
      />
      
      {/* Video Container */}
      <div className="absolute inset-3 rounded-full overflow-hidden bg-slate-900 border-2 border-white/10 z-10">
        <video 
          ref={videoRef} 
          autoPlay 
          muted 
          playsInline 
          className={`w-full h-full object-cover transition-all duration-1000 grayscale ${isAnalyzing ? 'scale-110 blur-[2px]' : 'scale-100'}`}
        />
        
        {/* Scanning Overlay */}
        {isAnalyzing && (
          <div className="absolute inset-0 bg-indigo-500/10 animate-pulse flex items-center justify-center">
             <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        )}
      </div>

      <canvas ref={canvasRef} width="320" height="240" className="hidden" />
      
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
        <span className="text-[9px] uppercase font-black tracking-[0.2em] text-white/80 whitespace-nowrap">
          {isAnalyzing ? 'Aura Syncing...' : 'Aura Stable'}
        </span>
      </div>
    </div>
  );
};

export default MoodAnalyzer;
