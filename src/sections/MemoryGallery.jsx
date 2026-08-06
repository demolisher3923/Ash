import { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronRight, ChevronLeft, Calendar, Heart } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/memories';
import { playClick } from '../utils/sound';
import Aurora from '../components/reactbits/Aurora';
import Waves from '../components/reactbits/Waves';
import FadeContent from '../components/reactbits/FadeContent';
import ShinyText from '../components/reactbits/ShinyText';
import BlurText from '../components/reactbits/BlurText';

export function MemoryGallery() {
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);

  const openLightbox = (idx) => {
    playClick();
    setActivePhotoIdx(idx);
  };

  const closeLightbox = () => {
    playClick();
    setActivePhotoIdx(null);
  };

  const navigateLightbox = (dir, e) => {
    e.stopPropagation();
    playClick();
    let nextIdx = activePhotoIdx + dir;
    if (nextIdx < 0) nextIdx = GALLERY_IMAGES.length - 1;
    if (nextIdx >= GALLERY_IMAGES.length) nextIdx = 0;
    setActivePhotoIdx(nextIdx);
  };

  return (
    <section className="relative min-h-screen bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.16),transparent_32%),linear-gradient(135deg,#130f1c_0%,#0e0912_60%,#09070d_100%)] py-20 px-4 md:px-8 select-none flex flex-col items-center overflow-hidden">
      <Aurora className="opacity-55" colorStops={['#a855f7', '#f472b6', '#38bdf8']} speed={0.8} intensity={0.36} />
      <Waves lineColor="#a855f7" waveSpeedX={0.01} waveSpeedY={0.005} waveAmpX={24} waveAmpY={12} xGap={8} yGap={28} className="opacity-50" />
      <div className="absolute top-[20%] left-[10%] w-[320px] h-[320px] rounded-full bg-purple-500/10 blur-3xl" />
      <div className="absolute bottom-[8%] right-[12%] w-[280px] h-[280px] rounded-full bg-pink-500/10 blur-3xl" />
      <div className="w-full max-w-5xl text-left mb-12 relative z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha v22.0 • Visual Gallery
        </span>
        <BlurText
          text="A Handpicked picture book of our memories"
          className="mt-1 text-3xl font-extrabold tracking-tight text-white md:text-5xl font-heading"
          delay={0.08}
          duration={0.8}
        />
        <p className="text-xs md:text-sm text-gray-300 mt-2 max-w-xl">
          <ShinyText text="Snapshots from little adventures, and quiet afternoons — moments I keep coming back to." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
        </p>
      </div>


      {/* Masonry Columns */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
        {GALLERY_IMAGES.map((img, idx) => (
          <FadeContent key={img.id} y={24} delay={idx * 0.08} duration={0.6}>
          <div
            onClick={() => openLightbox(idx)}
            className="group relative rounded-3xl overflow-hidden glass border-white/5 cursor-pointer shadow-xl hover:border-pink-500/30 transition-all duration-300"
          >
            {/* Image container */}
            <div className="w-full h-64 overflow-hidden relative">
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
                style={idx === GALLERY_IMAGES.length - 1 ? { objectPosition: 'center 25%' } : undefined}
              />
              {/* Radial black overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover indicator button */}
              <div className="absolute top-4 right-4 w-9 h-9 bg-black/40 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>

            {/* Title & Caption Overlays */}
            <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col justify-end transform transition-transform duration-300">
              <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-pink-500/20 text-pink-300 rounded-full border border-pink-500/20 self-start mb-2 uppercase">
                {img.tag}
              </span>
              <h4 className="text-sm md:text-base font-bold font-heading text-white">
                {img.title}
              </h4>
              <p className="text-[11px] text-gray-300 mt-1 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {img.quote}
              </p>
            </div>
          </div>
          </FadeContent>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhotoIdx !== null && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[400] bg-black/90 backdrop-blur-lg flex items-start md:items-center justify-center p-4 overflow-y-auto py-10"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="fixed top-4 right-4 md:top-6 md:right-6 z-50 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Slider container */}
            <div
              className="w-full max-w-4xl glass-premium border-white/10 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Media Container */}
              <div className="relative flex-1 bg-black flex items-center justify-center h-64 md:h-[450px]">
                <img
                  src={GALLERY_IMAGES[activePhotoIdx].url}
                  alt={GALLERY_IMAGES[activePhotoIdx].title}
                  className="w-full h-full object-contain"
                />

                {/* Left/Right nav buttons */}
                <button
                  onClick={(e) => navigateLightbox(-1, e)}
                  className="absolute left-4 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <button
                  onClick={(e) => navigateLightbox(1, e)}
                  className="absolute right-4 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Data Panel Container */}
              <div className="w-full md:w-[320px] p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 bg-[#0d0a11]">
                <div>
                  {/* Category tag */}
                  <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/20 uppercase inline-block">
                    {GALLERY_IMAGES[activePhotoIdx].tag}
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold font-heading text-white mt-3 leading-snug">
                    {GALLERY_IMAGES[activePhotoIdx].title}
                  </h3>

                  {/* Date details */}
                  <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{GALLERY_IMAGES[activePhotoIdx].date}</span>
                  </div>

                  {/* Caption letter */}
                  <p className="text-xs text-gray-300 leading-relaxed mt-4 bg-white/5 border border-white/5 rounded-2xl p-3 shadow-inner max-h-[180px] overflow-y-auto pr-1">
                    {GALLERY_IMAGES[activePhotoIdx].description}
                  </p>

                  {/* Scrapbook quote */}
                  <p className="font-handwritten text-xl text-pink-300 mt-4 leading-snug">
                    &ldquo;{GALLERY_IMAGES[activePhotoIdx].quote}&rdquo;
                  </p>
                </div>

                {/* Bottom stats layout */}
                <div className="flex justify-between items-center mt-6 border-t border-white/5 pt-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1 text-pink-400">
                    <Heart className="w-3.5 h-3.5 fill-pink-400 stroke-none animate-pulse" />
                    Loved v22.0
                  </span>
                  <span className="font-mono text-[10px]">
                    Index {activePhotoIdx + 1}/{GALLERY_IMAGES.length}
                  </span>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
export default MemoryGallery;
