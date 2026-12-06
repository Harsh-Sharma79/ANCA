/**
 * ANCA — Pure Web Audio Synthesizer for Ambient Atmosphere
 * Plays a soft, harmonic meditation drone and chime on demand. Tastefully muted by default.
 */

window.AncaAudio = (function () {
  let audioCtx = null;
  let isPlaying = false;
  let masterGain = null;
  let oscillators = [];
  let chimeInterval = null;

  function initAudio() {
    if (audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
  }

  function startDrone() {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Gentle chord: C# minor / F# harmonic frequencies (serene & focused)
    const baseFreqs = [130.81, 164.81, 196.00, 261.63]; // C, E, G, C chord
    oscillators = baseFreqs.map(freq => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.025, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();
      return { osc, gain };
    });

    // Fade in master
    masterGain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 2.5);

    // Random gentle chime every 10-15s
    chimeInterval = setInterval(() => {
      playGentleChime();
    }, 12000);
  }

  function playGentleChime() {
    if (!audioCtx || !isPlaying) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // High C, E, G, High C
    const note = notes[Math.floor(Math.random() * notes.length)];

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(note, audioCtx.currentTime);

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.04, audioCtx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.5);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 3.6);
  }

  function stopDrone() {
    if (!audioCtx || !masterGain) return;
    masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.2);
    clearInterval(chimeInterval);
    setTimeout(() => {
      oscillators.forEach(o => {
        try { o.osc.stop(); } catch (e) {}
      });
      oscillators = [];
    }, 1300);
  }

  function toggle() {
    isPlaying = !isPlaying;
    const btn = document.getElementById('audioToggleBtn');
    if (isPlaying) {
      startDrone();
      if (btn) {
        btn.classList.add('playing');
        btn.setAttribute('aria-label', 'Pause Ambient Music');
      }
    } else {
      stopDrone();
      if (btn) {
        btn.classList.remove('playing');
        btn.setAttribute('aria-label', 'Play Ambient Music');
      }
    }
    return isPlaying;
  }

  return { toggle, isPlaying: () => isPlaying };
})();
