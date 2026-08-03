import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import ShinyText from "../reactbits/ShinyText";
import BlurText from "../reactbits/BlurText";

export const Timeline = ({ data, title = "Friendship Chronicle", subtitle = "A timeline of key milestones, inside jokes, and unforgettable moments." }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-gradient-to-b from-[#0c0a0f] via-[#120d1a] to-[#0c0a0f] font-sans md:px-10 relative overflow-hidden select-none"
      ref={containerRef}
      id="timeline-section"
    >
      <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10 text-center md:text-left z-10 relative">
        <span className="text-[10px] md:text-xs font-bold font-mono text-purple-400 tracking-widest uppercase block mb-2">
          Aesha OS v22.0 • Aceternity UI Timeline Engine
        </span>
        <BlurText
          text={title}
          className="text-4xl md:text-6xl font-extrabold font-heading text-white tracking-tight leading-none"
          delay={0.08}
          duration={0.8}
        />
        <p className="text-xs md:text-sm text-gray-300 mt-4 max-w-xl font-sans leading-relaxed">
          <ShinyText text={subtitle} shineColor="#f472b6" color="#d1d5db" speed={3.5} />
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20 z-10">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-24 md:gap-10"
          >
            {/* Left Sticky Date / Marker Column */}
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-[#0c0a0f] border border-purple-500/30 flex items-center justify-center shadow-lg shadow-purple-500/10">
                <div className="h-4 w-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 border border-purple-300 animate-pulse" />
              </div>
              <div className="hidden md:block md:pl-20">
                <span className="bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-mono px-3 py-1 rounded-full inline-block">
                  {item.date}
                </span>
                <h3 className="text-2xl lg:text-4xl font-bold text-white font-heading mt-2 leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Right Card Content */}
            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <div className="md:hidden block mb-4">
                <span className="bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-mono px-3 py-1 rounded-full inline-block mb-2">
                  {item.date}
                </span>
                <h3 className="text-2xl font-bold text-white font-heading">
                  {item.title}
                </h3>
              </div>

              {item.content}
            </div>
          </div>
        ))}

        {/* Aceternity Scrolling Vertical Gradient Line */}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent via-purple-500/20 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-b from-pink-500 via-purple-500 to-sky-400 shadow-[0_0_12px_rgba(244,114,182,0.8)] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Timeline;
