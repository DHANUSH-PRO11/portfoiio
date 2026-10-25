import gsap from 'gsap';

/**
 * Handles smooth page entrance transitions with GSAP.
 * @param {HTMLElement} element - Page container element
 * @param {Function} onComplete - Callback when animation completes
 */
export function animatePageIn(element, onComplete) {
  if (!element) return;

  // Check reduced motion preference
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    if (onComplete) onComplete();
    return;
  }

  gsap.fromTo(
    element,
    { opacity: 0, y: 18 },
    {
      opacity: 1,
      y: 0,
      duration: 0.55,
      ease: 'power2.out',
      clearProps: 'all',
      onComplete
    }
  );
}

/**
 * Audio cue for navigation click / hover
 */
let audioCtx = null;
export function playFuturisticTone(freq = 600, duration = 0.08, volume = 0.04) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.4, audioCtx.currentTime + duration);

    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Audio unsupported or unpermitted
  }
}
