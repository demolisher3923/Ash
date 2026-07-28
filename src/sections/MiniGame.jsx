import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trophy, Zap, Clock, ShieldCheck } from 'lucide-react';
import { playClick, playCatch, playFail } from '../utils/sound';

const GAME_DURATION = 30; // seconds
const SPAWN_INTERVAL = 600; // ms

const ITEMS = [
  { type: 'cake', char: '🎂', points: 10, isGood: true },
  { type: 'balloon', char: '🎈', points: 15, isGood: true },
  { type: 'gift', char: '🎁', points: 20, isGood: true },
  { type: 'bug', char: '🪲', points: -15, isGood: false },
  { type: 'error', char: '❌', points: -25, isGood: false },
  { type: 'broken-heart', char: '💔', points: -10, isGood: false }
];

export function MiniGame() {
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'playing' | 'ended'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [playerX, setPlayerX] = useState(50); // percentage (0 to 100)
  const [fallingItems, setFallingItems] = useState([]);
  
  const gameAreaRef = useRef(null);
  const gameLoopRef = useRef(null);
  const spawnIntervalRef = useRef(null);
  const timerRef = useRef(null);

  // Load High Score
  useEffect(() => {
    const saved = localStorage.getItem('aesha_game_highscore');
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  // Update High Score on Game End
  useEffect(() => {
    if (gameState === 'ended' && score > highScore) {
      setHighScore(score);
      localStorage.setItem('aesha_game_highscore', score.toString());
    }
  }, [gameState, score, highScore]);

  // Controls: Keyboard Arrows
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing') return;
      if (e.key === 'ArrowLeft') {
        setPlayerX(prev => Math.max(0, prev - 8));
      } else if (e.key === 'ArrowRight') {
        setPlayerX(prev => Math.min(100, prev + 8));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  // Controls: Mouse Track
  const handleMouseMove = (e) => {
    if (gameState !== 'playing' || !gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setPlayerX(Math.max(2, Math.min(98, x)));
  };

  // Controls: Touch Drag
  const handleTouchMove = (e) => {
    if (gameState !== 'playing' || !gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    setPlayerX(Math.max(2, Math.min(98, x)));
  };

  // Start Game
  const startGame = () => {
    playClick();
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setFallingItems([]);
    setGameState('playing');
    setPlayerX(50);

    // Spawn falling elements
    spawnIntervalRef.current = setInterval(() => {
      const typeObj = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      const newItem = {
        id: Date.now() + Math.random(),
        x: Math.random() * 92 + 4, // random x% inside area
        y: -10, // start above top boundary
        char: typeObj.char,
        points: typeObj.points,
        isGood: typeObj.isGood,
        speed: Math.random() * 2.5 + 2.5 // random falling speed
      };
      setFallingItems(prev => [...prev, newItem]);
    }, SPAWN_INTERVAL);

    // Game physics clock
    gameLoopRef.current = setInterval(() => {
      setFallingItems(prev => {
        const nextItems = prev.map(item => ({ ...item, y: item.y + item.speed }));
        
        // Filter collisions
        const remainingItems = [];
        nextItems.forEach(item => {
          // If item hits target bottom y range
          if (item.y >= 88 && item.y <= 95) {
            const distance = Math.abs(item.x - playerX);
            if (distance < 10) {
              // Caught item!
              if (item.isGood) {
                playCatch();
                setScore(s => s + item.points);
              } else {
                playFail();
                setScore(s => Math.max(0, s + item.points));
              }
              return; // remove caught item
            }
          }
          
          // Keep if it hasn't reached the bottom
          if (item.y < 100) {
            remainingItems.push(item);
          }
        });
        
        return remainingItems;
      });
    }, 30);

    // Timer countdown
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          endGame();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  // End Game
  const endGame = () => {
    setGameState('ended');
    clearInterval(spawnIntervalRef.current);
    clearInterval(gameLoopRef.current);
    clearInterval(timerRef.current);
  };

  // Clean loops on unmount
  useEffect(() => {
    return () => {
      clearInterval(spawnIntervalRef.current);
      clearInterval(gameLoopRef.current);
      clearInterval(timerRef.current);
    };
  }, []);

  const isSuccess = score >= 150;

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#0c0a0f] to-[#14121a] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      
      {/* Title */}
      <div className="text-center mb-6 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-purple-400 tracking-widest uppercase">
          Aesha OS v23.0 • Mini Game Engine
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight mt-1">
          Bubu's Birthday Harvest
        </h2>
        <p className="text-xs text-gray-400 mt-2 max-w-md mx-auto">
          Help Bubu Bear catch cakes, balloons, and gifts! Avoid system bugs, errors, and broken hearts. Score 150 points to unlock the vault passcode.
        </p>
      </div>

      {/* Main Console Box */}
      <div className="w-full max-w-xl glass-premium border-white/10 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col h-[500px]">
        
        {/* Game Info bar */}
        <div className="bg-white/5 border-b border-white/10 p-4 flex justify-between items-center text-xs md:text-sm font-semibold text-gray-300 font-heading">
          <div className="flex items-center gap-1.5 text-pink-400">
            <Zap className="w-4 h-4 fill-pink-400/20" />
            <span>Score: <strong className="text-white text-base font-bold">{score}</strong></span>
          </div>

          <div className="flex items-center gap-1.5 text-yellow-400">
            <Trophy className="w-4 h-4 fill-yellow-400/20" />
            <span>High: <strong className="text-white text-base font-bold">{highScore}</strong></span>
          </div>

          <div className="flex items-center gap-1.5 text-light-blue">
            <Clock className="w-4 h-4" />
            <span>Time: <strong className="text-white text-base font-bold">{timeLeft}s</strong></span>
          </div>
        </div>

        {/* Game Playing Screen area */}
        <div
          ref={gameAreaRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="flex-1 relative bg-[#09070c]/50 overflow-hidden cursor-none touch-none"
        >
          {gameState === 'idle' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/60 z-20 backdrop-blur-sm">
              <span className="text-5xl mb-4">🐻🎮🍰</span>
              <h3 className="text-lg md:text-xl font-bold font-heading text-white">Initialize Birthday Harvest</h3>
              <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed">
                Move your mouse (or drag your finger on mobile) to move Bubu Bear. Use left/right arrow keys on desktop.
              </p>
              <button
                onClick={startGame}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold font-heading text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-white/10 cursor-pointer"
              >
                <Play className="w-4.5 h-4.5 fill-white" /> Start Game
              </button>
            </div>
          )}

          {gameState === 'playing' && (
            <>
              {/* Falling elements */}
              {fallingItems.map(item => (
                <div
                  key={item.id}
                  className="absolute text-3xl select-none pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                >
                  {item.char}
                </div>
              ))}

              {/* Player Bubu Bear */}
              <div
                className="absolute bottom-4 w-16 h-16 pointer-events-none transition-all duration-75 transform -translate-x-1/2"
                style={{ left: `${playerX}%` }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
                  {/* Bear Bubu Head */}
                  <circle cx="50" cy="50" r="30" fill="#fff" stroke="#e9d5ff" strokeWidth="2" />
                  {/* Ears */}
                  <circle cx="24" cy="28" r="11" fill="#fff" stroke="#e9d5ff" strokeWidth="2" />
                  <circle cx="24" cy="28" r="6" fill="#ffd1dc" />
                  <circle cx="76" cy="28" r="11" fill="#fff" stroke="#e9d5ff" strokeWidth="2" />
                  <circle cx="76" cy="28" r="6" fill="#ffd1dc" />
                  {/* Eyes */}
                  <circle cx="38" cy="46" r="3.5" fill="#1f2937" />
                  <circle cx="62" cy="46" r="3.5" fill="#1f2937" />
                  {/* Cheeks */}
                  <circle cx="30" cy="56" r="4.5" fill="#f472b6" opacity="0.7" />
                  <circle cx="70" cy="56" r="4.5" fill="#f472b6" opacity="0.7" />
                  {/* Snout */}
                  <ellipse cx="50" cy="56" rx="9" ry="6" fill="#f3f4f6" />
                  <polygon points="46,54 54,54 50,58" fill="#1f2937" />
                  <path d="M 50,58 Q 50,62 47,62 M 50,58 Q 50,62 53,62" fill="none" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </>
          )}

          {gameState === 'ended' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/80 z-20 backdrop-blur-md">
              <span className="text-5xl mb-4">{isSuccess ? '🏆🔑✨' : '🥺👾🔄'}</span>
              <h3 className="text-xl font-bold font-heading text-white">
                {isSuccess ? 'Harvest Successful!' : 'Harvest Incomplete'}
              </h3>
              <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed">
                You collected <strong className="text-pink-400 text-sm font-bold">{score}</strong> points!
              </p>
              
              {isSuccess ? (
                <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl max-w-sm">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold justify-center font-heading text-xs uppercase">
                    <ShieldCheck className="w-4 h-4 fill-emerald-400/20" />
                    <span>Secret Decrypted</span>
                  </div>
                  <p className="text-[10px] text-gray-300 mt-2 leading-relaxed">
                    Use this passcode in the **Secret Vault** section below to unlock the hidden scrapbooks:
                  </p>
                  <p className="text-sm font-mono font-bold text-white tracking-widest mt-2 p-1.5 bg-black/40 border border-white/5 rounded-lg select-all">
                    AESHA_ROCKSTAR
                  </p>
                </div>
              ) : (
                <p className="text-[10px] text-red-400 mt-3 font-medium">
                  Reaching 150 points is required to decrypt the vault passcode.
                </p>
              )}

              <button
                onClick={startGame}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold font-heading text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-white/10 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
export default MiniGame;
