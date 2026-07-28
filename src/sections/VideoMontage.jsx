import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RefreshCw, Volume2, VolumeX, MonitorPlay } from 'lucide-react';
import { playClick } from '../utils/sound';

const SUBTITLES = [
  { time: 0, text: "For all the late night talks that turned into core memories..." },
  { time: 5, text: "For all the inside jokes that still make us laugh in public..." },
  { time: 10, text: "For all the debugging sessions where we lost our sanity but found our friendship..." },
  { time: 15, text: "You are the most incredible person, Aesha." },
  { time: 20, text: "Happy Birthday to my best friend, forever and always. ❤️" }
];

export function VideoMontage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const togglePlay = () => {
    playClick();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    playClick();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleRestart = () => {
    playClick();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // Find active subtitle card
  const currentSubtitle = SUBTITLES.reduce((acc, curr) => {
    if (currentTime >= curr.time) {
      return curr.text;
    }
    return acc;
  }, "");

  return (
    <section className="relative min-h-screen bg-[#07050a] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      
      {/* Background radial glowing sphere */}
      <div className="absolute top-[30%] left-[30%] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl animate-glow" />

      {/* Title */}
      <div className="text-center mb-10 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha OS v23.0 • Cinematic Feed
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight mt-1">
          Memory Montage
        </h2>
        <p className="text-xs text-gray-400 mt-2 max-w-md mx-auto">
          Press play to initialize the cinematic video reel compiled with subtitles of gratitude.
        </p>
      </div>

      {/* Premium Video Frame */}
      <div className="w-full max-w-3xl glass-premium border-white/10 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col z-10">
        
        {/* Video Player Box */}
        <div className="relative aspect-video w-full bg-[#0c0a0f] flex items-center justify-center group overflow-hidden">
          <video
            ref={videoRef}
            src="https://assets.mixkit.co/videos/preview/mixkit-starry-night-sky-with-clouds-in-time-lapse-4702-large.mp4"
            className="w-full h-full object-cover"
            loop
            muted={isMuted}
            onTimeUpdate={handleTimeUpdate}
            onClick={togglePlay}
          />

          {/* Canvas overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

          {/* Cinematic Subtitles overlay */}
          <div className="absolute bottom-16 inset-x-8 text-center pointer-events-none select-none z-20">
            <AnimatePresence mode="wait">
              {isPlaying && currentSubtitle && (
                <motion.p
                  key={currentSubtitle}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6 }}
                  className="text-sm md:text-lg font-bold font-heading text-white bg-black/50 px-4 py-2 rounded-full inline-block backdrop-blur-sm border border-white/5 drop-shadow"
                >
                  {currentSubtitle}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Big Hover Play Button */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="absolute w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-2xl cursor-pointer"
            >
              <Play className="w-6 h-6 fill-white ml-1" />
            </button>
          )}
        </div>

        {/* Video Controls Bar */}
        <div className="bg-black/40 border-t border-white/10 p-4 flex justify-between items-center text-xs md:text-sm font-semibold text-gray-300 font-heading">
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer text-white"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
            </button>

            <button
              onClick={handleRestart}
              className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer text-white"
              title="Restart Video"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Visual Player Status */}
          <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
            <MonitorPlay className="w-4 h-4 text-purple-400" />
            <span>PLAYING: MEMORY_MONTAGE.MP4</span>
          </div>

          {/* Mute Controller */}
          <button
            onClick={toggleMute}
            className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer text-white"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-pink-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
export default VideoMontage;
