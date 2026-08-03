import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShieldAlert, KeyRound, ArrowRight, CheckCircle2, Film } from 'lucide-react';
import { VAULT_QUESTIONS } from '../data/memories';
import { triggerAchievement } from '../components/AchievementSystem';
import { playClick, playAchievement } from '../utils/sound';
import confetti from 'canvas-confetti';
import Aurora from '../components/reactbits/Aurora';
import Plasma from '../components/reactbits/Plasma';
import FadeContent from '../components/reactbits/FadeContent';
import DecryptedText from '../components/reactbits/DecryptedText';
import ShinyText from '../components/reactbits/ShinyText';

export function SecretVault() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [answers, setAnswers] = useState({ 1: '', 2: '', 3: '' });
  const [errors, setErrors] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [lockClicks, setLockClicks] = useState(0);
  const [bypassCode, setBypassCode] = useState('');
  const [bypassError, setBypassError] = useState(false);

  // Padlock double click Easter egg
  const handleLockClick = () => {
    playClick();
    const nextClicks = lockClicks + 1;
    setLockClicks(nextClicks);
    if (nextClicks >= 2) {
      triggerAchievement('vault-clicker');
      setShowHint(true);
      setLockClicks(0);
    }
  };

  // Validate quiz answers
  const handleSubmitQuiz = (e) => {
    e.preventDefault();
    playClick();

    const newErrors = {};
    let allCorrect = true;

    VAULT_QUESTIONS.forEach(q => {
      const selected = answers[q.id];
      if (selected !== q.answer) {
        newErrors[q.id] = true;
        allCorrect = false;
      }
    });

    setErrors(newErrors);

    if (allCorrect) {
      unlockVault();
    }
  };

  // Validate bypass code
  const handleBypassSubmit = (e) => {
    e.preventDefault();
    playClick();
    
    // Accept birthday passcodes.
    const normalized = bypassCode.trim().toUpperCase();
    if (normalized === 'AESHA_ROCKSTAR' || normalized === '1306' || normalized === '13-06') {
      triggerAchievement('time-travel');
      unlockVault();
    } else {
      setBypassError(true);
      setTimeout(() => setBypassError(false), 2000);
    }
  };

  const unlockVault = () => {
    setIsUnlocked(true);
    playAchievement();
    
    // Massive confetti spray
    confetti({
      particleCount: 120,
      spread: 60,
      colors: ['#a855f7', '#fbbf24', '#f472b6', '#38bdf8']
    });
  };

  return (
    <section className="relative min-h-screen bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.16),transparent_30%),linear-gradient(135deg,#09070d_0%,#120d1a_60%,#07050a_100%)] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      <Aurora className="opacity-45" colorStops={['#a855f7', '#f472b6', '#38bdf8']} speed={0.7} intensity={0.3} />
      <div className="absolute inset-0 opacity-40 pointer-events-none mix-blend-screen">
        <Plasma color="#a855f7" speed={0.6} opacity={0.3} scale={1.2} mouseInteractive renderScale={0.4} />
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(rgba(18,10,36,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(18,10,36,0.3)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-[15%] right-[8%] w-[260px] h-[260px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="absolute bottom-[10%] left-[8%] w-[220px] h-[220px] rounded-full bg-sky-500/10 blur-3xl" />

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          /* Locked State Screen */
          <motion.div
            key="locked"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-2xl glass-premium border-red-500/25 rounded-3xl p-6 md:p-8 flex flex-col items-center shadow-2xl z-10"
          >
            {/* Padlock Icon */}
            <div 
              onClick={handleLockClick}
              className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center cursor-pointer hover:bg-red-500/20 active:scale-95 transition-all mb-6 relative group"
              title="Double click to pick lock!"
            >
              <Lock className="w-8 h-8 text-red-400 group-hover:animate-bounce" />
              <span className="absolute -bottom-6 bg-black/80 border border-red-500/20 px-2 py-0.5 rounded text-[8px] text-red-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                DOUBLE CLICK TO PICK
              </span>
            </div>

            <h3 className="text-2xl font-extrabold font-heading text-white text-center">
              <ShinyText text="Aesha OS Memory Vault" shineColor="#f472b6" color="#ffffff" speed={3.5} />
            </h3>
            <p className="text-xs text-red-400 font-bold font-mono tracking-widest uppercase mt-2">
              <DecryptedText text="Security Protocol Level 4 Active" animateOn="view" speed={40} className="text-red-400" />
            </p>


            {showHint && (
              <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl max-w-md text-[10px] text-yellow-300 leading-relaxed text-center font-mono">
                <strong>HACKER HINT:</strong> Answers are case-sensitive. Check options or try the birthday passcode.
              </div>
            )}

            {/* Quiz Form */}
            <form onSubmit={handleSubmitQuiz} className="w-full space-y-5 mt-8 text-left">
              {VAULT_QUESTIONS.map(q => (
                <div key={q.id} className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300 font-heading">
                    {q.id}. {q.question}
                  </label>
                  <select
                    value={answers[q.id]}
                    onChange={(e) => setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                    className={`w-full glass-input rounded-xl px-4.5 py-3 text-base md:text-sm text-white focus:outline-none cursor-pointer ${
                      errors[q.id] ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                  >
                    <option value="" disabled className="bg-[#0c0a0f]">-- Select Answer --</option>
                    {q.options.map(opt => (
                      <option key={opt} value={opt} className="bg-[#0c0a0f] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors[q.id] && (
                    <span className="text-[10px] text-red-400 font-bold flex items-center gap-1 font-mono">
                      ✕ Access Denied. Variable mismatched.
                    </span>
                  )}
                </div>
              ))}

              <button
                type="submit"
                className="w-full py-4.5 bg-gradient-to-r from-red-500 via-pink-600 to-purple-600 text-white rounded-2xl font-bold font-heading text-xs shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 border border-white/10 cursor-pointer mt-8"
              >
                <KeyRound className="w-4.5 h-4.5" /> Unlock Vault Protocols
              </button>
            </form>

            <div className="w-full flex items-center my-6">
              <div className="flex-1 h-[1px] bg-white/10" />
              <span className="text-[10px] text-gray-500 font-mono mx-4 uppercase">OR BYPASS DECRYPTION</span>
              <div className="flex-1 h-[1px] bg-white/10" />
            </div>

            {/* Bypass Form */}
            <form onSubmit={handleBypassSubmit} className="flex gap-2 w-full max-w-sm">
              <input
                type="password"
                value={bypassCode}
                onChange={(e) => setBypassCode(e.target.value)}
                placeholder="Enter bypass passcode..."
                className={`flex-1 glass-input rounded-xl px-4 py-2 text-base md:text-sm text-white text-center tracking-widest focus:outline-none ${
                  bypassError ? 'border-red-500' : ''
                }`}
              />
              <button
                type="submit"
                className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 text-xs font-bold font-heading flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        ) : (
          /* Unlocked State Screen */
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-4xl glass-premium border-emerald-500/25 rounded-3xl p-6 md:p-8 flex flex-col items-center shadow-2xl z-10"
          >
            {/* Decrypted Header */}
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-6">
              <Unlock className="w-8 h-8 text-emerald-400" />
            </div>

            <h3 className="text-3xl font-extrabold font-heading bg-gradient-to-r from-emerald-200 via-cyan-200 to-slate-200 bg-clip-text text-transparent text-center">
              <DecryptedText text="Vault Unlocked! Aesha OS Decrypted" animateOn="view" sequential speed={40} className="text-white" encryptedClassName="text-gray-500" />
            </h3>
            <p className="text-xs text-emerald-400 font-bold font-mono tracking-widest uppercase mt-2">
              System access granted. Welcome to your safe box.
            </p>

            {/* Secret Media Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-10">
              
              {/* Box 1: Secret Message */}
              <FadeContent y={20} duration={0.5}>
              <div className="glass rounded-2xl p-5 border-emerald-500/15 flex flex-col justify-between hover:border-emerald-500/35 transition-colors h-full">
                <div>
                  <span className="text-[9px] font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase inline-block">
                    Secret Message
                  </span>
                  <h4 className="text-base font-bold font-heading text-white mt-3">From Your Developer</h4>
                  <p className="text-xs text-gray-300 leading-relaxed mt-3 font-mono">
                    "There are friends, there is family, and then there are friends that become family. Thank you for never letting me debug life alone."
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold font-mono">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>SECURE MESSAGE</span>
                </div>
              </div>
              </FadeContent>

              {/* Box 2: Special Photo Log */}
              <FadeContent y={20} duration={0.5} delay={0.08}>
              <div className="glass rounded-2xl overflow-hidden border-emerald-500/15 flex flex-col justify-between hover:border-emerald-500/35 transition-colors h-full">
                <div className="h-32 w-full overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=600&auto=format&fit=crop"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div className="p-4">
                  <h4 className="text-base font-bold font-heading text-white">Behind-the-scenes Log</h4>
                  <p className="text-xs text-gray-400 leading-relaxed mt-2">
                    A collection of screenshots showing how this site was engineered for you. Built with 100% pure React love.
                  </p>
                </div>
              </div>
              </FadeContent>

              {/* Box 3: Confessional Video Player Box */}
              <FadeContent y={20} duration={0.5} delay={0.16}>
              <div className="glass rounded-2xl p-5 border-emerald-500/15 flex flex-col justify-between hover:border-emerald-500/35 transition-colors h-full">
                <div>
                  <span className="text-[9px] font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase inline-block">
                    Media Log
                  </span>
                  <h4 className="text-base font-bold font-heading text-white mt-3 flex items-center gap-1.5">
                    <Film className="w-4 h-4 text-emerald-400" />
                    Special Video Note
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed mt-3">
                    Cut the birthday cake in the next section to unlock and auto-play a special birthday wish video.
                  </p>
                </div>
                <span className="text-[10px] text-gray-500 font-mono mt-4">LOGS UPDATED: 2026</span>
              </div>
              </FadeContent>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
export default SecretVault;
