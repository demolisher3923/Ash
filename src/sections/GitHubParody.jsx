import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, GitPullRequest, Star, BookOpen, Bug, Award, Terminal } from 'lucide-react';
import { triggerAchievement } from '../components/AchievementSystem';
import { playClick } from '../utils/sound';
import Waves from '../components/reactbits/Waves';
import DecryptedText from '../components/reactbits/DecryptedText';
import ShinyText from '../components/reactbits/ShinyText';
import FadeContent from '../components/reactbits/FadeContent';


const REPOSITORIES = [
  { name: 'friendship-core', desc: 'The heart of our shared stories — a small, honest collection of the moments that matter.', lang: 'React', color: 'bg-[#f472b6]', stars: 512, forks: 32 },
  { name: 'kindness-engine', desc: 'Simple tools to add thoughtfulness, little surprises, and encouragement into daily life.', lang: 'TypeScript', color: 'bg-[#a855f7]', stars: 420, forks: 12 },
  { name: 'late-night-sync', desc: 'Notes, memes, and messages shared during the all-nighters that somehow turned into plans.', lang: 'Markdown', color: 'bg-[#38bdf8]', stars: 380, forks: 6 },
  { name: 'memory-archive', desc: 'A gentle archive of photos, inside jokes, and moments we return to on slow afternoons.', lang: 'JSON DB', color: 'bg-[#f59e0b]', stars: 640, forks: 28 },
  { name: 'weekend-adventures', desc: 'Snapshots and chaotic itineraries from the best unplanned days.', lang: 'JavaScript', color: 'bg-[#f472b6]', stars: 220, forks: 18 },
  { name: 'coffee-breaks', desc: 'A tiny scheduler for impromptu coffee runs and the best cafe recommendations.', lang: 'Node', color: 'bg-[#6ee7b7]', stars: 128, forks: 9 },
  { name: 'inside-jokes', desc: 'Short snippets and references that always get us laughing, no matter how many times we hear them.', lang: 'Text', color: 'bg-[#f97316]', stars: 999, forks: 66 },
  { name: 'trusted-companion', desc: 'A simple, steady module — the best friend you can rely on through thick and thin.', lang: 'Rust', color: 'bg-[#60a5fa]', stars: 340, forks: 14 }
];

// Generate fake calendar grid for contribution parody (12 months x 7 days)
// We will generate an array of 53 weeks, each having 7 days.
const generateContributionData = () => {
  const data = [];
  const levels = [0, 1, 2, 3, 4];
  
  for (let week = 0; week < 35; week++) {
    const days = [];
    for (let day = 0; day < 7; day++) {
      const level = levels[Math.floor(Math.random() * levels.length)];
      const memoryCount = level * (Math.floor(Math.random() * 4) + 1);
      days.push({
        level,
        tooltip: `${memoryCount === 0 ? 'No' : memoryCount} memory commits on block ${week}-${day}`,
        // Stable LED blink phase/duration per cell so the board pattern is consistent
        delay: ((week * 3 + day * 5) % 9) * 0.22 + Math.random() * 0.15,
        dur: 2.6 + Math.random() * 1.6
      });
    }
    data.push(days);
  }
  return data;
};

const CONTRIBUTION_COLORS = [
  'bg-[#21262d] hover:bg-[#4c1d95]/60',
  'bg-[#4c1d95]/40 hover:bg-[#6b21a8]/75',
  'bg-[#6b21a8]/60 hover:bg-[#a855f7]/90',
  'bg-[#a855f7]/80 hover:bg-[#f472b6]',
  'bg-[#f472b6] hover:bg-[#fb7185]'
];

export function GitHubParody() {
  const [contributions] = useState(generateContributionData());
  const [bugClicks, setBugClicks] = useState(0);
  const [showDebugLogs, setShowDebugLogs] = useState(false);

  const handleBugClick = () => {
    playClick();
    const nextClicks = bugClicks + 1;
    setBugClicks(nextClicks);
    if (nextClicks >= 5) {
      triggerAchievement('github-bugs');
      setShowDebugLogs(true);
      setBugClicks(0);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#0d1117] text-[#c9d1d9] py-20 px-4 select-none font-sans flex flex-col items-center overflow-hidden">
      {/* Background FX: Waves & Glowing Orbs */}
      <Waves lineColor="#a855f7" waveSpeedX={0.005} waveSpeedY={0.003} waveAmpX={18} waveAmpY={8} xGap={12} yGap={32} className="opacity-30 pointer-events-none" />
      <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-72 h-72 rounded-full bg-pink-500/10 blur-3xl pointer-events-none" />

      {/* Container */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-8 mt-10 z-10 relative">
        
        {/* Left Column Profile Sidebar */}
        <FadeContent y={30} duration={0.7} className="w-full md:w-1/4 flex flex-col items-center md:items-start text-center md:text-left">
          
          {/* Avatar frame */}
          <motion.div
            className="relative mb-6 flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border border-pink-300/30 bg-[radial-gradient(circle_at_28%_24%,#fff7ed_0,#f9a8d4_26%,#a855f7_58%,#0f172a_100%)] shadow-2xl shadow-pink-500/15"
            whileHover={{ scale: 1.04, rotate: 2 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            aria-label="Gradient profile image for Aesha"
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.6),transparent_44%,rgba(255,255,255,0.18))]" />
            <span className="relative font-heading text-6xl font-extrabold text-white drop-shadow-lg">A</span>
          </motion.div>

          <h3 className="text-2xl font-bold text-white leading-tight font-heading">
            <ShinyText text="Aesha" shineColor="#f472b6" color="#ffffff" speed={3.5} />
          </h3>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            <DecryptedText text="aesha-best-friend" animateOn="view" speed={50} className="text-purple-400" />
          </p>

          
          <button className="w-full mt-4 py-1.5 px-4 bg-[#21262d] hover:bg-[#30363d] border border-[#f0f6fc]/10 text-white rounded-lg text-xs font-semibold transition-colors">
            Follow Best Friend
          </button>

          <p className="text-xs text-gray-300 mt-4 leading-relaxed">
            🎓 <strong>Best Friend Engineer v22.0</strong><br />
            Solving problems, deploying happiness, and compiling sarcastic replies in real time.
          </p>

          <div className="w-full h-[1px] bg-gray-800 my-6" />

          {/* Core friendship stats */}
          <div className="space-y-3 w-full text-xs text-gray-400">
            <div className="flex justify-between">
              <span>Years of Friendship</span>
              <strong className="text-white">2+ Years</strong>
            </div>
            <div className="flex justify-between">
              <span>Laughs Generated</span>
              <strong className="text-pink-400">999,999+</strong>
            </div>
            <div className="flex justify-between">
              <span>Problems Solved</span>
              <strong className="text-white">10,240</strong>
            </div>
            <div className="flex justify-between">
              <span>Happiness Score</span>
              <strong className="text-yellow-400">100% Saturated</strong>
            </div>
            <div 
              onClick={handleBugClick}
              className="flex justify-between cursor-pointer group hover:text-red-400 transition-colors p-1 rounded hover:bg-white/5"
              title="Click 5 times to inspect bug logs!"
            >
              <span className="flex items-center gap-1">
                <Bug className="w-3.5 h-3.5 group-hover:animate-bounce" />
                Bug Reports
              </span>
              <strong className="text-emerald-400 group-hover:text-red-400">0 Bugs</strong>
            </div>
          </div>
        </FadeContent>

        {/* Right Column Content Panel */}
        <FadeContent y={30} delay={0.15} duration={0.7} className="flex-1">
          {/* Navigation Bar Header */}
          <div className="flex gap-4 border-b border-gray-800 pb-2.5 mb-6 text-sm text-gray-400 overflow-x-auto">
            <span className="text-white border-b-2 border-orange-500 font-medium pb-2 px-1 flex items-center gap-1.5 cursor-pointer">
              <BookOpen className="w-4 h-4" /> Overview
            </span>
            <span className="hover:text-white pb-2 px-1 flex items-center gap-1.5 cursor-pointer">
              <GitBranch className="w-4 h-4" /> Repositories <span className="bg-gray-800 text-xs px-2 py-0.5 rounded-full text-gray-400">5</span>
            </span>
            <span className="hover:text-white pb-2 px-1 flex items-center gap-1.5 cursor-pointer">
              <GitPullRequest className="w-4 h-4" /> Pull Requests
            </span>
          </div>

          <p className="text-xs text-gray-400 mb-4 font-medium uppercase tracking-wider font-heading">Popular Repositories</p>

          {/* Repos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {REPOSITORIES.map((repo, idx) => (
              <FadeContent key={repo.name} y={20} duration={0.5} delay={idx * 0.06}>
              <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4 flex flex-col justify-between hover:border-gray-600 transition-colors shadow-sm">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-bold text-sky-400 hover:underline cursor-pointer font-heading">
                      {repo.name}
                    </span>
                    <span className="text-[10px] border border-gray-800 rounded-full px-2 py-0.5 font-medium text-gray-500 bg-[#0d1117]">
                      Public
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    {repo.desc}
                  </p>
                </div>
                
                <div className="flex gap-4 items-center text-[10px] text-gray-500 mt-4">
                  <span className="flex items-center gap-1">
                    <span className={`w-2.5 h-2.5 rounded-full ${repo.color}`} />
                    {repo.lang}
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Star className="w-3.5 h-3.5 fill-gray-500 stroke-none" />
                    {repo.stars}
                  </span>
                  <span>
                    Forks: {repo.forks}
                  </span>
                </div>
              </div>
              </FadeContent>
            ))}
          </div>

          {/* Contribution Graph */}
          <FadeContent y={24} duration={0.6} delay={0.1}>
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-300 font-medium mb-3">
              1,337 memory commits in the last year
            </p>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <div className="grid grid-flow-col gap-[3px]">
                {contributions.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                    {week.map((day, dIdx) => {
                      return (
                        <div
                          key={dIdx}
                          className={`w-[11px] h-[11px] rounded-[2px] cursor-pointer github-cell led-blink transition-colors duration-150 ${CONTRIBUTION_COLORS[day.level]}`}
                          data-tooltip={day.tooltip}
                          style={{
                            '--led-delay': `${day.delay}s`,
                            '--led-duration': `${day.dur}s`
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-gray-500 mt-3 px-1">
              <span>Learn how memory contributions are recorded</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-2.5 h-2.5 bg-[#21262d] rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-[#4c1d95]/40 rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-[#6b21a8]/60 rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-[#a855f7]/80 rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-[#f472b6] rounded-[2px]" />
                <span>More</span>
              </div>
            </div>
          </div>
          </FadeContent>
        </FadeContent>
      </div>

      {/* Debug Diagnostic logs modal */}
      {showDebugLogs && (
        <div className="fixed inset-0 z-[300] bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#090d16] border border-purple-500/30 rounded-3xl p-6 shadow-2xl relative font-mono text-left animate-[scaleIn_0.3s_ease]">
            <div className="flex justify-between items-center mb-4 border-b border-purple-500/20 pb-3">
              <div className="flex items-center gap-2 text-purple-400">
                <Terminal className="w-5 h-5 animate-pulse" />
                <span className="font-bold text-sm">AESHA - DIAGNOSTIC SYSTEM LOGS</span>
              </div>
              <button 
                onClick={() => setShowDebugLogs(false)} 
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="h-60 overflow-y-auto space-y-2 text-xs text-gray-300 pr-1">
              <p className="text-gray-500">[System Log: 2026-06-13T10:20:00Z]</p>
              <p className="text-blue-400">Initialize deep memory scanner...</p>
              <p>Scanning files in `aesha-best-friend-engine`...</p>
              <p>Parsing 5+ years of conversations...</p>
              <p className="text-yellow-400">Warning: Emotional levels exceeding default buffer sizes (Infinite Loop of Love detected).</p>
              <p>Scanning repository stats...</p>
              <p className="text-emerald-400 font-bold">Success: 0 errors detected.</p>
              <p className="text-emerald-400 font-bold">Success: 0 bugs detected.</p>
              <p className="text-purple-300">Evaluating subject code: Aesha Nohara</p>
              <div className="p-3 bg-purple-950/20 border border-purple-500/20 rounded-xl mt-4">
                <p className="text-pink-400 font-extrabold text-center">
                  DIAGNOSIS RESULT: 100% PERFECT
                </p>
                <p className="text-xs text-center text-gray-400 mt-2">
                  Subject shows extreme kindness modules, optimized laugh compilers, and no structural flaws. Achievement "Flawless Human" Unlocked!
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowDebugLogs(false)}
              className="mt-5 w-full py-2.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-md text-center block"
            >
              Close Diagnostics
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
export default GitHubParody;
