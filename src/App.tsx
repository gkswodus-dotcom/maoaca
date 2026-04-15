/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import Intro from './components/Intro';
import MainPage from './components/MainPage';
import { Volume2, VolumeX } from 'lucide-react';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [hasBgmStarted, setHasBgmStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleTriggerBgm = () => {
    if (!hasBgmStarted) {
      setHasBgmStarted(true);
      if (!audioRef.current) {
        audioRef.current = new Audio('https://d7a.uk/34/masic.mp3');
        audioRef.current.loop = true;
        audioRef.current.muted = isMuted;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      }
    }
  };

  return (
    <>
      {/* Global BGM Toggle */}
      {hasBgmStarted && (
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="fixed top-6 right-6 z-[9999] p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-all border border-white/10 text-white"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      )}

      {showIntro ? (
        <Intro 
          onComplete={() => setShowIntro(false)} 
          onTriggerBgm={handleTriggerBgm}
        />
      ) : (
        <MainPage />
      )}
    </>
  );
}
