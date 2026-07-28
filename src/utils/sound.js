// Web Audio API Procedural Sound Synthesizer for Aesha OS v23.0
let audioCtx = null;
let ambientOscs = [];
let ambientGain = null;
let ambientFilter = null;
let ambientInterval = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a futuristic, premium clean click/ping
export function playClick() {
  try {
    const ctx = initAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    console.warn("Audio click failed", e);
  }
}

// Play an arpeggio for achievement unlocked
export function playAchievement() {
  try {
    const ctx = initAudio();
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5
    
    notes.forEach((freq, idx) => {
      const time = ctx.currentTime + idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const delay = ctx.createDelay();

      osc.connect(gain);
      gain.connect(delay);
      delay.connect(ctx.destination);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.12, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);

      osc.start(time);
      osc.stop(time + 0.5);
    });
  } catch (e) {
    console.warn("Audio achievement failed", e);
  }
}

// Play game catch chime
export function playCatch() {
  try {
    const ctx = initAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.15); // C6

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    console.warn("Audio catch failed", e);
  }
}

// Play game bug/fail noise
export function playFail() {
  try {
    const ctx = initAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) {
    console.warn("Audio fail failed", e);
  }
}

// Play futuristic OS boot chime
export function playBoot() {
  try {
    const ctx = initAudio();
    const now = ctx.currentTime;
    
    // Low warm base chord, rising to crystal bells
    const freqs = [130.81, 164.81, 196.00, 261.63, 392.00, 523.25]; // C3, E3, G3, C4, G4, C5
    
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = idx < 3 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.2 + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8 + idx * 0.1);
      
      osc.start(now);
      osc.stop(now + 2.2);
    });
  } catch (e) {
    console.warn("Audio boot failed", e);
  }
}

// Procedural Ambient Synth Pad - Generates warm, slow-changing chords
export function startAmbient() {
  try {
    const ctx = initAudio();
    if (ambientOscs.length > 0) return; // already running

    ambientFilter = ctx.createBiquadFilter();
    ambientFilter.type = 'lowpass';
    ambientFilter.frequency.setValueAtTime(400, ctx.currentTime);
    ambientFilter.Q.setValueAtTime(1, ctx.currentTime);

    ambientGain = ctx.createGain();
    ambientGain.gain.setValueAtTime(0.04, ctx.currentTime);

    ambientFilter.connect(ambientGain);
    ambientGain.connect(ctx.destination);

    // Filter sweeps (LFO filter emulation)
    let filterDir = 1;
    ambientInterval = setInterval(() => {
      if (!ctx || ctx.state === 'suspended') return;
      const t = ctx.currentTime;
      let targetFreq = filterDir > 0 ? 800 : 350;
      ambientFilter.frequency.exponentialRampToValueAtTime(targetFreq, t + 4.5);
      filterDir *= -1;
    }, 5000);

    // Chords definitions (soft, emotional chords)
    // Cmaj7 (C3, E3, G3, B3), Am7 (A2, C3, E3, G3), Fmaj7 (F2, A2, C3, E3), G6 (G2, B2, D3, G3)
    const chords = [
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
      [110.00, 130.81, 164.81, 196.00], // Am7
      [87.31, 110.00, 130.81, 164.81],  // Fmaj7
      [98.00, 123.47, 146.83, 196.00]   // G6
    ];

    let chordIdx = 0;

    const playChordNotes = () => {
      const now = ctx.currentTime;
      const currentNotes = chords[chordIdx];
      
      // Stop old notes
      ambientOscs.forEach(o => {
        try {
          o.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
          o.stop(now + 2.0);
        } catch (e) {}
      });
      ambientOscs = [];

      // Start new notes
      currentNotes.forEach(freq => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();

        osc.connect(noteGain);
        noteGain.connect(ambientFilter);

        osc.type = 'sawtooth'; // rich harmonics filtered by lowpass
        osc.frequency.setValueAtTime(freq, now);
        
        // Detune slightly for lush chorus effect
        osc.detune.setValueAtTime((Math.random() - 0.5) * 15, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.15, now + 1.5);

        osc.start(now);
        
        ambientOscs.push({
          osc,
          gainNode: noteGain,
          stop: (t) => osc.stop(t)
        });
      });

      chordIdx = (chordIdx + 1) % chords.length;
    };

    playChordNotes();
    // Transition chords every 6 seconds
    const chordTimer = setInterval(() => {
      if (ambientOscs.length === 0) {
        clearInterval(chordTimer);
        return;
      }
      playChordNotes();
    }, 6000);

    // Keep references to clear on stop
    ambientOscs.chordTimer = chordTimer;

  } catch (e) {
    console.warn("Failed to start ambient synthesizer", e);
  }
}

export function stopAmbient() {
  try {
    if (ambientInterval) {
      clearInterval(ambientInterval);
      ambientInterval = null;
    }
    if (ambientOscs.chordTimer) {
      clearInterval(ambientOscs.chordTimer);
    }
    const ctx = initAudio();
    const now = ctx.currentTime;
    ambientOscs.forEach(o => {
      try {
        o.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        o.stop(now + 1.0);
      } catch (e) {}
    });
    ambientOscs = [];
  } catch (e) {}
}

export function setAmbientVolume(val) {
  try {
    if (ambientGain && audioCtx) {
      ambientGain.gain.linearRampToValueAtTime(val * 0.05, audioCtx.currentTime + 0.1);
    }
  } catch (e) {}
}
