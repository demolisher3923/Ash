import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RefreshCw, Volume2, VolumeX, MonitorPlay } from 'lucide-react';
import { playClick } from '../utils/sound';
import birthdayvideo from '../assets/birthday_song.mp4';
import Waves from '../components/reactbits/Waves';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';
import FadeContent from '../components/reactbits/FadeContent';

export function VideoMontage({ isUnlocked = false, autoPlayTrigger = 0 }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isUnlocked || !videoRef.current) return;

    const tryAutoPlay = async () => {
      try {
        videoRef.current.muted = false;
        await videoRef.current.play();
        setIsPlaying(true);
        setIsMuted(false);
      } catch {
        // Unmuted autoplay blocked — fall back to muted playback
        videoRef.current.muted = true;
        setIsMuted(true);
        try {
          await videoRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
    };

    tryAutoPlay();
  }, [isUnlocked, autoPlayTrigger]);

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

  const handleRestart = () => {
    playClick();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#07050a] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      {/* Background FX: Waves & Glowing Orbs */}
      <Waves lineColor="#a855f7" waveSpeedX={0.006} waveSpeedY={0.003} waveAmpX={18} waveAmpY={9} xGap={10} yGap={30} className="opacity-40 pointer-events-none" />
      <div className="absolute top-[30%] left-[30%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl animate-glow pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] bg-pink-500/10 rounded-full blur-3xl animate-glow [animation-delay:3s] pointer-events-none" />

      {/* Title */}
      <FadeContent y={24} duration={0.6} className="text-center mb-10 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha v22.0 • Special Wish
        </span>
        <BlurText
          text="A Special Wish"
          className="mt-1 text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight justify-center"
          delay={0.08}
          duration={0.8}
        />
        <p className="text-xs text-gray-300 mt-2 max-w-md mx-auto">
          <ShinyText text=" A special birthday wish from your special one " shineColor="#f472b6" color="#d1d5db" speed={3.5} />
        </p>
      </FadeContent>

      {!isUnlocked ? (
        <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md p-8 md:p-10 text-center z-10">
          <p className="text-sm md:text-base text-gray-200 font-heading">Cut the birthday cake in the previous section to unlock this video.</p>
          <p className="mt-2 text-[11px] text-gray-500 font-mono tracking-wider uppercase">Status: Locked</p>
        </div>
      ) : (
        /* Premium Video Frame */
        <FadeContent y={50} duration={0.7} className="w-full max-w-3xl glass-premium border-white/10 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col z-10">
          {/* Video Player Box */}
          <div className="relative aspect-video w-full bg-[#0c0a0f] flex items-center justify-center group overflow-hidden">
            <video
              ref={videoRef}
              src={birthdayvideo}
              className="w-full h-full object-cover"
              loop
              muted={isMuted}
              onClick={togglePlay}
            />

            {/* Canvas overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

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
          <div className="bg-black/40 border-t border-white/10 p-4 flex flex-wrap items-center justify-between gap-3 text-xs md:text-sm font-semibold text-gray-300 font-heading">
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
            <div className="hidden sm:flex items-center gap-2 text-[10px] text-gray-500 font-mono min-w-0">
              <MonitorPlay className="w-4 h-4 text-purple-400 shrink-0" />
              <span className="truncate">PLAYING: SPECIAL_BIRTHDAY_WISH.MP4</span>
            </div>

            {/* Mute Controller */}
            <button
              onClick={toggleMute}
              className="ml-auto sm:ml-0 p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer text-white"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-pink-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </FadeContent>
      )}
    </section>
  );
}
export default VideoMontage;
