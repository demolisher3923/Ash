import { useEffect, useState } from 'react';
import { TIMELINE_MILESTONES } from '../data/memories';
import { triggerAchievement } from '../components/AchievementSystem';
import { playClick } from '../utils/sound';
import { TracingBeam } from '../components/ui/tracing-beam';

export function Timeline() {
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [flippedCardId, setFlippedCardId] = useState(null);
  const [milestones, setMilestones] = useState([]);

  // Load Milestones
  const loadMilestones = () => {
    try {
      const saved = localStorage.getItem('aesha_os_milestones');
      if (saved) {
        setMilestones(JSON.parse(saved));
      } else {
        setMilestones(TIMELINE_MILESTONES);
        localStorage.setItem('aesha_os_milestones', JSON.stringify(TIMELINE_MILESTONES));
      }
    } catch (e) {
      setMilestones(TIMELINE_MILESTONES);
    }
  };

  useEffect(() => {
    loadMilestones();
    window.addEventListener('reload-milestones', loadMilestones);
    return () => {
      window.removeEventListener('reload-milestones', loadMilestones);
    };
  }, []);

  // Listen for spacebar on Became Best Friends card (id = 3)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        if (hoveredCardId === 3) {
          e.preventDefault();
          playClick();
          setFlippedCardId(prev => (prev === 3 ? null : 3));
          triggerAchievement('card-backflip');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hoveredCardId]);

  return (
    <div
      id="timeline-section"
      className="relative min-h-screen bg-gradient-to-b from-[#0c0a0f] to-[#120d1a] py-24 select-none w-full"
    >
      <div className="max-w-4xl mx-auto px-8 mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold font-heading text-white tracking-tight">
          Friendship Chronicle
        </h2>
        <p className="text-xs md:text-sm text-gray-400 mt-4 font-mono uppercase tracking-widest">
          Aesha OS v22.0 • Timeline Engine
        </p>
      </div>

      <TracingBeam className="px-6">
        <div className="max-w-2xl mx-auto antialiased pt-4 relative space-y-16 pb-24">
          {milestones.map((item, index) => {
            const isFlipped = flippedCardId === item.id;
            return (
              <div
                key={item.id}
                className="relative z-10 perspective-[1000px] cursor-pointer"
                onMouseEnter={() => setHoveredCardId(item.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                onClick={() => {
                  if (item.id === 3) {
                    playClick();
                    setFlippedCardId(prev => (prev === 3 ? null : 3));
                    triggerAchievement('card-backflip');
                  }
                }}
              >
                {/* Milestone Marker for Semantic separation */}
                <div className="mb-4">
                  <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-mono px-3 py-1 rounded-full">
                    {item.date}
                  </span>
                </div>

                {/* Card Container for 3D Flipping */}
                <div
                  className={`w-full h-[450px] md:h-[500px] duration-700 preserve-3d relative ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front Side */}
                  <div className="absolute inset-0 backface-hidden w-full h-full glass rounded-3xl p-5 md:p-6 border-white/10 hover:border-purple-500/40 hover:scale-[1.02] shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
                    {/* Glowing background bubble */}
                    <div className="absolute -top-12 -right-12 w-28 h-28 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/25 transition-colors" />

                    {/* Card Header */}
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold font-heading text-white mt-1 leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    {/* Memory Image Cover */}
                    <div className="w-full h-48 md:h-56 rounded-2xl overflow-hidden border border-white/5 shadow-inner my-4 relative group">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-300 leading-relaxed overflow-y-auto max-h-32 pr-2">
                      {item.description}
                    </p>

                    {/* Footer hint */}
                    {item.id === 3 && (
                      <div className="mt-4 text-center text-[10px] text-pink-400 font-bold animate-pulse font-mono">
                        [Tap or Hover & press SPACE to Flip card!]
                      </div>
                    )}
                  </div>

                  {/* Back Side (Easter Egg Secret message card) */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 w-full h-full bg-gradient-to-br from-purple-900 to-indigo-950 rounded-3xl p-6 border border-pink-500/30 flex flex-col justify-between shadow-2xl text-center items-center">
                    <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center text-3xl animate-bounce mt-8">
                      🤸
                    </div>
                    <div>
                      <h3 className="text-2xl font-extrabold font-heading text-pink-300">Gymnast Unlocked!</h3>
                      <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                        "Friendship isn't about being inseparable, it's about being separated and knowing nothing will change."
                        <br />
                        <span className="text-purple-300 font-bold font-mono mt-4 block">- Certified Best Friend Fact #102</span>
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlippedCardId(null);
                      }}
                      className="px-6 py-2 bg-pink-500 text-white rounded-full text-sm font-bold hover:scale-105 active:scale-95 transition-all shadow-lg mb-8"
                    >
                      Go Back
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </TracingBeam>

      {/* CSS support for 3D Flipping */}
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
export default Timeline;