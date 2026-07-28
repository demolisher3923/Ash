import { cn } from "../../utils/cn";

export const BackgroundBeams = ({ className }) => {
  return (
    <div className={cn("absolute inset-0 z-0 pointer-events-none opacity-30", className)}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent -translate-x-full animate-beam" />
      <style>{`
        @keyframes beam {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-beam { animation: beam 8s linear infinite; }
      `}</style>
    </div>
  );
};
