import { useState, useEffect } from 'react';
import { Award, CheckCircle, ShieldAlert, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playAchievement } from '../utils/sound';

export const ACHIEVEMENTS = {
  'secret-code': {
    id: 'secret-code',
    title: 'Heart Rainfall',
    desc: 'You typed "aesha" on your keyboard!',
    icon: '💖'
  },
  'cursor-double': {
    id: 'cursor-double',
    title: 'Bubble Extravaganza',
    desc: 'Double-clicked on empty space to burst bubbles.',
    icon: '🫧'
  },
  'github-bugs': {
    id: 'github-bugs',
    title: 'Flawless Human',
    desc: 'Inspected bugs and found that Aesha is 100% perfect.',
    icon: '🛡️'
  },
  'shinchan-wiggle': {
    id: 'shinchan-wiggle',
    title: 'Shinchan Wiggle Dance',
    desc: 'Clicked Shinchan sticker to trigger his wiggle dance.',
    icon: '👦'
  },
  'card-backflip': {
    id: 'card-backflip',
    title: 'Timeline gymnast',
    desc: 'Flipped the "Became Best Friends" timeline card.',
    icon: '🤸'
  },
  'sound-wave': {
    id: 'sound-wave',
    title: 'Music Conductor',
    desc: 'Cycled through audio synth visualizer wave multiple times.',
    icon: '🎵'
  },
  'capsule-shake': {
    id: 'capsule-shake',
    title: 'Curiosity Confirmed',
    desc: 'Shook a memory capsule to uncover a hidden sticker.',
    icon: '🐻'
  },
  'time-travel': {
    id: 'time-travel',
    title: 'Time Traveler',
    desc: 'Bypassed the quiz vault using a birthday code.',
    icon: '⏳'
  },
  'vault-clicker': {
    id: 'vault-clicker',
    title: 'Expert Lockpicker',
    desc: 'Double-clicked the vault lock to extract hints.',
    icon: '🔓'
  },
  'midnight-wish': {
    id: 'midnight-wish',
    title: 'Midnight Starlight',
    desc: 'Switched themes or scrolled to finale in dark mode.',
    icon: '✨'
  }
};

export function AchievementSystem() {
  const [unlocked, setUnlocked] = useState({});
  const [notification, setNotification] = useState(null);
  const [showProgressPanel, setShowProgressPanel] = useState(false);

  // Load from localstorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('aesha_os_achievements');
      if (saved) {
        setUnlocked(JSON.parse(saved));
      }
    } catch (e) {}
  }, []);

  // Listen to global trigger event
  useEffect(() => {
    const handleUnlock = (e) => {
      const { id } = e.detail;
      const config = ACHIEVEMENTS[id];
      if (!config) return;

      setUnlocked(prev => {
        // If already unlocked, do nothing
        if (prev[id]) return prev;

        const updated = { ...prev, [id]: Date.now() };
        localStorage.setItem('aesha_os_achievements', JSON.stringify(updated));

        // Trigger premium celebrations
        playAchievement();
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.2, x: 0.85 },
          colors: ['#f472b6', '#a855f7', '#38bdf8', '#fbbf24']
        });

        // Show macOS alert toast
        setNotification({
          id,
          title: config.title,
          desc: config.desc,
          icon: config.icon
        });

        // Hide notification after 4.5s
        setTimeout(() => {
          setNotification(null);
        }, 4500);

        return updated;
      });
    };

    window.addEventListener('unlock-achievement', handleUnlock);
    return () => {
      window.removeEventListener('unlock-achievement', handleUnlock);
    };
  }, []);

  const totalCount = Object.keys(ACHIEVEMENTS).length;
  const unlockedCount = Object.keys(unlocked).length;

  return (
    <>
      {/* macOS Alert Notification */}
      {notification && (
        <div className="fixed top-6 right-4 left-4 md:left-auto md:right-6 md:w-[320px] z-[300] glass-premium border-purple-500/30 rounded-2xl shadow-2xl p-4 flex gap-3 animate-[slideIn_0.5s_cubic-bezier(0.16,1,0.3,1)]">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-xl shrink-0 border border-purple-500/20">
            {notification.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase font-bold tracking-widest text-purple-400 font-heading">Achievement Unlocked</p>
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 animate-spin-slow" />
            </div>
            <p className="text-sm font-semibold text-white mt-0.5 font-heading">{notification.title}</p>
            <p className="text-xs text-gray-400 mt-1">{notification.desc}</p>
          </div>
        </div>
      )}

      {/* Floating Status Button */}
      <button
        onClick={() => setShowProgressPanel(!showProgressPanel)}
        className="fixed bottom-20 right-4 md:bottom-6 md:right-28 z-[200] flex items-center gap-2 px-3.5 py-2.5 md:px-4 glass-premium border-pink-500/20 rounded-full hover:scale-105 active:scale-95 transition-all text-xs font-semibold text-white shadow-xl hover:border-pink-500/40"
      >
        <Award className="w-4 h-4 text-pink-400 animate-pulse" />
        <span>OS Status: {unlockedCount}/{totalCount} Achievements</span>
      </button>

      {/* Achievement Dashboard Overlay */}
      {showProgressPanel && (
        <div className="fixed inset-0 z-[250] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-premium border-white/10 rounded-3xl p-6 shadow-2xl relative animate-[scaleIn_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold font-heading text-white">Aesha OS Achievements</h3>
                <p className="text-xs text-gray-400 mt-1">Unlock hidden Easter Eggs across the OS</p>
              </div>
              <button
                onClick={() => setShowProgressPanel(false)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs font-semibold mb-2 text-gray-300">
                <span>Compilation Progress</span>
                <span className="text-pink-400">{Math.round((unlockedCount / totalCount) * 100)}% Complete</span>
              </div>
              <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 transition-all duration-500"
                  style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
                />
              </div>
            </div>

            {/* Grid List */}
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {Object.values(ACHIEVEMENTS).map(a => {
                const isUnlocked = !!unlocked[a.id];
                return (
                  <div
                    key={a.id}
                    className={`flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                      isUnlocked
                        ? 'bg-purple-900/10 border-purple-500/20'
                        : 'bg-white/[0.01] border-white/5 opacity-60'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-lg shrink-0">
                      {isUnlocked ? a.icon : '🔒'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-semibold font-heading truncate ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>
                        {a.title}
                      </p>
                      <p className="text-[10px] text-gray-400 truncate mt-0.5">
                        {isUnlocked ? a.desc : 'Discover hidden triggers on the site.'}
                      </p>
                    </div>
                    {isUnlocked && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </div>
                );
              })}
            </div>
            
            {unlockedCount === totalCount && (
              <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-300">
                <Star className="w-4 h-4 text-emerald-400 fill-emerald-400 shrink-0" />
                <p><strong>100% Synchronized!</strong> You have unlocked the title of Certified Best Friend Engineer!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Animation Styles */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(120%) scale(0.9); opacity: 0; }
          to { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
export default AchievementSystem;
export function triggerAchievement(id) {
  window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: { id } }));
}
export function checkAchievementUnlocked(id) {
  try {
    const saved = localStorage.getItem('aesha_os_achievements');
    if (saved) {
      const obj = JSON.parse(saved);
      return !!obj[id];
    }
  } catch (e) {}
  return false;
}
