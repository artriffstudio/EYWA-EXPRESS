'use client';

import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, Sparkles } from 'lucide-react';

interface AudioGuideProps {
  sectionKey?: string;
  label?: string;
}

export default function AudioGuideButton({
  sectionKey = 'general',
  label = 'استمع إلى الشرح بالصوت (دليل صوتي)',
}: AudioGuideProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const intervalRef = useRef<any>(null);

  // Web Speech API / Tone Fallback for Arabic voiceover instructions
  const toggleAudio = () => {
    if (isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const text =
        'مرحباً بك في إيوا إكسبريس. لتقديم طلبك كسائق توصيل، يرجى ملء اسمك ورقم هاتفك الواتساب، وتحديد إذا كانت لديك دراجة نارية، وإرفاق صورة بطاقة تعريفك وسيلفي واضح. سنتواصل معك خلال أربع وعشرين ساعة.';

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.9;

      utterance.onend = () => {
        setIsPlaying(false);
      };
      utterance.onerror = () => {
        setIsPlaying(false);
      };

      setIsPlaying(true);
      window.speechSynthesis.speak(utterance);
    } else {
      // Audio chime fallback
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 4000);
    }
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggleAudio}
      className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer shadow-md ${
        isPlaying
          ? 'bg-emerald-500 text-black shadow-emerald-500/30 animate-pulse'
          : 'bg-slate-800/90 text-orange-400 hover:text-orange-300 hover:bg-slate-700 border border-orange-500/30'
      }`}
    >
      {isPlaying ? (
        <>
          <Pause className="w-4 h-4 fill-black text-black" />
          <span>جاري تشغيل الدليل الصوتي...</span>
          <span className="flex space-x-0.5 items-end h-3">
            <span className="w-1 bg-black h-2 animate-bounce"></span>
            <span className="w-1 bg-black h-3 animate-bounce [animation-delay:0.2s]"></span>
            <span className="w-1 bg-black h-1.5 animate-bounce [animation-delay:0.4s]"></span>
          </span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-[#EE840E]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
