// 語音與音效回饋模組（100% 相容手機 iOS Safari / Android Chrome）
// 1. 優先播放教育部《臺灣台語常用詞辭典》官方真人播音員標準錄音 MP3（sutian.moe.edu.tw）
// 2. 支援雙詞對比與七聲調依序連播官方真人錄音
// 3. 整句例句／自訂範文自動改由優化後台語語音合成（hapsing.ithuan.tw）補位
// 4. 支援 1.0x 原速 ／ 0.8x 慢速不變調（聽清變調與入聲 p/t/k/h）
// 5. Web Audio API 即時答題／計時音效（離線零延遲）

window.TAIYU_AUDIO = (function() {
  var audioCtx = null;
  var sharedTaigiAudio = null;
  var soundEnabled = true;
  var voiceCoachEnabled = true;
  var playbackRate = 1.0;
  var seqTimer = null;
  var playToken = 0;

  function setPrefs(soundOn, voiceOn) {
    soundEnabled = !!soundOn;
    voiceCoachEnabled = !!voiceOn;
  }

  function setRate(rate) {
    playbackRate = (rate && rate < 0.95) ? 0.8 : 1.0;
    if (sharedTaigiAudio) {
      try {
        sharedTaigiAudio.playbackRate = playbackRate;
        sharedTaigiAudio.preservesPitch = true;
        sharedTaigiAudio.webkitPreservesPitch = true;
      } catch (e) {}
    }
  }

  function getRate() {
    return playbackRate;
  }

  function getCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { audioCtx = new AC(); } catch (e) {}
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function unlockOnGesture() {
    getCtx();
    document.removeEventListener("touchstart", unlockOnGesture, true);
    document.removeEventListener("click", unlockOnGesture, true);
  }
  document.addEventListener("touchstart", unlockOnGesture, true);
  document.addEventListener("click", unlockOnGesture, true);

  function beep(freq, startOffset, duration, type, gainVal) {
    if (!soundEnabled) return;
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainVal || 0.16, ctx.currentTime + startOffset + 0.015);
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
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-TW";
      u.rate = 1.05;
      u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function cleanTailoForLookup(tl) {
    var s = String(tl || "").replace(/【[^】]+】/g, "");
    s = s.split(/又音|\/|／|、/)[0];
    s = s.replace(/[（(][^）)]*[）)]/g, "");
    return s.trim().toLowerCase();
  }

  function cleanTailoForTts(tl) {
    var s = String(tl || "").replace(/【[^】]+】/g, "");
    s = s.split(/又音|\/|／|、/)[0];
    s = s.replace(/[（(][^）)]*[）)]/g, "");
    s = s.replace(/…+|\.\.\./g, " ");
    return s.trim();
  }

  function moeMp3Url(cid) {
    var n = Number(cid);
    if (!n || n <= 0) return "";
    return "https://sutian.moe.edu.tw/media/senn/mp3/imtong/subak/" + Math.floor(n / 1000) + "/" + n + ".mp3";
  }

  function getSharedAudio() {
    if (!sharedTaigiAudio) {
      sharedTaigiAudio = document.createElement("audio");
      sharedTaigiAudio.setAttribute("playsinline", "");
      sharedTaigiAudio.setAttribute("webkit-playsinline", "");
      sharedTaigiAudio.preload = "auto";
    }
    return sharedTaigiAudio;
  }

  function applyAudioRate(audio) {
    try {
      audio.preservesPitch = true;
      audio.webkitPreservesPitch = true;
      audio.playbackRate = playbackRate;
    } catch (e) {}
  }

  function playTtsFallback(cleanText, onStatus, myToken) {
    if (myToken !== playToken) return;
    var audio = getSharedAudio();
    var url = "https://hapsing.ithuan.tw/bangtsam?taibun=" + encodeURIComponent(cleanText);
    var rateTag = playbackRate < 0.95 ? "（0.8x 慢速）" : "";
    if (onStatus) onStatus("🔊 載入台語語音中…");

    audio.onloadedmetadata = function() { applyAudioRate(audio); };
    audio.onplaying = function() {
      if (myToken !== playToken) return;
      applyAudioRate(audio);
      if (onStatus) onStatus("🤖 語音合成示範" + rateTag + "：" + cleanText.slice(0, 26));
    };
    audio.onended = function() {
      if (myToken === playToken && onStatus) onStatus("");
    };
    audio.onerror = function() {
      if (myToken === playToken && onStatus) onStatus("⚠️ 離線或語音服務暫忙，可點「辭典音」聽教育部真人發音");
    };
    audio.src = url;
    try { audio.load(); } catch (e) {}
    applyAudioRate(audio);
    var p = audio.play();
    if (p && p.catch) {
      p.catch(function() {
        if (myToken === playToken && onStatus) onStatus("⚠️ iOS 請確認未開靜音鍵，再點一次播放");
      });
    }
  }

  function playMoeSequence(cids, partsLabels, labelText, fallbackClean, onStatus, myToken, gapMs) {
    var audio = getSharedAudio();
    var idx = 0;
    var rateTag = playbackRate < 0.95 ? "（0.8x 慢速）" : "";
    var pauseMs = (gapMs && gapMs > 200) ? gapMs : 950;

    function playNext() {
      if (myToken !== playToken) return;
      if (idx >= cids.length) {
        if (onStatus) onStatus("");
        return;
      }
      var cid = cids[idx];
      var url = moeMp3Url(cid);
      var stepTag = cids.length > 1 ? (" (" + (idx + 1) + "/" + cids.length + ") ") : "：";
      var curLbl = (partsLabels && partsLabels[idx]) ? partsLabels[idx] : labelText;
      audio.onloadedmetadata = function() { applyAudioRate(audio); };
      audio.onplaying = function() {
        if (myToken !== playToken) return;
        applyAudioRate(audio);
        if (onStatus) {
          onStatus("🎙️ 教育部真人標準音" + rateTag + stepTag + curLbl);
        }
      };
      audio.onended = function() {
        if (myToken !== playToken) return;
        idx++;
        if (idx < cids.length) {
          seqTimer = setTimeout(playNext, pauseMs);
        } else if (onStatus) {
          onStatus("");
        }
      };
      audio.onerror = function() {
        if (myToken !== playToken) return;
        if (idx === 0 && fallbackClean) {
          playTtsFallback(fallbackClean, onStatus, myToken);
        } else {
          idx++;
          playNext();
        }
      };
      audio.src = url;
      try { audio.load(); } catch (e) {}
      applyAudioRate(audio);
      var p = audio.play();
      if (p && p.catch) {
        p.catch(function() {
          if (myToken === playToken && onStatus) onStatus("⚠️ iOS 請確認未開靜音鍵，再點一次播放");
        });
      }
    }

    if (onStatus) onStatus("🎙️ 載入教育部真人標準音…");
    playNext();
  }

  function resolveMoeCids(tlText, optCid) {
    if (optCid && Number(optCid) > 0) return { cids: [Number(optCid)], labels: [cleanTailoForTts(tlText)] };
    var map = window.MOE_AUDIO_MAP;
    if (!map) return { cids: [], labels: [] };

    // 1. Direct single-word lookup
    var direct = cleanTailoForLookup(tlText);
    if (direct && map[direct]) return { cids: [map[direct]], labels: [cleanTailoForTts(tlText)] };

    // 2. Comma/semicolon separated comparison pairs or example sequence (support up to 8 words, comfortable 950ms+ pause!)
    var rawParts = String(tlText || "").split(/[,，;；]+/);
    var parts = [];
    for (var j = 0; j < rawParts.length; j++) {
      var p = cleanTailoForLookup(rawParts[j]);
      if (p) parts.push(p);
    }
    if (parts.length >= 2 && parts.length <= 8) {
      var found = [];
      for (var i = 0; i < parts.length; i++) {
        if (map[parts[i]]) found.push(map[parts[i]]);
        else return { cids: [], labels: [] };
      }
      return { cids: found, labels: parts };
    }
    return { cids: [], labels: [] };
  }

  function playTaigi(tlText, onStatus, optCid, optGapMs) {
    clearTimeout(seqTimer);
    playToken++;
    var myToken = playToken;
    var clean = cleanTailoForTts(tlText);
    if (!clean && !optCid) {
      if (onStatus) onStatus("無可播放的臺羅拼音");
      return;
    }
    var audio = getSharedAudio();
    try { audio.pause(); } catch (e) {}

    var resolved = resolveMoeCids(tlText, optCid);
    if (resolved.cids.length) {
      playMoeSequence(resolved.cids, resolved.labels, clean || String(tlText || ""), clean, onStatus, myToken, optGapMs);
    } else {
      playTtsFallback(clean, onStatus, myToken);
    }
  }

  return {
    setPrefs: setPrefs,
    setRate: setRate,
    getRate: getRate,
    playCorrect: playCorrect,
    playWrong: playWrong,
    playSuccess: playSuccess,
    playTimerDone: playTimerDone,
    speakCoach: speakCoach,
    playTaigi: playTaigi
  };
})();
