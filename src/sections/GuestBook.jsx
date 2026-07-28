import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, MessageSquare, Send, Check } from 'lucide-react';
import { MOCK_GUESTBOOK } from '../data/memories';
import { playClick, playAchievement } from '../utils/sound';

const AVATARS = ['🐻', '🐼', '👦', '💻', '🍰', '🌸', '✨', '🎈'];

export function GuestBook() {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🐻');
  const [isSuccess, setIsSuccess] = useState(false);

  // Load guestbook entries from local storage or MOCK
  useEffect(() => {
    try {
      const saved = localStorage.getItem('aesha_os_guestbook');
      if (saved) {
        setEntries(JSON.parse(saved));
      } else {
        setEntries(MOCK_GUESTBOOK);
        localStorage.setItem('aesha_os_guestbook', JSON.stringify(MOCK_GUESTBOOK));
      }
    } catch (e) {
      setEntries(MOCK_GUESTBOOK);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    playClick();

    const newEntry = {
      id: Date.now(),
      name: name.trim(),
      message: message.trim(),
      avatar: selectedAvatar,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem('aesha_os_guestbook', JSON.stringify(updated));

    // Clear input
    setName('');
    setMessage('');
    setIsSuccess(true);
    
    // Confetti pop
    playAchievement();

    setTimeout(() => {
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#0c0a0f] to-[#120d1a] py-20 px-4 md:px-8 select-none flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Soft Gradients */}
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] bg-pink-500/5 rounded-full blur-3xl animate-glow" />

      {/* Title */}
      <div className="w-full max-w-4xl text-center mb-12 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-purple-400 tracking-widest uppercase">
          Aesha OS v23.0 • Public registry
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight mt-1 animate-[pulse_6s_infinite]">
          Friendship Guest Book
        </h2>
        <p className="text-xs text-gray-400 mt-2 max-w-md mx-auto">
          Leave a happy birthday message on Aesha's wall! Select your avatar, input your nickname, and submit.
        </p>
      </div>

      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 z-10 px-4">
        
        {/* Left Column Guestbook Input Card */}
        <div className="w-full md:w-5/12 glass-premium border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between self-start">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-pink-400 font-heading font-semibold text-sm mb-2 uppercase tracking-wide">
              <PenTool className="w-4 h-4" />
              <span>Write a Note</span>
            </div>

            {/* Avatar picker */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 font-heading">Choose Avatar</label>
              <div className="flex gap-2 flex-wrap">
                {AVATARS.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => {
                      playClick();
                      setSelectedAvatar(emoji);
                    }}
                    className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all ${
                      selectedAvatar === emoji
                        ? 'bg-pink-500 text-white scale-110 shadow-lg border border-white/20'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400 font-heading">Nickname / Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name..."
                required
                className="w-full glass-input rounded-xl px-4 py-2.5 text-xs md:text-sm text-white focus:outline-none"
              />
            </div>

            {/* Message */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400 font-heading">Birthday Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your wishes here..."
                required
                rows={4}
                className="w-full glass-input rounded-xl px-4 py-2.5 text-xs md:text-sm text-white focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-bold font-heading text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
            >
              {isSuccess ? (
                <>
                  <Check className="w-4.5 h-4.5" /> Note Saved!
                </>
              ) : (
                <>
                  <Send className="w-4.5 h-4.5" /> Post Birthday Wish
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column Grid Wall */}
        <div className="flex-1 max-h-[460px] overflow-y-auto space-y-4 pr-2 scrollbar-thin">
          <AnimatePresence>
            {entries.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass rounded-2xl p-4.5 border-white/5 hover:border-purple-500/25 transition-colors shadow-md relative flex gap-3 text-left"
              >
                {/* Avatar Icon */}
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-xl shrink-0 border border-purple-500/15">
                  {entry.avatar}
                </div>
                
                {/* Note Message Body */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-bold text-white text-sm font-heading truncate">{entry.name}</p>
                    <p className="text-[9px] text-gray-500 font-mono shrink-0">{entry.date}</p>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans pr-1 break-words">
                    {entry.message}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
export default GuestBook;
