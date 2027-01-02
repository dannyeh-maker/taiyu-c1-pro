// 華語 → 臺灣台語（漢字＋附註臺羅拼音）本機離線智慧翻譯引擎（100% iOS Safari 相容）
window.ZH2TAIGI_ENGINE = (function() {
  var SIMP_TO_TRAD = {
    "这":"這","说":"說","听":"聽","学":"學","没":"沒","们":"們","么":"麼","个":"個",
    "时":"時","会":"會","来":"來","过":"過","对":"對","车":"車","医":"醫","钱":"錢",
    "书":"書","话":"話","饭":"飯","谢":"謝","欢":"歡","气":"氣","电":"電","脑":"腦",
    "机":"機","关":"關","系":"係","现":"現","经":"經","点":"點","东":"東","头":"頭",
    "长":"長","问":"問","题":"題","检":"檢","练":"練","习":"習","写":"寫","读":"讀",
    "语":"語","罗":"羅","为":"為","吗":"嗎","还":"還","进":"進","回":"回","给":"給",
    "帮":"幫","觉":"覺","见":"見","买":"買","卖":"賣","开":"開","门":"門","难":"難",
    "简":"簡","单":"單","样":"樣","别":"別","刚":"剛","总":"總","国":"國","环":"環",
    "健":"健","康":"康","乐":"樂","爱":"愛","体":"體","护":"護","院":"院","药":"藥"
  };

  var EXTRA_PHRASES = {
    "多休息": ["加歇睏", "ke hioh-khùn"],
    "多喝水": ["加啉水", "ke lim-tsuí"],
    "小心一點": ["細膩咧", "sè-jī--leh"],
    "快一點": ["較緊咧", "khah kín--leh"],
    "慢一點": ["較慢咧", "khah bān--leh"],
    "等我一下": ["等我一下", "tán guá tsi̍t-ē"],
    "幫我一下": ["共我鬥相共一下", "kā guá tàu-sann-kāng tsi̍t-ē"],
    "好久不見": ["好久無見", "hó-kú bô kìnn"],
    "沒問題": ["無問題", "bô būn-tê"],
    "非常喜歡": ["足佮意", "tsiok kah-ì"],
    "很喜歡": ["真佮意", "tsin kah-ì"],
    "非常感謝": ["足感謝", "tsiok kám-siā"],
    "非常謝謝": ["足多謝", "tsiok to-siā"],
    "你可以幫我嗎": ["你敢會當共我鬥相共", "lí kám ē-tàng kā guá tàu-sann-kāng"],
    "你可以幫我": ["你會當共我鬥相共", "lí ē-tàng kā guá tàu-sann-kāng"],
    "叫我": ["叫我", "kiò guá"],
    "跟我": ["佮我", "kah guá"],
    "給我": ["予我", "hōo guá"],
    "對我": ["對我", "tuì guá"],
    "覺得": ["感覺", "kám-kak"],
    "認為": ["認為", "jīn-uî"],
    "應該要": ["應該愛", "ing-kai ài"],
    "怎麼說": ["按怎講", "án-tsuánn kóng"],
    "怎麼寫": ["按怎寫", "án-tsuánn siá"],
    "怎麼唸": ["按怎唸", "án-tsuánn liām"],
    "台語怎麼說": ["台語按怎講", "Tâi-gí án-tsuánn kóng"],
    "多少錢": ["偌濟錢", "guā-tsē tsînn"],
    "太貴了": ["傷貴矣", "siunn kuì--ah"],
    "太好了": ["傷好矣", "siunn hó--ah"],
    "太麻煩了": ["傷麻煩矣", "siunn mâ-huân--ah"],
    "太慢了": ["傷慢矣", "siunn bān--ah"],
    "太快了": ["傷緊矣", "siunn kín--ah"],
    "太熱了": ["傷熱矣", "siunn jua̍h--ah"],
    "太冷了": ["傷寒矣", "siunn kuânn--ah"],
    "下雨了": ["落雨矣", "lo̍h-hōo--ah"],
    "餓了": ["腹肚枵矣", "pak-tóo iau--ah"],
    "渴了": ["喙焦矣", "tshuì-ta--ah"],
    "累了": ["忝矣", "thiám--ah"],
    "肚子餓": ["腹肚枵", "pak-tóo iau"],
    "口渴": ["喙焦", "tshuì-ta"],
    "好玩": ["好𨑨迌", "hó tshit-thô"],
    "去玩": ["去𨑨迌", "khì tshit-thô"],
    "出去玩": ["出去𨑨迌", "tshut-khì tshit-thô"],
    "散步": ["散步", "sàn-pōo"],
    "煮飯": ["煮飯", "tsú-pn̄g"],
    "洗澡": ["洗身軀", "sé sin-khu"],
    "刷牙": ["抿喙齒", "bín tshuì-khí"],
    "洗臉": ["洗面", "sé-bīn"],
    "開門": ["開門", "khui-mn̂g"],
    "關門": ["關門", "kuainn-mn̂g"],
    "坐車": ["坐車", "tsē-tshia"],
    "開車": ["駛車", "sái-tshia"],
    "騎車": ["騎車", "khiâ-tshia"],
    "走路": ["行路", "kiânn-lōo"],
    "打電話": ["敲電話", "khà tiān-uē"],
    "接電話": ["接電話", "tsiap tiān-uē"],
    "看電視": ["看電視", "khuànn tiān-sī"],
    "滑手機": ["𨑨迌手機", "tshit-thô tshiú-ki"],
    "用手機": ["用手機", "iōng tshiú-ki"]
  };

  var PUNCT_MAP = {
    "，": ", ", "、": ", ", "。": ". ", "？": "? ", "！": "! ",
    "；": "; ", "：": ": ", ",": ", ", ".": ". ", "?": "? ", "!": "! ", ";": "; ", ":": ": "
  };

  function normInput(raw) {
    var s = String(raw || "").trim();
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      out += SIMP_TO_TRAD[ch] || ch;
    }
    return out;
  }

  function isPunct(ch) {
    return !!PUNCT_MAP[ch];
  }

  function isCJK(ch) {
    var code = ch.charCodeAt(0);
    return (code >= 0x3400 && code <= 0x9FFF) || (code >= 0xF900 && code <= 0xFAFF);
  }

  function lookupDict(sub) {
    if (EXTRA_PHRASES[sub]) {
      return { hz: EXTRA_PHRASES[sub][0], tl: EXTRA_PHRASES[sub][1] };
    }
    var dict = window.ZH2TAIGI_DICT;
    if (dict && Object.prototype.hasOwnProperty.call(dict, sub)) {
      var val = dict[sub];
      if (typeof val === "string") return { hz: sub, tl: val };
      if (Array.isArray(val) && val.length >= 2) return { hz: val[0], tl: val[1] };
    }
    return null;
  }

  function lookupSingleChar(ch) {
    var hdict = window.HANZI_DICT;
    if (!hdict || !Object.prototype.hasOwnProperty.call(hdict, ch)) {
      return { hz: ch, tl: ch };
    }
    var entry = hdict[ch];
    if (typeof entry === "string") {
      return { hz: ch, tl: entry.split("/")[0].trim() };
    }
    if (Array.isArray(entry) && entry.length) {
      // Prefer 【白】 colloquial reading for everyday Mandarin->Taigi sentence translation
      var pick = entry[0][0];
      for (var i = 0; i < entry.length; i++) {
        if (String(entry[i][0]).indexOf("【白】") !== -1) {
          pick = entry[i][0];
          break;
        }
      }
      var clean = String(pick || "").replace(/【[^】]+】/g, "").split("/")[0].trim();
      return { hz: ch, tl: clean || ch };
    }
    return { hz: ch, tl: ch };
  }

  function capFirst(str) {
    if (!str) return "";
    // Handle leading accented vowels cleanly
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function translateSentence(rawText) {
    var text = normInput(rawText);
    if (!text) return { tokens: [], hanzi: "", tailo: "", swaps: [] };

    var tokens = [];
    var swaps = [];
    var swapSeen = {};
    var i = 0;
    var n = text.length;
    var hasKamInClause = false;

    while (i < n) {
      var ch = text.charAt(i);

      // Whitespace
      if (/\s/.test(ch)) {
        i++;
        continue;
      }

      // Punctuation
      if (isPunct(ch)) {
        tokens.push({ src: ch, hz: ch, tl: PUNCT_MAP[ch], kind: "punct", swapped: false });
        if (ch === "。" || ch === "？" || ch === "！" || ch === "." || ch === "?" || ch === "!") {
          hasKamInClause = false;
        }
        i++;
        continue;
      }

      // ASCII / numbers chunk (e.g. C1, B1, 15, LINE)
      if (/[A-Za-z0-9]/.test(ch)) {
        var j = i;
        while (j < n && /[A-Za-z0-9._+-]/.test(text.charAt(j))) j++;
        var chunk = text.slice(i, j);
        tokens.push({ src: chunk, hz: chunk, tl: chunk, kind: "ascii", swapped: false });
        i = j;
        continue;
      }

      // Clause-final particle check (when followed by punct or end of string)
      var nextCh = (i + 1 < n) ? text.charAt(i + 1) : "";
      var atClauseEnd = (i + 1 >= n) || isPunct(nextCh) || /\s/.test(nextCh);

      if (atClauseEnd && ch === "了") {
        tokens.push({ src: "了", hz: "矣", tl: "--ah", kind: "particle", swapped: true });
        if (!swapSeen["了"]) { swapSeen["了"] = true; swaps.push("句尾「了」→ 矣 (--ah)"); }
        i++;
        continue;
      }
      if (atClauseEnd && ch === "嗎") {
        if (!hasKamInClause) {
          tokens.push({ src: "嗎", hz: "無", tl: "--bô", kind: "particle", swapped: true });
          if (!swapSeen["嗎"]) { swapSeen["嗎"] = true; swaps.push("句尾「嗎」→ 無 (--bô)"); }
        }
        i++;
        continue;
      }
      if (atClauseEnd && ch === "吧") {
        tokens.push({ src: "吧", hz: "啦", tl: "--lah", kind: "particle", swapped: true });
        if (!swapSeen["吧"]) { swapSeen["吧"] = true; swaps.push("句尾「吧」→ 啦 (--lah)"); }
        i++;
        continue;
      }
      if (atClauseEnd && ch === "呢") {
        tokens.push({ src: "呢", hz: "呢", tl: "--neh", kind: "particle", swapped: false });
        i++;
        continue;
      }
      if (atClauseEnd && (ch === "喔" || ch === "哦")) {
        tokens.push({ src: ch, hz: "喔", tl: "--ooh", kind: "particle", swapped: false });
        i++;
        continue;
      }

      // Longest-match dictionary lookup (length 6 down to 1)
      var matched = null;
      var matchedSub = "";
      var maxL = Math.min(6, n - i);
      for (var L = maxL; L >= 1; L--) {
        var sub = text.slice(i, i + L);
        var hit = lookupDict(sub);
        if (hit) {
          matched = hit;
          matchedSub = sub;
          break;
        }
      }

      if (matched) {
        var sw = matched.hz !== matchedSub;
        if (matched.hz.indexOf("敢") !== -1) hasKamInClause = true;
        tokens.push({ src: matchedSub, hz: matched.hz, tl: matched.tl, kind: "word", swapped: sw });
        if (sw && matchedSub.length >= 2 && !swapSeen[matchedSub]) {
          swapSeen[matchedSub] = true;
          swaps.push(matchedSub + " → " + matched.hz + " (" + matched.tl + ")");
        }
        i += matchedSub.length;
      } else if (isCJK(ch)) {
        var sc = lookupSingleChar(ch);
        tokens.push({ src: ch, hz: sc.hz, tl: sc.tl, kind: "char", swapped: false });
        i++;
      } else {
        tokens.push({ src: ch, hz: ch, tl: ch, kind: "other", swapped: false });
        i++;
      }
    }

    // Assemble final Hanzi & properly formatted Tâi-lô strings
    var hzOut = "";
    var tlOut = "";
    var needCap = true;
    for (var k = 0; k < tokens.length; k++) {
      var tk = tokens[k];
      hzOut += tk.hz;
      if (tk.kind === "punct") {
        tlOut = tlOut.replace(/\s+$/, "") + tk.tl;
        if (tk.src === "。" || tk.src === "？" || tk.src === "！" || tk.src === "." || tk.src === "?" || tk.src === "!") {
          needCap = true;
        }
      } else if (tk.kind === "particle" && tk.tl.indexOf("--") === 0) {
        tlOut = tlOut.replace(/\s+$/, "") + tk.tl + " ";
      } else {
        var piece = needCap ? capFirst(tk.tl) : tk.tl;
        if (tlOut && !/[\s(「]$/.test(tlOut)) tlOut += " ";
        tlOut += piece;
        needCap = false;
      }
    }

    return {
      tokens: tokens,
      hanzi: hzOut.trim(),
      tailo: tlOut.trim(),
      swaps: swaps
    };
  }

  return {
    translate: translateSentence
  };
})();
