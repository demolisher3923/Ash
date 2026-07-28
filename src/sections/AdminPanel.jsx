import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Plus, Trash2, Calendar, FileText, Key, Check } from 'lucide-react';
import { TIMELINE_MILESTONES, MOCK_GUESTBOOK } from '../data/memories';
import { playClick, playAchievement } from '../utils/sound';

export function AdminPanel() {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);

  // Data states
  const [milestones, setMilestones] = useState([]);
  const [guestNotes, setGuestNotes] = useState([]);

  // New milestone form
  const [mDate, setMDate] = useState('');
  const [mTitle, setMTitle] = useState('');
  const [mDesc, setMDesc] = useState('');
  const [mImage, setMImage] = useState('');
  const [mSuccess, setMSuccess] = useState(false);

  // Load active lists
  useEffect(() => {
    try {
      const savedM = localStorage.getItem('aesha_os_milestones');
      if (savedM) {
        setMilestones(JSON.parse(savedM));
      } else {
        setMilestones(TIMELINE_MILESTONES);
      }

      const savedG = localStorage.getItem('aesha_os_guestbook');
      if (savedG) {
        setGuestNotes(JSON.parse(savedG));
      } else {
        setGuestNotes(MOCK_GUESTBOOK);
      }
    } catch (e) {}
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    playClick();

    // Standard passcode is 'aesha' (case insensitive)
    if (passcode.trim().toLowerCase() === 'aesha') {
      setIsAuthenticated(true);
      playAchievement();
    } else {
      setAuthError(true);
      setTimeout(() => setAuthError(false), 2000);
    }
  };

  const handleAddMilestone = (e) => {
    e.preventDefault();
    if (!mDate.trim() || !mTitle.trim() || !mDesc.trim()) return;

    playClick();
    const newM = {
      id: Date.now(),
      date: mDate.trim(),
      title: mTitle.trim(),
      description: mDesc.trim(),
      image: mImage.trim() || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
    };

    const updated = [...milestones, newM];
    setMilestones(updated);
    localStorage.setItem('aesha_os_milestones', JSON.stringify(updated));

    // Clear Form
    setMDate('');
    setMTitle('');
    setMDesc('');
    setMImage('');
    setMSuccess(true);
    setTimeout(() => setMSuccess(false), 2000);

    // Sync event to reload timeline components on page
    window.dispatchEvent(new Event('reload-milestones'));
  };

  const handleDeleteMilestone = (id) => {
    playClick();
    const updated = milestones.filter(m => m.id !== id);
    setMilestones(updated);
    localStorage.setItem('aesha_os_milestones', JSON.stringify(updated));
    window.dispatchEvent(new Event('reload-milestones'));
  };

  const handleDeleteGuestNote = (id) => {
    playClick();
    const updated = guestNotes.filter(n => n.id !== id);
    setGuestNotes(updated);
    localStorage.setItem('aesha_os_guestbook', JSON.stringify(updated));
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#120d1a] to-[#0c0a0f] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      
      {/* Title */}
      <div className="text-center mb-8 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-purple-400 tracking-widest uppercase">
          Aesha OS v23.0 • Administration Board
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight mt-1">
          OS Control Panel
        </h2>
        <p className="text-xs text-gray-400 mt-2 max-w-md mx-auto">
          Manage scrapbook memories, check database milestones, or delete guestbook logs. Access key required.
        </p>
      </div>

      <div className="w-full max-w-4xl z-10 px-4">
        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            /* Passcode Unlock Form */
            <motion.div
              key="auth"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-sm mx-auto glass-premium border-purple-500/20 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold font-heading text-white">Enter Administrator Key</h3>
              <p className="text-xs text-gray-500 mt-1">Verify credentials to compile updates</p>

              <form onSubmit={handleLogin} className="w-full mt-6 space-y-4">
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode..."
                  className={`w-full glass-input rounded-xl px-4 py-2.5 text-center text-xs md:text-sm text-white focus:outline-none ${
                    authError ? 'border-red-500' : ''
                  }`}
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold font-heading text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
                >
                  <Key className="w-4 h-4" /> Authenticate
                </button>
              </form>
              <span className="text-[9px] text-gray-600 mt-3 font-mono">Tip: Password is 'aesha'</span>
            </motion.div>
          ) : (
            /* Admin Dashboard Panel */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {/* Creator Forms Column */}
              <div className="space-y-6">
                <div className="glass-premium border-white/10 rounded-3xl p-6 shadow-lg">
                  <h3 className="text-md font-bold font-heading text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
                    <Plus className="w-4.5 h-4.5 text-pink-400" /> Add Milestone Memory
                  </h3>
                  
                  <form onSubmit={handleAddMilestone} className="space-y-3 text-left">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400">Date (e.g. June 13, 2026)</label>
                      <input
                        type="text"
                        value={mDate}
                        onChange={(e) => setMDate(e.target.value)}
                        placeholder="Milestone Date"
                        required
                        className="w-full glass-input rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400">Title</label>
                      <input
                        type="text"
                        value={mTitle}
                        onChange={(e) => setMTitle(e.target.value)}
                        placeholder="Memory Title"
                        required
                        className="w-full glass-input rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400">Description</label>
                      <textarea
                        value={mDesc}
                        onChange={(e) => setMDesc(e.target.value)}
                        placeholder="Memory description text..."
                        required
                        rows={3}
                        className="w-full glass-input rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400">Image URL (Optional)</label>
                      <input
                        type="url"
                        value={mImage}
                        onChange={(e) => setMImage(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full glass-input rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-pink-500 text-white rounded-xl font-bold font-heading text-xs shadow-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {mSuccess ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      {mSuccess ? 'Added Successfully!' : 'Add Memory Block'}
                    </button>
                  </form>
                </div>
              </div>

              {/* Lists / Deletion Manager Column */}
              <div className="space-y-6">
                
                {/* Milestone Lists */}
                <div className="glass-premium border-white/10 rounded-3xl p-6 shadow-lg max-h-[300px] overflow-y-auto scrollbar-thin">
                  <h3 className="text-md font-bold font-heading text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
                    <Calendar className="w-4.5 h-4.5 text-purple-400" /> Manage Milestones ({milestones.length})
                  </h3>
                  <div className="space-y-2">
                    {milestones.map(m => (
                      <div key={m.id} className="flex justify-between items-center p-2.5 bg-white/5 rounded-xl border border-white/5 text-xs text-left">
                        <div className="truncate pr-2">
                          <p className="font-semibold text-white truncate">{m.title}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5">{m.date}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteMilestone(m.id)}
                          className="p-1.5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Guestbook Lists */}
                <div className="glass-premium border-white/10 rounded-3xl p-6 shadow-lg max-h-[300px] overflow-y-auto scrollbar-thin">
                  <h3 className="text-md font-bold font-heading text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
                    <FileText className="w-4.5 h-4.5 text-light-blue" /> Manage Guest Notes ({guestNotes.length})
                  </h3>
                  <div className="space-y-2">
                    {guestNotes.map(n => (
                      <div key={n.id} className="flex justify-between items-center p-2.5 bg-white/5 rounded-xl border border-white/5 text-xs text-left">
                        <div className="truncate pr-2">
                          <p className="font-semibold text-white truncate">{n.name}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5 truncate">{n.message}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteGuestNote(n.id)}
                          className="p-1.5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
export default AdminPanel;
