import { useState, useEffect } from 'react';
import useLenis from './hooks/useLenis';
import { triggerAchievement } from './components/AchievementSystem';

// Floating Widgets
import CustomCursor from './components/CustomCursor';
import AudioPlayer from './components/AudioPlayer';
import AchievementSystem from './components/AchievementSystem';
import Navbar from './components/Navbar';

// Page Sections
import LoadingScreen from './sections/LoadingScreen';
import Hero from './sections/Hero';
import Timeline from './sections/Timeline';
import GitHubParody from './sections/GitHubParody';
import MemoryGallery from './sections/MemoryGallery';
import MemoryCapsules from './sections/MemoryCapsules';
import SecretVault from './sections/SecretVault';
import BirthdayLetter from './sections/BirthdayLetter';
import VideoMontage from './sections/VideoMontage';
import BirthdayFinale from './sections/BirthdayFinale';

import confetti from 'canvas-confetti';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [typedKeys, setTypedKeys] = useState('');

  // Enable Lenis Smooth Scroll
  useLenis();

  // Easter Egg: Type "aesha" anywhere to trigger heart rain
  useEffect(() => {
    const handleKeyDown = (e) => {
      const char = e.key.toLowerCase();
      // Only capture alpha characters to avoid noise
      if (char.length === 1 && /[a-z]/.test(char)) {
        setTypedKeys(prev => {
          const next = (prev + char).slice(-5);
          if (next === 'aesha') {
            // Unlocks secret achievement
            triggerAchievement('secret-code');

            // Trigger beautiful cascade of heart confetti
            const duration = 5 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

            const randomInRange = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(() => {
              const timeLeft = animationEnd - Date.now();
              if (timeLeft <= 0) return clearInterval(interval);

              const particleCount = 40 * (timeLeft / duration);
              
              // Emit heart sprays from random side parameters
              confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#f472b6', '#ec4899', '#f43f5e']
              });
              confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#f472b6', '#ec4899', '#f43f5e']
              });
            }, 300);
          }
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* 1. Loading screen bootloader */}
      <LoadingScreen onEnter={() => setHasEntered(true)} />

      {/* Main OS desktop interface */}
      {hasEntered && (
        <div className="relative min-h-screen w-full bg-[#0c0a0f] text-gray-200">
          
          {/* Global Floating Components */}
          <CustomCursor />
          <AudioPlayer />
          <AchievementSystem />
          <Navbar />

          {/* Cinematic Sections */}
          <div id="hero-section">
            <Hero />
          </div>

          <div id="timeline-section">
            <Timeline />
          </div>

          <div id="github-section">
            <GitHubParody />
          </div>

          <div id="gallery-section">
            <MemoryGallery />
          </div>

          <div id="capsules-section">
            <MemoryCapsules />
          </div>

          <div id="vault-section">
            <SecretVault />
          </div>

          <div id="letter-section">
            <BirthdayLetter />
          </div>

          <div id="montage-section">
            <VideoMontage />
          </div>

          {/* Surprise climax at the end */}
          <BirthdayFinale />
          
        </div>
      )}
    </>
  );
}

export default App;
