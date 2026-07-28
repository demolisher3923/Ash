import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Music, ChevronRight, ChevronLeft } from 'lucide-react';
import { startAmbient, stopAmbient, setAmbientVolume, playClick } from '../utils/sound';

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
    title: 'Cozy Rain talks',
    artist: 'Chilled Cow Parody',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.5); // 0.0 to 1.0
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
      const barCount = 12;
      const barWidth = 3;
      const spacing = 3;
      const time = Date.now() * 0.005;

      for (let i = 0; i < barCount; i++) {
        let height = 3; // resting height
        if (isPlaying) {
          // generate rhythmic patterns based on time and index
          height = 3 + Math.sin(time + i * 0.5) * 12 + Math.cos(time * 1.5 - i * 0.3) * 6;
          height = Math.max(3, Math.min(22, height));
        }

        const x = i * (barWidth + spacing) + 4;
        const y = canvas.height - height - 2;

        const grad = ctx.createLinearGradient(x, y, x, canvas.height);
        grad.addColorStop(0, '#f472b6'); // pink
        grad.addColorStop(1, '#a855f7'); // purple

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, height, 1.5);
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
    <div className="fixed bottom-4 left-4 z-[200] flex flex-col items-start gap-2 w-[calc(100%-7.5rem)] md:w-auto md:max-w-[320px] md:bottom-6 md:left-6">
      {/* Track List Dropdown */}
      {showTracks && (
        <div className="w-full glass-premium rounded-xl p-3 border-purple-500/20 text-xs shadow-2xl mb-2 flex flex-col gap-2">
          <p className="font-heading font-semibold text-purple-300 uppercase tracking-wider mb-1">Select Track</p>
          {TRACKS.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                playCurrent(idx);
                setShowTracks(false);
              }}
              className={`flex items-center justify-between p-2 rounded-lg text-left transition-all ${
                currentTrackIndex === idx
                  ? 'bg-purple-500/20 text-white font-medium border border-purple-500/30'
                  : 'hover:bg-white/5 text-gray-400'
              }`}
            >
              <div className="truncate pr-2">
                <p className="font-medium truncate">{t.title}</p>
                <p className="text-[10px] opacity-75 truncate">{t.artist}</p>
              </div>
              {currentTrackIndex === idx && <Music className="w-3.5 h-3.5 text-pink-400 animate-pulse" />}
            </button>
          ))}
        </div>
      )}

      {/* Main Player Card */}
      <div className="flex items-center gap-3 p-3 glass-premium border-white/10 rounded-2xl shadow-xl w-full select-none">
        {/* Album Art / Synth Visualizer */}
        <div 
          onClick={() => setShowTracks(!showTracks)}
          className="relative w-11 h-11 bg-gradient-to-br from-purple-900/60 to-pink-900/60 rounded-xl flex items-center justify-center cursor-pointer border border-white/10 overflow-hidden group"
        >
          <canvas ref={canvasRef} width={80} height={26} className="absolute inset-0 w-full h-full p-2" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Music className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Track Metadata */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white truncate font-heading">{currentTrack.title}</p>
          <p className="text-[10px] text-gray-400 truncate mt-0.5">{currentTrack.artist}</p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-1">
          <button 
            onClick={() => changeTrack(-1)} 
            className="p-1 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={togglePlay}
            className="p-1.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-white hover:scale-105 transition-all shadow-md active:scale-95"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-white" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          </button>

          <button 
            onClick={() => changeTrack(1)} 
            className="p-1 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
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
          className="p-1 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-pink-400" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
export default AudioPlayer;
