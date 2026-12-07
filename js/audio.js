// 语音朗读与儿童趣味音效引擎（零外部音频依赖）
window.AudioEngine = (() => {
  let enabled = true;
  let audioCtx = null;
  let zhVoice = null;

  function getCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function pickChineseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    return (
      voices.find((v) => /zh[-_]?CN/i.test(v.lang) && /xiaoxiao|yaoyao|huihui|ting-ting|google/i.test(v.name)) ||
      voices.find((v) => /zh[-_]?CN/i.test(v.lang)) ||
      voices.find((v) => /^zh/i.test(v.lang)) ||
      null
    );
  }

  if ("speechSynthesis" in window) {
    pickChineseVoice();
    window.speechSynthesis.onvoiceschanged = () => {
      zhVoice = pickChineseVoice();
    };
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    if (!enabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function isEnabled() {
    return enabled;
  }

  function speak(text, options = {}) {
    if (!enabled || !text) return;
    if (!("speechSynthesis" in window)) return;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-CN";
      if (!zhVoice) zhVoice = pickChineseVoice();
      if (zhVoice) utter.voice = zhVoice;
      utter.rate = options.rate || 0.82;
      utter.pitch = options.pitch || 1.1;
      utter.volume = 1;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore speech errors in restricted environments
    }
  }

  function playNote(freqStart, freqEnd, duration = 0.12, type = "sine", gainVal = 0.16, delay = 0) {
    if (!enabled) return;
    const ctx = getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop() {
    playNote(480, 760, 0.09, "sine", 0.14);
  }

  function playSuccess() {
    playNote(523.25, 523.25, 0.1, "triangle", 0.18, 0);
    playNote(659.25, 659.25, 0.1, "triangle", 0.18, 0.09);
    playNote(783.99, 1046.5, 0.22, "triangle", 0.2, 0.18);
  }

  function playOops() {
    playNote(320, 220, 0.18, "sine", 0.14, 0);
  }

  // 根据1~4声播放对应的音高轮廓提示音，帮助孩子建立声调听觉印象
  function playToneContour(tone) {
    if (!enabled) return;
    const ctx = getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";

    if (tone === 1) {
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.linearRampToValueAtTime(520, now + 0.36);
    } else if (tone === 2) {
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.36);
    } else if (tone === 3) {
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.linearRampToValueAtTime(250, now + 0.18);
      osc.frequency.linearRampToValueAtTime(450, now + 0.38);
    } else {
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(250, now + 0.32);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  return {
    setEnabled,
    isEnabled,
    speak,
    playPop,
    playSuccess,
    playOops,
    playToneContour
  };
})();
