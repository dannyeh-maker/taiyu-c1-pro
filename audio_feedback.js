// 語音與音效回饋模組（100% 相容手機 Safari / Chrome）
// 1. Web Audio API 即時答題／計時音效（完全離線零延遲）
// 2. 意傳「媠聲」台語語音合成（hapsing.ithuan.tw/bangtsam?taibun=）播放真實台語發音
// 3. 可選中文語音播報回饋（speechSynthesis zh-TW）

window.TAIYU_AUDIO = (function() {
  let audioCtx = null;
  let sharedTaigiAudio = null;
  let soundEnabled = true;
  let voiceCoachEnabled = true;

  function setPrefs(soundOn, voiceOn) {
    soundEnabled = !!soundOn;
    voiceCoachEnabled = !!voiceOn;
  }

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { audioCtx = new AC(); } catch (e) {}
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  // iOS Safari 須在首次觸碰時喚醒 AudioContext
  function unlockOnGesture() {
    getCtx();
    document.removeEventListener("touchstart", unlockOnGesture, true);
    document.removeEventListener("click", unlockOnGesture, true);
  }
  document.addEventListener("touchstart", unlockOnGesture, true);
  document.addEventListener("click", unlockOnGesture, true);

  function beep(freq, startOffset, duration, type = "sine", gainVal = 0.16) {
    if (!soundEnabled) return;
    const ctx = getCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainVal, ctx.currentTime + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + startOffset);
      osc.stop(ctx.currentTime + startOffset + duration + 0.02);
    } catch (e) {}
  }

  function playCorrect() {
    beep(523.25, 0, 0.12, "triangle", 0.18);
    beep(659.25, 0.09, 0.16, "triangle", 0.18);
    beep(783.99, 0.18, 0.22, "triangle", 0.16);
  }

  function playWrong() {
    beep(260, 0, 0.14, "sawtooth", 0.09);
    beep(205, 0.13, 0.22, "sawtooth", 0.09);
  }

  function playSuccess() {
    beep(523.25, 0, 0.11, "triangle", 0.16);
    beep(659.25, 0.1, 0.11, "triangle", 0.16);
    beep(783.99, 0.2, 0.12, "triangle", 0.16);
    beep(1046.5, 0.31, 0.3, "triangle", 0.18);
  }

  function playTimerDone() {
    beep(880, 0, 0.16, "sine", 0.2);
    beep(880, 0.22, 0.16, "sine", 0.2);
    beep(1174.66, 0.44, 0.35, "sine", 0.22);
  }

  function speakCoach(text) {
    if (!voiceCoachEnabled || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-TW";
      u.rate = 1.05;
      u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function cleanTailoForTts(tl) {
    let s = (tl || "").split(/又音|\/|／|、/)[0].trim();
    s = s.replace(/[（(][^）)]*[）)]/g, "").trim();
    return s;
  }

  // 重用單一 <audio playsinline> 元件，徹底相容 iOS Safari 播放政策
  function getSharedAudio() {
    if (!sharedTaigiAudio) {
      sharedTaigiAudio = document.createElement("audio");
      sharedTaigiAudio.setAttribute("playsinline", "");
      sharedTaigiAudio.setAttribute("webkit-playsinline", "");
      sharedTaigiAudio.preload = "auto";
    }
    return sharedTaigiAudio;
  }

  function playTaigi(tlText, onStatus) {
    const clean = cleanTailoForTts(tlText);
    if (!clean) {
      if (onStatus) onStatus("無可播放的臺羅拼音");
      return;
    }
    const audio = getSharedAudio();
    try { audio.pause(); } catch (e) {}
    const url = "https://hapsing.ithuan.tw/bangtsam?taibun=" + encodeURIComponent(clean);
    if (onStatus) onStatus("🔊 載入台語語音中…");

    audio.onplaying = function() {
      if (onStatus) onStatus("🔊 播放中：" + clean);
    };
    audio.onended = function() {
      if (onStatus) onStatus("");
    };
    audio.onerror = function() {
      if (onStatus) onStatus("⚠️ 離線或語音服務暫忙，可點「辭典音」聽教育部真人發音");
    };
    audio.src = url;
    try { audio.load(); } catch (e) {}
    const p = audio.play();
    if (p && p.catch) {
      p.catch(function() {
        if (onStatus) onStatus("⚠️ iOS 請確認未開靜音鍵，或點「辭典音」聽教育部真人音");
      });
    }
  }

  return {
    setPrefs,
    playCorrect,
    playWrong,
    playSuccess,
    playTimerDone,
    speakCoach,
    playTaigi
  };
})();
