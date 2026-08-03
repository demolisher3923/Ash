import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Music, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { startAmbient, stopAmbient, setAmbientVolume, playClick } from '../utils/sound';
import ShinyText from './reactbits/ShinyText';

const TRACKS = [
  {
    id: 'procedural',
    title: 'Aesha OS Ambient Pad',
    artist: 'Procedural Synthesizer',
    url: 'synth'
  },
  {
    id: 'lofi-1',
    title: 'Dreamy Memory Lane',
    artist: 'Lofi Records',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 'lofi-2',
    title: 'Cozy Rain Talks',
    artist: 'Chilled Cow Parody',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume] = useState(0.5); // 0.0 to 1.0
  const [isMuted, setIsMuted] = useState(false);
  const [showTracks, setShowTracks] = useState(false);
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const currentTrack = TRACKS[currentTrackIndex];

  // Initialize Audio Element
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      stopAmbient();
    };
  }, []);

  // Sync Volume
  useEffect(() => {
    const activeVol = isMuted ? 0 : volume;
    if (audioRef.current) {
      audioRef.current.volume = activeVol;
    }
    setAmbientVolume(activeVol);
  }, [volume, isMuted]);

  // Handle Playback State
  const togglePlay = () => {
    playClick();
    if (isPlaying) {
      pauseCurrent();
    } else {
      playCurrent();
    }
  };

  const playCurrent = (trackIdx = currentTrackIndex) => {
    const track = TRACKS[trackIdx];
    setIsPlaying(true);
    
    if (track.url === 'synth') {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      startAmbient();
    } else {
      stopAmbient();
      if (audioRef.current) {
        audioRef.current.src = track.url;
        audioRef.current.play().catch(err => {
          console.warn("MP3 blocked, falling back to synthesizer", err);
          // Fallback to synth
          setCurrentTrackIndex(0);
          startAmbient();
        });
      }
    }
  };

  const pauseCurrent = () => {
    setIsPlaying(false);
    stopAmbient();
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const changeTrack = (direction) => {
    playClick();
    let nextIndex = currentTrackIndex + direction;
    if (nextIndex < 0) nextIndex = TRACKS.length - 1;
    if (nextIndex >= TRACKS.length) nextIndex = 0;
    setCurrentTrackIndex(nextIndex);
    
    if (isPlaying) {
      playCurrent(nextIndex);
    }
  };

  // Canvas visualizer loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barCount = 14;
      const barWidth = 3;
      const spacing = 3.5;
      const time = Date.now() * 0.006;

      for (let i = 0; i < barCount; i++) {
        let height = 4; // resting height
        if (isPlaying) {
          // generate rhythmic patterns based on time and index
          height = 4 + Math.sin(time + i * 0.5) * 14 + Math.cos(time * 1.8 - i * 0.4) * 8;
          height = Math.max(4, Math.min(26, height));
        }

        const x = i * (barWidth + spacing) + 4;
        const y = canvas.height - height - 2;

        const grad = ctx.createLinearGradient(x, y, x, canvas.height);
        grad.addColorStop(0, '#f472b6'); // pink
        grad.addColorStop(0.5, '#a855f7'); // purple
        grad.addColorStop(1, '#38bdf8'); // cyan

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, height, 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isPlaying]);

  return (
    <div className="fixed bottom-4 left-4 z-[200] flex flex-col items-start gap-2 w-[calc(100%-7.5rem)] md:w-auto md:max-w-[340px] md:bottom-6 md:left-6">
      {/* Ambient background aura light when playing */}
      {isPlaying && (
        <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-sky-500/30 blur-xl animate-pulse pointer-events-none" />
      )}

      {/* Track List Dropdown */}
      {showTracks && (
        <div className="w-full glass-premium rounded-2xl p-3 border-purple-500/30 text-xs shadow-2xl mb-2 flex flex-col gap-2 relative z-10 animate-[scaleIn_0.2s_ease]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <p className="font-heading font-semibold text-purple-300 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-pink-400" />
              Select Soundtrack
            </p>
            <span className="text-[9px] font-mono text-gray-400">AESHA OS AUDIO</span>
          </div>

          {TRACKS.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                playCurrent(idx);
                setShowTracks(false);
              }}
              className={`flex items-center justify-between p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                currentTrackIndex === idx
                  ? 'bg-purple-500/25 text-white font-medium border border-purple-500/40 shadow-inner'
                  : 'hover:bg-white/10 text-gray-300'
              }`}
            >
              <div className="truncate pr-2">
                <p className="font-semibold text-xs truncate">{t.title}</p>
                <p className="text-[10px] opacity-75 truncate text-purple-300">{t.artist}</p>
              </div>
              {currentTrackIndex === idx && <Music className="w-4 h-4 text-pink-400 animate-pulse shrink-0" />}
            </button>
          ))}
        </div>
      )}

      {/* Main Player Card */}
      <div className="flex items-center gap-3 p-3.5 glass-premium border-white/15 rounded-2xl shadow-2xl w-full select-none relative z-10 backdrop-blur-2xl hover:border-pink-500/40 transition-all">
        {/* Album Art / Synth Visualizer */}
        <div 
          onClick={() => setShowTracks(!showTracks)}
          className="relative w-12 h-12 bg-gradient-to-br from-purple-950 via-purple-900 to-pink-950 rounded-xl flex items-center justify-center cursor-pointer border border-pink-500/30 overflow-hidden group shadow-md shrink-0"
          title="Click to change soundtrack"
        >
          <canvas ref={canvasRef} width={90} height={30} className="absolute inset-0 w-full h-full p-2" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Music className="w-4 h-4 text-pink-300 animate-bounce" />
          </div>
        </div>

        {/* Track Metadata */}
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-white truncate font-heading">
            {isPlaying ? (
              <ShinyText text={currentTrack.title} shineColor="#f472b6" color="#ffffff" speed={3} />
            ) : (
              <span>{currentTrack.title}</span>
            )}
          </div>
          <p className="text-[10px] text-gray-400 truncate mt-0.5 font-mono">{currentTrack.artist}</p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button 
            onClick={() => changeTrack(-1)} 
            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
            title="Previous track"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={togglePlay}
            className="p-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl text-white hover:scale-105 transition-all shadow-lg active:scale-95 border border-white/20 cursor-pointer"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
          </button>

          <button 
            onClick={() => changeTrack(1)} 
            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
            title="Next track"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mute Toggle */}
        <button
          onClick={() => {
            playClick();
            setIsMuted(!isMuted);
          }}
          className="p-1.5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors shrink-0 cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-pink-400" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export default AudioPlayer;
