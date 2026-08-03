import { useState } from 'react';
import useLenis from './hooks/useLenis';

// Floating Widgets
import CustomCursor from './components/CustomCursor';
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
import BirthdayCake from './sections/BirthdayCake';
import VideoMontage from './sections/VideoMontage';
import BirthdayFinale from './sections/BirthdayFinale';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [hasCutCake, setHasCutCake] = useState(false);

  // Enable Lenis Smooth Scroll
  useLenis();

  return (
    <>
      {/* 1. Loading screen bootloader */}
      <LoadingScreen onEnter={() => setHasEntered(true)} />

      {/* Main OS desktop interface */}
      {hasEntered && (
        <div className="relative min-h-screen w-full bg-[#0c0a0f] text-gray-200">
          
          {/* Global Floating Components */}
          <CustomCursor />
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

          <div id="cake-section">
            <BirthdayCake
              onCakeCut={() => {
                setHasCutCake(true);

                setTimeout(() => {
                  const montageSection = document.getElementById('montage-section');
                  if (!montageSection) return;
                  if (window.lenis) {
                    window.lenis.scrollTo(montageSection);
                  } else {
                    montageSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 200);
              }}
            />
          </div>

          <div id="montage-section">
            <VideoMontage isUnlocked={hasCutCake} autoPlayTrigger={hasCutCake ? 1 : 0} />
          </div>

          {/* Surprise climax at the end */}
          <BirthdayFinale />
          
        </div>
      )}
    </>
  );
}

export default App;
