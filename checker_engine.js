// C1 臺灣台語「立即檢核與回饋引擎」（100% 離線即時運行）
// 依據：教育部《臺灣台語推薦用字700字表》(113年8月修正) & 《臺灣台語羅馬字拼音方案使用手冊》(113年8月修訂)

window.TAIYU_CHECKER = (function() {
  // 高信賴度官方異用字地雷（避免誤判合法詞彙，只抓高頻確定扣分寫法）
  const VARIANT_TRAPS = [
    { bad: "毋閣", good: "毋過", tl: "m̄-koh", reason: "教育部700字 #335 推薦用字為「毋過」（不可寫毋閣）" },
    { bad: "會凍", good: "會當", tl: "ē-tàng", reason: "教育部700字 #067 推薦用字為「會當」（不可寫會凍）" },
    { bad: "袂凍", good: "袂當", tl: "bē-tàng", reason: "教育部700字 #039 推薦用字為「袂當」（不可寫袂凍）" },
    { bad: "𣍐", good: "袂", tl: "bē", reason: "教育部700字 #038 推薦用字為「袂」" },
    { bad: "安捏", good: "按呢", tl: "án-ne", reason: "教育部700字 #013 推薦用字為「按呢」" },
    { bad: "安呢", good: "按呢", tl: "án-ne", reason: "教育部700字 #013 推薦用字為「按呢」" },
    { bad: "這呢", good: "遮爾", tl: "tsiah-nī", reason: "教育部700字 #650 推薦用字為「遮爾」" },
    { bad: "遮呢", good: "遮爾", tl: "tsiah-nī", reason: "教育部700字 #650 推薦用字為「遮爾」" },
    { bad: "即爾", good: "遮爾", tl: "tsiah-nī", reason: "教育部700字 #650 推薦用字為「遮爾」" },
    { bad: "遐呢", good: "遐爾", tl: "hiah-nī", reason: "教育部700字 #102 推薦用字為「遐爾」" },
    { bad: "許呢", good: "遐爾", tl: "hiah-nī", reason: "教育部700字 #102 推薦用字為「遐爾」" },
    { bad: "赫爾", good: "遐爾", tl: "hiah-nī", reason: "教育部700字 #102 推薦用字為「遐爾」" },
    { bad: "即馬", good: "這馬", tl: "tsit-má", reason: "教育部700字 #669 推薦用字為「這馬」" },
    { bad: "這碼", good: "這馬", tl: "tsit-má", reason: "教育部700字 #669 推薦用字為「這馬」" },
    { bad: "這嘛", good: "這馬", tl: "tsit-má", reason: "教育部700字 #669 推薦用字為「這馬」" },
    { bad: "做夥", good: "做伙", tl: "tsò-hué", reason: "教育部700字 #675 推薦用字為「做伙」" },
    { bad: "作夥", good: "做伙", tl: "tsò-hué", reason: "教育部700字 #675 推薦用字為「做伙」" },
    { bad: "事志", good: "代誌", tl: "tāi-tsì", reason: "教育部700字 #490 推薦用字為「代誌」" },
    { bad: "家治", good: "家己", tl: "ka-tī", reason: "教育部700字 #174 推薦用字為「家己」" },
    { bad: "知識", good: "智識", tl: "tì-sik", reason: "教育部700字 #537 推薦用字為「智識」" },
    { bad: "尚好", good: "上好", tl: "siōng hó", reason: "教育部700字 #459 表「最」推薦用字為「上」（非尚）" },
    { bad: "尚濟", good: "上濟", tl: "siōng tsē", reason: "教育部700字 #459 表「最」推薦用字為「上」" },
    { bad: "尚大", good: "上大", tl: "siōng tuā", reason: "教育部700字 #459 表「最」推薦用字為「上」" },
    { bad: "尚重要", good: "上重要", tl: "siōng tiōng-iàu", reason: "教育部700字 #459 表「最」推薦用字為「上」" },
    { bad: "卡好", good: "較好", tl: "khah hó", reason: "教育部700字 #207 推薦用字為「較」（非卡）" },
    { bad: "卡濟", good: "較濟", tl: "khah tsē", reason: "教育部700字 #207 推薦用字為「較」" },
    { bad: "卡緊", good: "較緊", tl: "khah kín", reason: "教育部700字 #207 推薦用字為「較」" },
    { bad: "卡大", good: "較大", tl: "khah tuā", reason: "教育部700字 #207 推薦用字為「較」" },
    { bad: "擱再", good: "閣再", tl: "koh-tsài", reason: "教育部700字 #262 推薦用字為「閣」（非擱）" },
    { bad: "猶擱", good: "猶閣", tl: "iáu-koh", reason: "教育部700字 #262 推薦用字為「閣」" },
    { bad: "益是", good: "抑是", tl: "a̍h-sī", reason: "教育部700字 #007 推薦用字為「抑是」" },
    { bad: "惡霸", good: "壓霸", tl: "ah-pà", reason: "教育部700字 #005 推薦用字為「壓霸」" },
    { bad: "好嘉哉", good: "好佳哉", tl: "hó-ka-tsài", reason: "教育部700字 #118 推薦用字為「好佳哉」" },
    { bad: "好佳在", good: "好佳哉", tl: "hó-ka-tsài", reason: "教育部700字 #118 推薦用字為「好佳哉」" },
    { bad: "干單", good: "干焦", tl: "kan-na", reason: "教育部700字 #188 推薦用字為「干焦」" },
    { bad: "干但", good: "干焦", tl: "kan-na", reason: "教育部700字 #188 推薦用字為「干焦」" },
    { bad: "乾焦", good: "干焦", tl: "kan-na", reason: "教育部700字 #188 推薦用字為「干焦」" },
    { bad: "老伙仔", good: "老歲仔", tl: "lāu-huè-á", reason: "教育部700字 #302 推薦用字為「老歲仔」" },
    { bad: "搰力", good: "骨力", tl: "kut-la̍t", reason: "教育部700字 #286 推薦用字為「骨力」" },
    { bad: "親成", good: "親情", tl: "tshin-tsiânn", reason: "教育部700字 #613 推薦用字為「親情」" },
    { bad: "歸氣", good: "規氣", tl: "kui-khì", reason: "教育部700字 #284 推薦用字為「規氣」" },
    { bad: "湊相共", good: "鬥相共", tl: "tàu-sann-kāng", reason: "教育部700字 #502 推薦用字為「鬥相共」" },
    { bad: "搭相共", good: "鬥相共", tl: "tàu-sann-kāng", reason: "教育部700字 #502 推薦用字為「鬥相共」" },
    { bad: "啥麼", good: "啥物", tl: "siánn-mih", reason: "教育部700字 #443 推薦用字為「啥物」" },
    { bad: "啥乜", good: "啥物", tl: "siánn-mih", reason: "教育部700字 #443 推薦用字為「啥物」" },
    { bad: "叨位", good: "佗位", tl: "tó-uī", reason: "教育部700字 #564 推薦用字為「佗位」" },
    { bad: "查甫", good: "查埔", tl: "tsa-poo", reason: "教育部700字 #576 推薦用字為「查埔」" },
    { bad: "請裁", good: "凊彩", tl: "tshìn-tshái", reason: "教育部700字 #614 推薦用字為「凊彩」" },
    { bad: "囝仔", good: "囡仔", tl: "gín-á", reason: "教育部700字 #077 推薦用字為「囡仔」" },
    { bad: "視大", good: "序大", tl: "sī-tuā", reason: "教育部700字 #436 推薦用字為「序大」" },
    { bad: "怹", good: "𪜶", tl: "in", reason: "教育部700字 #149 推薦用字為「𪜶」（或寫臺羅 in）" },
    { bad: "無采", good: "無彩", tl: "bô-tshái", reason: "教育部700字 #052 推薦用字為「無彩」" },
    { bad: "合意", good: "佮意", tl: "kah-ì", reason: "教育部700字 #181 推薦用字為「佮意」" },
    { bad: "愜意", good: "佮意", tl: "kah-ì", reason: "教育部700字 #181 表喜歡推薦用字為「佮意」" },
    { bad: "假若", good: "敢若", tl: "ká-ná", reason: "教育部700字 #176 表好像推薦用字為「敢若」" }
  ];

  // 華語直譯腔（C 卷評分重點扣分／降等項目）
  const MANDARIN_TRAPS = [
    { bad: "如果", good: "若（是）", tl: "nā-sī", tip: "台語假設句用「若／若是……，就……」最道地" },
    { bad: "但是", good: "毋過", tl: "m̄-koh", tip: "多用「毋過」或「顛倒」能立刻提升台語道地度" },
    { bad: "可是", good: "毋過", tl: "m̄-koh", tip: "台語書面轉折優先寫「毋過」" },
    { bad: "不僅", good: "毋但", tl: "m̄-nā", tip: "遞進句型用「毋但……，閣……」" },
    { bad: "而且", good: "閣", tl: "koh", tip: "台語遞進常接「閣／閣再」" },
    { bad: "沒辦法", good: "無法度", tl: "bô huat-tōo", tip: "「辦法」在台語自然寫成「法度」" },
    { bad: "沒有辦法", good: "無法度", tl: "bô huat-tōo", tip: "「無法度」最符合台語語感" },
    { bad: "有辦法", good: "有法度", tl: "ū huat-tōo", tip: "「有法度」比華語直譯更道地" },
    { bad: "越來越", good: "愈來愈", tl: "jú lâi jú", tip: "教育部700字 #167 推薦用字為「愈」" },
    { bad: "每個人", good: "逐个人", tl: "ta̍k ê lâng", tip: "台語用「逐个人」表每個人" },
    { bad: "大家", good: "逐家", tl: "ta̍k-ke", tip: "注意！台語「大家」是婆婆(ta-ke)，指眾人請寫「逐家」" },
    { bad: "什麼", good: "啥物", tl: "siánn-mih", tip: "台語推薦用字為「啥物」" },
    { bad: "怎麼", good: "按怎", tl: "án-tsuánn", tip: "台語推薦用字為「按怎」" },
    { bad: "非常", good: "真／誠", tl: "tsin / tsiânn", tip: "可改用「真、誠、足、遮爾」更有台語味" },
    { bad: "沒有", good: "無", tl: "bô", tip: "台語否定存在用「無」（bô）" },
    { bad: "一起", good: "做伙", tl: "tsò-hué", tip: "台語共同做某事用「做伙／鬥陣」" },
    { bad: "慢慢地", good: "沓沓仔", tl: "ta̍uh-ta̍uh-á", tip: "台語用「沓沓仔」或「慢慢仔」" },
    { bad: "逐漸", good: "沓沓仔", tl: "ta̍uh-ta̍uh-á", tip: "「沓沓仔」是 C 卷高分書面詞" },
    { bad: "經常", good: "定定", tl: "tiānn-tiānn", tip: "台語常用「定定」表常常" },
    { bad: "常常", good: "定定", tl: "tiānn-tiānn", tip: "台語常用「定定」表常常" },
    { bad: "只有", good: "干焦", tl: "kan-na", tip: "表僅僅可用「干焦」" },
    { bad: "必須要", good: "著愛", tl: "tio̍h-ài", tip: "台語表必須寫「著愛」或「定著愛」" },
    { bad: "一定要", good: "定著愛", tl: "tiānn-tio̍h ài", tip: "「定著愛」更有台語書面韻味" },
    { bad: "吃飯", good: "食飯", tl: "tsia̍h-pn̄g", tip: "教育部推薦用字為「食」（不用吃）" },
    { bad: "例如", good: "親像講", tl: "tshin-tshiūnn kóng", tip: "台語舉例用「親像講／可比講」更自然" },
    { bad: "告訴", good: "共…講", tl: "kā ... kóng", tip: "台語用「共人講」而非華語「告訴」" },
    { bad: "現在", good: "這馬", tl: "tsit-má", tip: "文章破題用「這馬／現此時」更顯台語道地度" }
  ];

  // C1 加分論述詞／連接詞／道地語彙（中羅雙偵測，避免 \b 對有調符母音失效）
  const C1_CONNECTORS = [
    { label: "這馬 / tsit-má", re: /這馬|tsit-má/i },
    { label: "毋過 / m̄-koh", re: /毋過|m̄-koh/i },
    { label: "毋但…閣 / m̄-nā", re: /毋但|m̄-nā/i },
    { label: "顛倒 / tian-tò", re: /顛倒|tian-tò/i },
    { label: "親像 / tshin-tshiūnn", re: /親像|tshin-tshiūnn/i },
    { label: "抑是 / a̍h-sī", re: /抑是|(?:a̍h|ia̍h|iah)-sī/i },
    { label: "若（是） / nā", re: /若是|若無|(?:^|[\s,，。])nā(?:-sī)?(?=[\s,，。]|$)/i },
    { label: "會當 / ē-tàng", re: /會當|ē-tàng/i },
    { label: "袂當 / bē-tàng", re: /袂當|bē-tàng/i },
    { label: "無法度 / bô huat-tōo", re: /無法度|有法度|huat-tōo/i },
    { label: "沓沓仔 / ta̍uh-ta̍uh-á", re: /沓沓仔|ta̍uh-ta̍uh-á/i },
    { label: "定著 / tiānn-tio̍h", re: /定著|tiānn-tio̍h/i },
    { label: "總講一句 / tsóng kóng", re: /總講一句|tsóng kóng/i },
    { label: "猶原 / iu-guân", re: /猶原|iu-guân/i },
    { label: "愈來愈 / jú lâi jú", re: /愈來愈|jú lâi jú/i },
    { label: "遮爾 / tsiah-nī", re: /遮爾|遐爾|(?:tsiah|hiah)-nī/i }
  ];

  const C1_PROVERBS_RE = [
    { label: "食果子，拜樹頭", re: /食果子|拜樹頭|kué-tsí.*tshiū-thâu/i },
    { label: "有站節", re: /有站節|站節|tsām-tsat/i },
    { label: "照起工", re: /照起工|tsiàu-khí-kang/i },
    { label: "無較縒", re: /無較縒|bô-khah-tsua̍h/i },
    { label: "戲棚跤徛久", re: /戲棚跤|hì-pênn-kha/i },
    { label: "拍斷手骨顛倒勇", re: /拍斷手骨|phah-tn̄g tshiú-kut/i },
    { label: "三日無餾", re: /三日無餾|sann ji̍t bô liū/i },
    { label: "鬥相共", re: /鬥相共|tàu-sann-kāng/i },
    { label: "盤撋", re: /盤撋|puânn-nuá/i },
    { label: "頭殼疼", re: /頭殼疼|thâu-khak-thiànn/i },
    { label: "人咧做，天咧看", re: /人咧做|lâng teh tsò/i },
    { label: "一枝草，一點露", re: /一枝草|tsi̍t ki tsháu/i }
  ];

  function countHanlo(text) {
    const hanzi = (text.match(/[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/gu) || []).length;
    const latin = text.replace(/[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]/gu, " ");
    const tokens = latin.split(/[\s\-\.,;:!?"'()「」『』、，。！？；：—]+/).filter(t => /[a-zA-Z]/.test(t));
    return { hanzi, syll: tokens.length, total: hanzi + tokens.length };
  }

  function analyzeDraft(text, promptObj, goalMode) {
    const isC2Mode = goalMode === "C2";
    const trimmed = (text || "").trim();
    const counts = countHanlo(trimmed);
    const errors = [];   // 扣分必改項（支援一鍵替換）
    const advises = [];  // 升級建議項
    const praises = [];  // 正向亮點回饋

    if (counts.total < 15) {
      return {
        tooShort: true,
        goalMode: isC2Mode ? "C2" : "C1",
        counts,
        score: 0,
        grade: "尚未達檢核字數",
        subScores: { length: 0, vocab: 0, tailo: 0, depth: 0 },
        errors: [{ type: "len", msg: "目前字數還太少（不到 15 字），至少寫 2～3 句後再按檢核，就能看到完整的診斷報告！" }],
        advises: [],
        praises: []
      };
    }

    // 1. 篇幅與段落（20分）
    const isLong = promptObj && promptObj.minutes >= 25;
    const isMidC2 = promptObj && promptObj.minutes === 20;
    const targetMin = isLong ? 250 : isMidC2 ? 180 : 150;
    const targetMax = isLong ? 300 : isMidC2 ? 250 : 200;
    const paras = trimmed.split(/\n+/).map(s => s.trim()).filter(Boolean);
    let lenScore = 0;

    if (counts.total >= targetMin && counts.total <= targetMax + 60) {
      lenScore = 16;
      praises.push(`字數達標（目前約 ${counts.total} 字，符合 ${targetMin}～${targetMax} 字規格）。`);
    } else if (counts.total >= Math.round(targetMin * 0.7)) {
      lenScore = 11;
      advises.push(`字數略少（目前約 ${counts.total} 字），建議再補約 ${targetMin - counts.total} 字達到 ${targetMin} 字門檻。`);
    } else if (counts.total > targetMax + 60) {
      lenScore = 14;
      advises.push(`篇幅偏長（約 ${counts.total} 字），正式考試 60 分鐘要寫 3 題，建議精簡節奏控制在 ${targetMax} 字上下。`);
    } else {
      lenScore = Math.max(4, Math.round((counts.total / targetMin) * 12));
      errors.push({ type: "len", msg: `字數明顯不足（目前約 ${counts.total} 字，本題目標 ${targetMin}～${targetMax} 字），容易在內容充實度被扣分。` });
    }

    if ((isLong && paras.length >= 3) || (!isLong && paras.length >= 2)) {
      lenScore += 4;
      praises.push(`段落層次清楚（共分 ${paras.length} 段），利於閱卷老師抓出起承轉合。`);
    } else {
      advises.push(`目前只有 ${paras.length} 段，建議分成 ${isLong ? "3～4" : "2"} 段（先表態＋理由，再提具體做法與總結），結構分數會更高。`);
    }

    // 2. 異用字與華語腔掃描（30分）
    let vocabScore = 30;
    const hitVariants = [];
    for (const v of VARIANT_TRAPS) {
      if (trimmed.includes(v.bad)) {
        hitVariants.push(v);
        vocabScore -= 5;
        errors.push({
          type: "variant",
          bad: v.bad,
          good: v.good,
          msg: `異用字「${v.bad}」→ 應改為推薦用字「${v.good}」（${v.tl}）。${v.reason}`
        });
      }
    }

    const hitMandarin = [];
    for (const m of MANDARIN_TRAPS) {
      if (trimmed.includes(m.bad)) {
        hitMandarin.push(m);
        vocabScore -= 3;
        advises.push({
          bad: m.bad,
          good: m.good.split("／")[0],
          msg: `偵測到華語腔「${m.bad}」→ 建議改用「${m.good}」（${m.tl}）：${m.tip}`
        });
      }
    }
    vocabScore = Math.max(6, vocabScore);
    if (hitVariants.length === 0) {
      praises.push("未偵測到常見教育部推薦用字「異用字」地雷！");
    }
    if (hitMandarin.length === 0 && counts.hanzi >= 15) {
      praises.push("漢字用語自然，沒有明顯華語直譯詞。");
    }

    // 3. 臺羅連字號與拼寫規範（25分）
    let tailoScore = 25;
    const tailoIssues = [];
    if (counts.syll > 0) {
      // 3a. 輕聲符前多空格
      if (/\s--/.test(trimmed)) {
        tailoScore -= 5;
        tailoIssues.push({
          bad: " --", good: "--",
          msg: "輕聲符「--」前面不可留空格（台語A.pdf p.48），例如應寫 tsáu--tshut-khì 而非 tsáu --tshut-khì。"
        });
      }
      // 3b. 指示詞/數詞+量詞誤連寫（相容非 ASCII 調符邊界）
      const demRe = /(?:^|[\s,，。！？；：、""''「」()—])((?:tsit|hit|tó|sann|nn̄g|sì|gōo|la̍k|tshit|peh|káu)-(?:ê|pún|ki|tiunn|hāng|kiānn))(?=$|[\s,，。！？；：、""''「」()—])/gi;
      const demMatches = [];
      let dm;
      while ((dm = demRe.exec(trimmed)) !== null) demMatches.push(dm[1]);
      if (demMatches.length) {
        const uniq = [...new Set(demMatches)];
        tailoScore -= Math.min(8, uniq.length * 4);
        uniq.forEach(w => {
          const fixed = w.replace("-", " ");
          tailoIssues.push({
            bad: w, good: fixed,
            msg: `「${w}」為指示詞／數詞＋量詞，依台語A.pdf p.52-53 應分寫為「${fixed}」。`
          });
        });
      }
      // 3c. 助動詞/副詞/結構助詞誤連寫（相容非 ASCII 調符邊界）
      const auxRe = /(?:^|[\s,，。！？；：、""''「」()—])((?:beh|tsin|lóng|siōng|khah)-(?:khì|lâi|tsò|kóng|hó|tsē|tuā|suí|ū|sī)|(?:guá|lí|i|lán|guán|lín|in)-ê)(?=$|[\s,，。！？；：、""''「」()—])/gi;
      const auxMatches = [];
      let am;
      while ((am = auxRe.exec(trimmed)) !== null) auxMatches.push(am[1]);
      if (auxMatches.length) {
        const uniq = [...new Set(auxMatches)];
        tailoScore -= Math.min(8, uniq.length * 4);
        uniq.forEach(w => {
          const fixed = w.replace("-", " ");
          tailoIssues.push({
            bad: w, good: fixed,
            msg: `「${w}」中助動詞／副詞／結構助詞「的」應與前後詞分寫，改為「${fixed}」（台語A.pdf p.51-54）。`
          });
        });
      }
      // 3d. 調符位置誤標
      const badTone = trimmed.match(/[aAeEoO](?:[íìîīÍÌÎĪ]|i\u030D)|[iI](?:[úùûūÚÙÛŪ]|u\u030D)|(?:[íìîīÍÌÎĪ]|i\u030D)[uU]|(?:[úùûūÚÙÛŪ]|u\u030D)[iI]|[oO][óòôōÓÒÔŌ]|[nN][ǵĝ]/g);
      if (badTone) {
        // Note: i+toned u (iû) is CORRECT, u+toned i (uī) is CORRECT! Only flag toned-i + u (íu) and toned-u + i (úi)!
        const realBad = trimmed.match(/[aAeEoO](?:[íìîīÍÌÎĪ]|i\u030D)|(?:[íìîīÍÌÎĪ]|i\u030D)[uU]|(?:[úùûūÚÙÛŪ]|u\u030D)[iI]|[oO][óòôōÓÒÔŌ]|[nN][ǵĝ]/g);
        if (realBad) {
          tailoScore -= 5;
          tailoIssues.push({
            msg: `偵測到疑似調符標錯位置（${[...new Set(realBad)].slice(0, 4).join("、")}）：臺羅優先順序為 a > oo > e,o > i,u；iu 標 u（iû）、ui 標 i（uī）、oo 標第一個 o（thôo）。`
          });
        }
      }
      // 3e. POJ 舊拼寫混入
      const pojHits = trimmed.match(/\bchh?[aeiou][a-z]*|\b[a-z]*(?:oa|oe)[a-z]*|o[\u0358·]|ⁿ/gi);
      if (pojHits) {
        const filteredPoj = pojHits.filter(w => !/^(coach|goal|road|poem|does|goes|shoes|poet)$/i.test(w));
        if (filteredPoj.length) {
          tailoScore -= 5;
          tailoIssues.push({
            msg: `偵測到疑似教會羅馬字(POJ)拼法（${[...new Set(filteredPoj)].slice(0, 4).join("、")}）：教育部認證規定用臺羅正式版（ch→ts、chh→tsh、oa→ua、oe→ue、o͘→oo、ⁿ→nn）。`
          });
        }
      }
      // 3f. 數字標調提醒
      const numTones = trimmed.match(/\b[a-z]{1,6}[1234578]\b/gi);
      if (numTones && numTones.length >= 2) {
        advises.push(`偵測到數字標調（如 ${numTones.slice(0, 3).join("、")}）：練習很方便，但正式手寫考卷請記得改寫成正式調符（á à â ā a̍）！`);
      }

      tailoIssues.forEach(it => errors.push(Object.assign({ type: "tailo" }, it)));
      if (tailoIssues.length === 0) {
        praises.push("臺羅連字符、輕聲與調符規則檢核全數過關！");
      }
    }
    tailoScore = Math.max(5, tailoScore);

    // 4. C1 論述豐富度＆加分詞偵測（25分）
    const hitConns = C1_CONNECTORS.filter(c => c.re.test(trimmed)).map(c => c.label);
    const hitProvs = C1_PROVERBS_RE.filter(p => p.re.test(trimmed)).map(p => p.label);

    // Prompt keywords hit
    let hitKw = [];
    let missKw = [];
    if (promptObj && Array.isArray(promptObj.keywords)) {
      promptObj.keywords.forEach(k => {
        const hz = k.split("(")[0].trim();
        const tlMatch = k.match(/\(([^)]+)\)/);
        const tl = tlMatch ? tlMatch[1].trim() : "";
        const found = (hz && trimmed.includes(hz)) || (tl && trimmed.toLowerCase().includes(tl.toLowerCase()));
        if (found) hitKw.push(k);
        else missKw.push(k);
      });
    }

    let depthScore = Math.min(14, hitConns.length * 3.5) + Math.min(7, hitKw.length * 2.5) + Math.min(4, hitProvs.length * 4);
    depthScore = Math.round(Math.min(25, depthScore));

    if (hitConns.length >= 3) {
      praises.push(`成功運用 ${hitConns.length} 組道地台語論述連接詞（${hitConns.slice(0, 4).join("、")}）。`);
    } else {
      advises.push(`目前僅偵測到 ${hitConns.length} 組高階台語連接詞，建議多加入「毋過、毋但…閣、顛倒、親像講、總講一句」拉開 C1 層次！`);
    }
    if (hitProvs.length > 0) {
      praises.push(`加分亮點！融入道地俗諺／熟語：${hitProvs.join("、")}。`);
    } else {
      advises.push("還沒套用俗諺或四字語：點下方「📖 語料 → 💎 加分俗諺」挑 1 句貼進文章結尾，能直接幫 C1 加分！");
    }
    if (missKw.length > 0 && hitKw.length < 3) {
      advises.push(`本題高分關鍵詞還可補入：${missKw.slice(0, 3).join("、")}。`);
    }

    // 5. C2 嚴格模式加碼檢核（精準用字、重複率、摘要扣題、修辭文采）
    let c2Penalty = 0;
    if (isC2Mode) {
      // 5a. 檢查精準台語道地動詞／高階詞彙（C2 細微語意辨析）
      const c2PreciseRe = /𤆬|紮|捀|攑|夯|囥|攢|撨|摒|斟酌|放捔|數念|有站節|照起工|盤撋|無較縒|tshuā|tsah|phâng|gia̍h|khǹg|tshuân|tshiâu|piànn|tsim-tsiok|siàu-liām/gi;
      const c2PreciseHits = [...new Set(trimmed.match(c2PreciseRe) || [])];
      if (c2PreciseHits.length >= 2) {
        praises.push(`🏆 C2 精準用字亮點：運用了「${c2PreciseHits.slice(0, 4).join("、")}」展現細微語意掌握！`);
      } else {
        c2Penalty += 3;
        advises.push("🏆 [C2 嚴格檢核] 精準台語書面動詞偏少，建議融入「斟酌、撨、攢、囥、放捔、盤撋、照起工、有站節」提升文采！");
      }

      // 5b. 詞彙重複率檢核
      const repChecks = ["真", "這馬", "問題", "但是", "所以"];
      const overused = repChecks.filter(w => (trimmed.split(w).length - 1) >= 5);
      if (overused.length) {
        c2Penalty += 3;
        advises.push(`🏆 [C2 嚴格檢核] 「${overused.join("、")}」出現次數偏高（≥5次），C2 級建議輪替近義詞（如真→誠/足/遮爾、這馬→現此時）避免單調！`);
      }

      // 5c. C2 改寫／摘要題原文核心扣題檢查
      if (promptObj && Array.isArray(promptObj.summaryAnchors)) {
        const hitAnchors = promptObj.summaryAnchors.filter(a => trimmed.toLowerCase().includes(a.toLowerCase()));
        if (hitAnchors.length >= 3) {
          praises.push(`🏆 C2 改寫／摘要扣題精準（確實涵蓋原文核心：${hitAnchors.slice(0, 4).join("、")}）。`);
        } else {
          c2Penalty += 4;
          errors.push({ type: "c2", msg: `🏆 [C2 摘要扣題不足] 評論改寫題須先精準摘要或轉化原文核心（如：${promptObj.summaryAnchors.slice(0, 4).join("、")}），避免離題空談！` });
        }
      }

      // 5d. 修辭／思辨結構加分檢查（設問、對比雙面論述）
      if (/[？?]|對正面|反面|一方面|另一方面|表面上|毋但.*閣/.test(trimmed)) {
        praises.push("🏆 C2 思辨與修辭亮點：具備設問或雙面／遞進論述層次！");
      } else {
        advises.push("🏆 [C2 嚴格檢核] 建議加入一句設問（…敢毋是按呢？）或「對正面…從反面…」雙面思辨，拉高修辭分！");
      }
    }

    const totalScore = Math.max(0, Math.min(100, Math.round(lenScore + vocabScore + tailoScore + depthScore - c2Penalty)));
    let grade = "B1 基礎起跑（繼續打底）";
    let gradeColor = "danger";
    if (isC2Mode) {
      if (totalScore >= 85) { grade = "C2 專業級達標 🏆"; gradeColor = "success"; }
      else if (totalScore >= 72) { grade = "C1 穩過（衝 C2 差一步！）"; gradeColor = "accent"; }
      else if (totalScore >= 56) { grade = "B2 中高級（距 C2 仍需提昇）"; gradeColor = "accent"; }
    } else {
      if (totalScore >= 86) { grade = "C2 專業水準 🌟"; gradeColor = "success"; }
      else if (totalScore >= 72) { grade = "C1 高級達標 ✅"; gradeColor = "success"; }
      else if (totalScore >= 56) { grade = "B2 中高級（接近 C1）"; gradeColor = "accent"; }
    }

    return {
      tooShort: false,
      goalMode: isC2Mode ? "C2" : "C1",
      counts,
      score: totalScore,
      grade,
      gradeColor,
      subScores: { length: lenScore, vocab: vocabScore, tailo: tailoScore, depth: depthScore },
      errors,
      advises,
      praises
    };
  }

  // 口語輸入比對檢核（搭配教育部臺灣台語輸入法語音辨識）
  function analyzeSpeaking(text, spkObj) {
    const trimmed = (text || "").trim();
    const counts = countHanlo(trimmed);
    if (counts.total < 8) {
      return { ok: false, msg: "請先用「臺灣台語輸入法」語音轉文字唸幾句貼上來，或先打幾句你的口說內容再按檢核！" };
    }
    const mandarinHits = MANDARIN_TRAPS.filter(m => trimmed.includes(m.bad));
    const connHits = C1_CONNECTORS.filter(c => c.re.test(trimmed)).map(c => c.label);
    const estSec = Math.round(counts.total / 2.6); // 正常台語演說約 150-160 字/分 ≈ 2.6 字/秒
    const feedback = [];
    if (estSec >= 85) feedback.push(`✅ 語料量很充足（約 ${counts.total} 字，換算正常語速約 ${estSec} 秒，已達 C 卷 1.5～2 分鐘口說長度！）`);
    else feedback.push(`⚠️ 目前約 ${counts.total} 字（換算語速約 ${estSec} 秒），距離 C 卷 2 分鐘口語表達還可多舉一個實例擴充！`);
    if (connHits.length >= 2) feedback.push(`✅ 口語邏輯清楚，運用了：${connHits.slice(0, 4).join("、")}`);
    else feedback.push(`💡 建議口說時加入「頭先…、閣再講…、毋過…、總講一句…」讓聽審老師一聽就覺得有架構！`);
    if (mandarinHits.length > 0) {
      feedback.push(`🚫 抓到華語直譯詞：${mandarinHits.slice(0, 4).map(m => `${m.bad}→${m.good}`).join("；")}`);
    } else {
      feedback.push("✅ 口語用詞道地，未抓到明顯華語直譯腔！");
    }
    return { ok: true, counts, estSec, feedback };
  }

  return { analyzeDraft, analyzeSpeaking, countHanlo };
})();
