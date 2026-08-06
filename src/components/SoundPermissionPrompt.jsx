import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { startAmbient, playClick } from '../utils/sound';

const STORAGE_KEY = 'ash-sound-enabled';

export function SoundPermissionPrompt() {
  const [visible, setVisible] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'allowed' || stored === 'denied') return false;
    } catch {
      // ignore storage restrictions
    }
    return true;
  });

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'allowed') {
        startAmbient();
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const allow = () => {
    playClick();
    startAmbient();
    try {
      localStorage.setItem(STORAGE_KEY, 'allowed');
    } catch {
      // ignore storage restrictions
    }
    setVisible(false);
  };

  const deny = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'denied');
    } catch {
      // ignore storage restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
      <div className="glass-premium w-full max-w-sm rounded-3xl border border-purple-500/30 p-7 text-center shadow-2xl animate-[scaleIn_0.35s_ease]">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 shadow-lg border border-white/20">
          <Volume2 className="w-7 h-7 text-white" />
        </div>

        <p className="font-heading text-lg font-bold text-white flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-pink-400" />
          Enable Sound?
          <Sparkles className="w-4 h-4 text-purple-400" />
        </p>
        <p className="mt-2 text-sm text-gray-400 leading-relaxed">
          Aesha&apos;s OS comes alive with a soft ambient score. Want it playing in the
          background?
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            onClick={allow}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-sm hover:scale-[1.02] active:scale-95 transition-all cursor-pointer shadow-lg border border-white/20"
          >
            <span className="flex items-center justify-center gap-2">
              <Volume2 className="w-4 h-4" /> Yes, play it
            </span>
          </button>
          <button
            onClick={deny}
            className="w-full py-3 rounded-xl bg-white/5 text-gray-400 font-medium text-sm hover:bg-white/10 hover:text-white active:scale-95 transition-all cursor-pointer border border-white/10"
          >
            <span className="flex items-center justify-center gap-2">
              <VolumeX className="w-4 h-4" /> No thanks
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default SoundPermissionPrompt;
