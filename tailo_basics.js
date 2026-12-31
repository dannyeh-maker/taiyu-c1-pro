// 臺羅入門基礎資料庫（100% 對照教育部《臺灣台語羅馬字拼音方案使用手冊》113年8月修訂版）
// 含：18聲母（含濁音/鼻音完整標記）、完整口音/鼻化/陽聲/入聲韻母、濁音鼻音單獨發音專練、八聲七調、基礎15題測驗

window.TAILO_BASICS = {
  // 18 個聲母（每個例字附獨立 [漢字, 臺羅] 方便單字點播，不再緊湊！）
  initials: [
    { sym: "p", zhuyin: "ㄅ", ipa: "[p]", group: "清音", method: "唇音・不送氣清塞音", words: "邊 pian・比 pí・包 pau", exList: [["邊","pian"],["比","pí"],["包","pau"]], demoTl: "pian, pí, pau", tip: "雙唇緊閉爆破、不送氣，接近華語 ㄅ。" },
    { sym: "ph", zhuyin: "ㄆ", ipa: "[pʰ]", group: "清音", method: "唇音・送氣清塞音", words: "波 pho・普 phóo・芳 phang", exList: [["波","pho"],["普","phóo"],["芳","phang"]], demoTl: "pho, phóo, phang", tip: "雙唇爆破且強烈送氣，注意臺羅送氣一律加 h（ph）。" },
    { sym: "m", zhuyin: "ㄇ・鼻音", ipa: "[m]", group: "鼻音", method: "唇音・濁鼻音", words: "毛 môo・綿 mî・媽 má", exList: [["毛","môo"],["綿","mî"],["媽","má"]], demoTl: "môo, mî, má", tip: "雙唇閉合，氣流完全從鼻腔出來，聲帶振動，與華語 ㄇ 相同。" },
    { sym: "b", zhuyin: "濁音", ipa: "[b]", group: "濁音", method: "唇音・不送氣濁塞音", words: "文 bûn・武 bú・肉 bah", exList: [["文","bûn"],["武","bú"],["肉","bah"]], demoTl: "bûn, bú, bah", tip: "⚠️ 華語沒有此音！雙唇閉合、聲帶先振動再放開（像英文 book 的 b），不可唸成清音 p。" },

    { sym: "t", zhuyin: "ㄉ", ipa: "[t]", group: "清音", method: "舌尖音・不送氣清塞音", words: "地 tē・圖 tôo・頂 tíng", exList: [["地","tē"],["圖","tôo"],["頂","tíng"]], demoTl: "tē, tôo, tíng", tip: "舌尖抵上齒齦、不送氣，接近華語 ㄉ。" },
    { sym: "th", zhuyin: "ㄊ", ipa: "[tʰ]", group: "清音", method: "舌尖音・送氣清塞音", words: "他 thann・頭 thâu・痛 thàng", exList: [["他","thann"],["頭","thâu"],["痛","thàng"]], demoTl: "thann, thâu, thàng", tip: "舌尖送氣爆破，接近華語 ㄊ，切勿念成英文 th！" },
    { sym: "n", zhuyin: "ㄋ・鼻音", ipa: "[n]", group: "鼻音", method: "舌尖音・濁鼻音", words: "耐 nāi・腦 náu・年 nî", exList: [["耐","nāi"],["腦","náu"],["年","nî"]], demoTl: "nāi, náu, nî", tip: "舌尖抵上齒齦、氣流從鼻腔出來，聲帶振動，與華語 ㄋ 相同。" },
    { sym: "l", zhuyin: "ㄌ・濁邊音", ipa: "[l / d]", group: "濁音", method: "舌尖音・濁邊音（帶輕微濁塞感）", words: "柳 liú・人 lâng・來 lâi", exList: [["柳","liú"],["人","lâng"],["來","lâi"]], demoTl: "liú, lâng, lâi", tip: "舌尖輕彈上齒齦、聲帶振動。台語 l 常帶有輕微濁塞音 [d] 的厚度，不要唸太輕飄。" },

    { sym: "k", zhuyin: "ㄍ", ipa: "[k]", group: "清音", method: "舌根音・不送氣清塞音", words: "求 kiû・兼 kiam・顧 kòo", exList: [["求","kiû"],["兼","kiam"],["顧","kòo"]], demoTl: "kiû, kiam, kòo", tip: "舌根抵軟顎、不送氣，接近華語 ㄍ。" },
    { sym: "kh", zhuyin: "ㄎ", ipa: "[kʰ]", group: "清音", method: "舌根音・送氣清塞音", words: "去 khì・空 khong・看 khuànn", exList: [["去","khì"],["空","khong"],["看","khuànn"]], demoTl: "khì, khong, khuànn", tip: "舌根強烈送氣，接近華語 ㄎ。" },
    { sym: "ng", zhuyin: "舌根鼻音", ipa: "[ŋ]", group: "鼻音", method: "舌根音・濁鼻音（聲母）", words: "雅 ngá・硬 ngē・五 ngóo", exList: [["雅","ngá"],["硬","ngē"],["五","ngóo"]], demoTl: "ngá, ngē, ngóo", tip: "⚠️ 華語只在韻尾出現，台語可當聲母！像把「昂」的尾音拉長起頭，再順勢接韻母。" },
    { sym: "g", zhuyin: "濁音", ipa: "[g]", group: "濁音", method: "舌根音・不送氣濁塞音", words: "語 gí・牛 gû・𠢕 gâu", exList: [["語","gí"],["牛","gû"],["𠢕","gâu"]], demoTl: "gí, gû, gâu", tip: "⚠️ 華語沒有此音！舌根阻氣、聲帶先振動（像英文 go 的 g），如 𠢕(gâu) ≠ 猴(kâu)。" },

    { sym: "ts", zhuyin: "ㄗ(ㄐ)", ipa: "[ts / tɕ]", group: "清音", method: "齒音・不送氣清塞擦音", words: "貞 tsing・節 tsiat・正 tsìng", exList: [["貞","tsing"],["節","tsiat"],["正","tsìng"]], demoTl: "tsing, tsiat, tsìng", tip: "後接 i 時會顎化像 ㄐ（如 錢 tsînn），其餘像 ㄗ。教育部正式版用 ts（非 ch）。" },
    { sym: "tsh", zhuyin: "ㄘ(ㄑ)", ipa: "[tsʰ / tɕʰ]", group: "清音", method: "齒音・送氣清塞擦音", words: "出 tshut・七 tshit・菜 tshài", exList: [["出","tshut"],["七","tshit"],["菜","tshài"]], demoTl: "tshut, tshit, tshài", tip: "送氣版 ts；後接 i 時聽起來像 ㄑ（如 七 tshit）。正式版用 tsh（非 chh）。" },
    { sym: "s", zhuyin: "ㄙ(ㄒ)", ipa: "[s / ɕ]", group: "清音", method: "齒音・清擦音", words: "時 sî・常 siông・寫 siá", exList: [["時","sî"],["常","siông"],["寫","siá"]], demoTl: "sî, siông, siá", tip: "後接 i 時會顎化像 ㄒ（如 時 sî、寫 siá），其餘像 ㄙ。" },
    { sym: "j", zhuyin: "濁音", ipa: "[dz / dʑ]", group: "濁音", method: "齒音・不送氣濁塞擦音（接 i 顎化）", words: "入 ji̍p・字 jī・熱 jua̍h", exList: [["入","ji̍p"],["字","jī"],["熱","jua̍h"]], demoTl: "ji̍p, jī, jua̍h", tip: "⚠️ 濁音聲母！接 i 時像英文 jeep（入 ji̍p、字 jī）；接 u/a 時較接近 dz（熱 jua̍h）；偏泉／混合腔常唸成 l。" },

    { sym: "零聲母", zhuyin: "（無）", ipa: "∅", group: "其他", method: "喉音・零聲母", words: "愛 ài・有 ū・伊 i", exList: [["愛","ài"],["有","ū"],["伊","i"]], demoTl: "ài, ū, i", tip: "沒有輔音聲母，直接由韻母起音，如 愛(ài)、有(ū)、伊(i)。" },
    { sym: "h", zhuyin: "ㄏ", ipa: "[h]", group: "清音", method: "喉音・清擦音", words: "喜 hí・孝 hàu・好 hó", exList: [["喜","hí"],["孝","hàu"],["好","hó"]], demoTl: "hí, hàu, hó", tip: "喉部輕輕呼氣，比華語 ㄏ 更柔和清輕。" }
  ],

  // 🆕 初學者專屬：濁音＆鼻音單獨音標發音專練（涵蓋所有濁音、鼻音聲母、成韻鼻音、-nn 鼻化元音＆鼻化入聲、-m/-n/-ng 鼻尾音）
  voicedNasalDrills: [
    {
      catId: "voiced",
      catName: "🔊 四大濁音（b・g・j・l）",
      catDesc: "台語濁音發音核心：起音前「喉嚨聲帶先輕輕振動（嗡一下）」再放開！先練單音，再聽清音 vs. 濁音對比。",
      items: [
        {
          sym: "b [b]",
          name: "唇濁塞音（聲帶振動）",
          mouth: "① 雙唇先緊閉 → ② 喉結微振發出低沉濁音 → ③ 放開雙唇不送氣（像英文 book 的 b）",
          examples: [["文","bûn"],["武","bú"],["肉","bah"],["馬","bé"],["無","bô"]],
          contrast: { lbl: "清音 p vs. 濁音 b 對比", a: ["比","pí"], b: ["米","bí"] }
        },
        {
          sym: "g [g]",
          name: "舌根濁塞音（聲帶振動）",
          mouth: "① 舌根後抬貼住軟顎 → ② 聲帶先振動再鬆開（像英文 go 的 g）→ ③ 絕不可唸成清音 k（ㄍ）",
          examples: [["語","gí"],["牛","gû"],["𠢕","gâu"],["我","guá"],["月","gue̍h"]],
          contrast: { lbl: "清音 k vs. 濁音 g 對比", a: ["猴","kâu"], b: ["𠢕","gâu"] }
        },
        {
          sym: "j [dz]（非接 i）",
          name: "齒齦濁塞擦音（接 u/a/o）",
          mouth: "① 舌尖輕抵上齒背 → ② 帶聲帶振動摩擦滑出（接近英文 zoo 帶塞音）→ ③ 通行腔偏漳多讀 j，偏泉常讀 l",
          examples: [["熱","jua̍h"],["若","juā"],["爪","jiáu"]],
          contrast: { lbl: "清音 ts vs. 濁音 j 對比", a: ["紙","tsuá"], b: ["熱","jua̍h"] }
        },
        {
          sym: "ji [dʑ]（接 i 顎化）",
          name: "顎化濁塞擦音（j 後接 i）",
          mouth: "① 舌面前部貼近硬顎 → ② 聲帶振動滑出（像英文 jeep 的 j，比華語 ㄐ 更有聲帶振動）",
          examples: [["入","ji̍p"],["字","jī"],["日","ji̍t"],["二","jī"],["認","jīn"]],
          contrast: { lbl: "清音 tsi vs. 濁音 ji 對比", a: ["錢","tsînn"], b: ["字","jī"] }
        },
        {
          sym: "l [l / d]",
          name: "舌尖濁邊音（帶輕彈濁感）",
          mouth: "① 舌尖輕彈上齒齦 → ② 聲帶持續振動、氣流從舌頭兩側流出（比華語 ㄌ 略帶彈性厚度）",
          examples: [["來","lâi"],["人","lâng"],["老","lāu"],["你","lí"],["路","lōo"]],
          contrast: { lbl: "清音 t vs. 濁邊音 l 對比", a: ["大","tuā"], b: ["路","lōo"] }
        }
      ]
    },
    {
      catId: "nasal_init",
      catName: "👃 鼻音聲母與獨立成韻（m・n・ng）",
      catDesc: "這三個音既是聲母，其中 m 與 ng 還能單獨撐起整個音節！練習時輕摸鼻翼，應感覺明顯振動。",
      items: [
        {
          sym: "ng- [ŋ]（聲母）",
          name: "舌根鼻音當開頭（初學最難！）",
          mouth: "① 先發華語「昂 ang」並停在最後的鼻音 → ② 保持舌根抵住軟顎、只出鼻音 → ③ 直接滑向後面的元音（a/e/oo）",
          examples: [["雅","ngá"],["硬","ngē"],["五","ngóo"],["迎","ngiâ"]],
          contrast: { lbl: "濁塞 g vs. 舌根鼻 ng 對比", a: ["牙","gê"], b: ["硬","ngē"] }
        },
        {
          sym: "m- [m]（聲母）",
          name: "雙唇濁鼻音（聲母）",
          mouth: "① 雙唇輕閉 → ② 聲帶振動、氣流全走鼻腔 → ③ 張嘴接後續元音",
          examples: [["毛","môo"],["綿","mî"],["媽","má"],["問","mn̄g"],["名","miâ"]],
          contrast: { lbl: "濁塞 b vs. 鼻音 m 對比", a: ["無","bô"], b: ["毛","môo"] }
        },
        {
          sym: "n- [n]（聲母）",
          name: "舌尖濁鼻音（聲母）",
          mouth: "① 舌尖緊抵上齒齦封住口腔 → ② 氣流完全從鼻腔出來 → ③ 放開接元音",
          examples: [["年","nî"],["腦","náu"],["耐","nāi"],["軟","nńg"],["若","nā"]],
          contrast: { lbl: "濁邊音 l vs. 鼻音 n 對比", a: ["來","lâi"], b: ["耐","nāi"] }
        },
        {
          sym: "m / ng（獨立成韻）",
          name: "韻化輔音（沒有母音也能唸！）",
          mouth: "① 唸 m̄（毋）時全程閉唇哼出第7調；② 唸 n̂g（黃）、pn̄g（飯）時舌根貼軟顎，單靠鼻腔共鳴唸出聲調",
          examples: [["毋","m̄"],["姆","ḿ"],["黃","n̂g"],["酸","sng"],["飯","pn̄g"],["光","kng"]],
          contrast: { lbl: "閉唇 m̄ vs. 舌根 n̂g 對比", a: ["毋","m̄"], b: ["黃","n̂g"] }
        }
      ]
    },
    {
      catId: "nasal_vowel",
      catName: "🌊 鼻化元音（-nn 全系列＆鼻化入聲）",
      catDesc: "鼻化元音（-nn）不是多唸一個 n，而是「嘴巴發元音的同時，軟顎放下讓鼻腔一起共鳴」！",
      items: [
        {
          sym: "ann [ã]",
          name: "a 鼻化元音",
          mouth: "① 嘴巴張開發 a → ② 同時把聲音帶進鼻腔共鳴（輕捏鼻子聲音會悶住，代表唸對了！）",
          examples: [["衫","sann"],["三","sann"],["擔","tann"],["今","tann"]],
          contrast: { lbl: "口音 a vs. 鼻化 ann 對比", a: ["捎","sa"], b: ["衫","sann"] }
        },
        {
          sym: "enn [ẽ]",
          name: "e 鼻化元音",
          mouth: "① 嘴角微展發 e → ② 同時加上鼻腔共鳴（偏漳腔常見，偏泉多對應 inn）",
          examples: [["青","tshenn"],["生","senn"],["病","pēnn"],["暝","mê"]],
          contrast: { lbl: "口音 e vs. 鼻化 enn 對比", a: ["細","sè"], b: ["生","senn"] }
        },
        {
          sym: "inn [ĩ]",
          name: "i 鼻化元音",
          mouth: "① 嘴角向兩旁拉開發 i → ② 同步由鼻腔送氣共鳴",
          examples: [["甜","tinn"],["天","thinn"],["錢","tsînn"],["邊","pinn"],["見","kìnn"]],
          contrast: { lbl: "口音 i vs. 鼻化 inn 對比", a: ["豬","ti"], b: ["甜","tinn"] }
        },
        {
          sym: "onn [ɔ̃]",
          name: "圓唇 o 鼻化元音",
          mouth: "① 雙唇攏圓像發 oo → ② 同時帶鼻音共鳴（寫法只寫一個 o 加 nn：onn）",
          examples: [["好","hònn"],["惡","ònn"]],
          contrast: { lbl: "口音 oo vs. 鼻化 onn 對比", a: ["好","hó"], b: ["好(嗜好)","hònn"] }
        },
        {
          sym: "ainn / aunn",
          name: "雙元音鼻化（ai / au 帶鼻音）",
          mouth: "① 滑動雙元音 ai 或 au → ② 從頭到尾保持鼻腔共鳴（如：歹 pháinn）",
          examples: [["歹","pháinn"],["喓","àinn"],["卯","màunn"]],
          contrast: { lbl: "口音 ai vs. 鼻化 ainn 對比", a: ["派","phài"], b: ["歹","pháinn"] }
        },
        {
          sym: "iann / iunn",
          name: "介音 i＋鼻化元音",
          mouth: "① 先輕滑過 i → ② 穩穩落在帶鼻音的 ann 或 unn（如：驚 kiann、想 siūnn）",
          examples: [["驚","kiann"],["聽","thiann"],["影","iánn"],["薑","kiunn"],["想","siūnn"],["羊","iûnn"]],
          contrast: { lbl: "口音 ia vs. 鼻化 iann 對比", a: ["寫","siá"], b: ["聲","siann"] }
        },
        {
          sym: "uann / uainn / uinn",
          name: "介音 u＋鼻化元音",
          mouth: "① 雙唇先微圓滑過 u → ② 順勢滑入鼻化的 ann、ainn 或 inn（如：山 suann、橫 huâinn）",
          examples: [["山","suann"],["看","khuànn"],["半","puànn"],["換","uānn"],["橫","huâinn"],["關","kuainn"]],
          contrast: { lbl: "口音 ua vs. 鼻化 uann 對比", a: ["歌","kua"], b: ["肝","kuann"] }
        },
        {
          sym: "-nnh（鼻化入聲）",
          name: "鼻化元音＋喉塞短促收尾",
          mouth: "① 發鼻化元音（如 ann / enn / iann）→ ② 立刻收緊喉嚨短促截斷（常見於語氣詞與「啥 siannh」）",
          examples: [["啥","siannh"],["喔","onnh"],["嚇","hennh"]],
          contrast: { lbl: "舒聲 iann vs. 入聲 iannh", a: ["聲","siann"], b: ["啥","siannh"] }
        }
      ]
    },
    {
      catId: "nasal_coda",
      catName: "👄 三大鼻尾音（-m・-n・-ng）",
      catDesc: "台語陽聲韻有三種鼻音收尾，華語沒有「閉口 -m 尾」，這三組務必分清嘴型！",
      items: [
        {
          sym: "-m 閉唇鼻尾",
          name: "am / im / om / iam",
          mouth: "① 發完母音後「雙唇一定要完全緊閉」→ ② 氣流從鼻腔結束（照鏡子看嘴唇要合起來！）",
          examples: [["心","sim"],["甘","kam"],["鹽","iâm"],["暗","àm"],["飲","ím"]],
          contrast: { lbl: "閉唇 -m vs. 開口 -n 對比", a: ["心","sim"], b: ["身","sin"] }
        },
        {
          sym: "-n 舌尖鼻尾",
          name: "an / in / ian / un / uan",
          mouth: "① 發完母音後舌尖抵住上齒齦 → ② 雙唇保持微開（不可閉嘴！）",
          examples: [["身","sin"],["安","an"],["煙","ian"],["溫","un"],["遠","huán"]],
          contrast: { lbl: "舌尖 -n vs. 舌根 -ng 對比", a: ["身","sin"], b: ["升","sing"] }
        },
        {
          sym: "-ng 舌根鼻尾",
          name: "ang / ing / ong / iang / iong",
          mouth: "① 發完母音後舌根往後抬抵住軟顎 → ② 口腔開闊、從鼻腔後部共鳴收尾",
          examples: [["工","kang"],["英","ing"],["攻","kong"],["雙","siang"],["中","tiong"]],
          contrast: { lbl: "閉唇 -m vs. 舌根 -ng 對比", a: ["甘","kam"], b: ["工","kang"] }
        }
      ]
    }
  ],

  // 常用韻母分組（全面補齊鼻化元音與鼻化入聲，每組例字皆可單獨點播！）
  finalGroups: [
    {
      cat: "口音韻（最關鍵：分清 oo 與 o！）",
      desc: "由純口部元音收尾。初學者第一關就是把 oo（圓唇 ㄛ）跟 o（央元音 ㄜ）分清楚！",
      items: [
        { sym: "a / e / i / u", ex: "阿 a・啞 é・伊 i・有 ū", exList: [["阿","a"],["啞","é"],["伊","i"],["有","ū"]], demoTl: "a, é, i, ū", tip: "四個基本元音，發音清楚飽滿。" },
        { sym: "oo [ɔ]", ex: "烏 oo・姑 koo・都 too・塗 thôo", exList: [["烏","oo"],["姑","koo"],["都","too"],["塗","thôo"]], demoTl: "oo, koo, too, thôo", tip: "⚠️ 嘴唇攏圓、開口較大（像華語 ㄛ），正式臺羅寫兩個 o（oo），調符標在第一個 o（thôo）。" },
        { sym: "o [ə]", ex: "蚵 ô・哥 ko・刀 to・好 hó", exList: [["蚵","ô"],["哥","ko"],["刀","to"],["好","hó"]], demoTl: "ô, ko, to, hó", tip: "⚠️ 嘴唇微展不嘟嘴（偏 ㄜ/o 音），如 蚵仔(ô-á) ≠ 烏仔(oo-á)！" },
        { sym: "ai / au / ia / io / iu", ex: "哀 ai・甌 au・崎 kiā・腰 io・油 iû", exList: [["哀","ai"],["甌","au"],["崎","kiā"],["腰","io"],["油","iû"]], demoTl: "ai, au, kiā, io, iû", tip: "雙元音連滑：注意 iu 調符標在 u（iû）。" },
        { sym: "ua / ue / ui / iau / uai", ex: "娃 ua・話 uē・規 kui・妖 iau・歪 uai", exList: [["娃","ua"],["話","uē"],["規","kui"],["妖","iau"],["歪","uai"]], demoTl: "ua, uē, kui, iau, uai", tip: "教育部臺羅用 u-（ua/ue），不用 POJ 的 oa/oe；ui 調符標在 i（uī）。" }
      ]
    },
    {
      cat: "鼻音韻（完整 -nn 鼻化元音、-nnh 鼻化入聲 & m / ng）",
      desc: "發音時口腔與鼻腔同時共鳴（不是多唸一個 n！），正式臺羅在韻母後加 -nn。",
      items: [
        { sym: "ann / enn / inn / onn", ex: "衫 sann・青 tshenn・甜 tinn・好 hònn", exList: [["衫","sann"],["青","tshenn"],["甜","tinn"],["好","hònn"]], demoTl: "sann, tshenn, tinn, hònn", tip: "四個基本鼻化單母音。比較：衫(sann) 有鼻音 vs. 捎(sa) 無鼻音；甜(tinn) vs. 豬(ti)。" },
        { sym: "ainn / aunn / iann / iunn", ex: "歹 pháinn・驚 kiann・薑 kiunn・想 siūnn", exList: [["歹","pháinn"],["驚","kiann"],["薑","kiunn"],["想","siūnn"]], demoTl: "pháinn, kiann, kiunn, siūnn", tip: "複合鼻化元音，從頭到尾都保持鼻腔共鳴。" },
        { sym: "uann / uainn / -nnh", ex: "山 suann・橫 huâinn・關 kuainn・啥 siannh", exList: [["山","suann"],["橫","huâinn"],["關","kuainn"],["啥","siannh"]], demoTl: "suann, huâinn, kuainn, siannh", tip: "u 介音鼻化韻與鼻化喉塞入聲（-nnh 唸短促收喉）。" },
        { sym: "m / ng（獨立成韻）", ex: "毋 m̄・姆 ḿ・黃 n̂g・酸 sng・飯 pn̄g", exList: [["毋","m̄"],["姆","ḿ"],["黃","n̂g"],["酸","sng"],["飯","pn̄g"]], demoTl: "m̄, ḿ, n̂g, sng, pn̄g", tip: "m 和 ng 可以獨立當韻腹！調符標在 m（m̄）與 n（n̂g）上。" }
      ]
    },
    {
      cat: "陽聲韻（-m / -n / -ng 三種鼻尾音）",
      desc: "C1 發音必考！華語沒有閉口 -m 尾，台語務必把 -m、-n、-ng 分乾淨。",
      items: [
        { sym: "-m（am/im/om/iam）", ex: "甘 kam・心 sim・森 som・鹽 iâm", exList: [["甘","kam"],["心","sim"],["森","som"],["鹽","iâm"]], demoTl: "kam, sim, som, iâm", tip: "⚠️ 唸完最後「雙唇一定要完全閉起來」！試比較：心(sim 閉唇) vs. 身(sin 不閉唇)。" },
        { sym: "-n（an/in/ian/un/uan）", ex: "安 an・因 in・煙 ian・溫 un・冤 uan", exList: [["安","an"],["因","in"],["煙","ian"],["溫","un"],["冤","uan"]], demoTl: "an, in, ian, un, uan", tip: "舌尖輕抵上齒齦收尾（嘴巴微張不閉唇）。" },
        { sym: "-ng（ang/ing/ong/iang/iong）", ex: "東 tang・英 ing・攻 kong・雙 siang・中 tiong", exList: [["東","tang"],["英","ing"],["攻","kong"],["雙","siang"],["中","tiong"]], demoTl: "tang, ing, kong, siang, tiong", tip: "舌根往後抬抵軟顎（後鼻音），如 雙(siang)、雄(hiông)。" }
      ]
    },
    {
      cat: "入聲韻（短促收尾：-h 與 -p / -t / -k）",
      desc: "入聲（第4、第8調）唸得短促有力，發音結束時只做「阻氣動作」、不要爆出氣音！",
      items: [
        { sym: "-h（喉塞音）", ex: "鴨 ah・雪 seh・食 tsia̍h・藥 io̍h・活 ua̍h", exList: [["鴨","ah"],["雪","seh"],["食","tsia̍h"],["藥","io̍h"],["活","ua̍h"]], demoTl: "ah, seh, tsia̍h, io̍h, ua̍h", tip: "喉嚨瞬間收緊截斷聲音（像嚇一跳「啊！」停住）。變調時 -h 會脫落！" },
        { sym: "-p（雙唇閉塞）", ex: "壓 ap・急 kip・葉 ia̍p・十 tsa̍p", exList: [["壓","ap"],["急","kip"],["葉","ia̍p"],["十","tsa̍p"]], demoTl: "ap, kip, ia̍p, tsa̍p", tip: "與 -m 對應：短促唸完立刻緊閉雙唇（不要再張開送氣）。" },
        { sym: "-t（舌尖閉塞）", ex: "結 kat・直 ti̍t・骨 kut・月 gua̍t", exList: [["結","kat"],["直","ti̍t"],["骨","kut"],["月","gua̍t"]], demoTl: "kat, ti̍t, kut, gua̍t", tip: "與 -n 對應：短促唸完舌尖立刻頂住上齒齦截斷氣流。" },
        { sym: "-k（舌根閉塞）", ex: "國 kok・竹 tik・毒 to̍k・玉 gio̍k", exList: [["國","kok"],["竹","tik"],["毒","to̍k"],["玉","gio̍k"]], demoTl: "kok, tik, to̍k, gio̍k", tip: "與 -ng 對應：短促唸完舌根立刻抵住軟顎截斷氣流。" }
      ]
    }
  ],

  // 八聲七調本調表（台語A.pdf p.2, p.7）
  tones: [
    { num: "1", name: "陰平", mark: "無調符", contour: "55 高平", ex: "東 tong", demoTl: "tong", desc: "像華語第一聲，高而平穩。", sandhi: "變調 → 第7調 (33)" },
    { num: "2", name: "陰上", mark: "ˊ（銳音符）", contour: "53 高降", ex: "黨 tóng", demoTl: "tóng", desc: "從高處俐落往下掉（像華語第四聲，但起點更高）。", sandhi: "變調 → 第1調 (55)" },
    { num: "3", name: "陰去", mark: "ˋ（重音符）", contour: "21 低降", ex: "棟 tòng", demoTl: "tòng", desc: "起點低、再往更低處短促下沉。", sandhi: "變調 → 第2調 (53)" },
    { num: "4", name: "陰入", mark: "無調符 (-p/t/k/h)", contour: "32 中低短促", ex: "督 tok", demoTl: "tok", desc: "有 -p/-t/-k/-h 韻尾，中低音高、短促收住。", sandhi: "-p/t/k→8；-h→2" },
    { num: "5", name: "陽平", mark: "ˆ（揚抑符）", contour: "24 低升", ex: "同 tông", demoTl: "tông", desc: "從低處往上揚（接近華語第二聲）。", sandhi: "變調 → 第7調 (33)" },
    { num: "7", name: "陽去", mark: "¯（長音符）", contour: "33 中平", ex: "洞 tōng", demoTl: "tōng", desc: "高度介於高平(1)與低降(3)之間，平穩中音。", sandhi: "變調 → 第3調 (21)" },
    { num: "8", name: "陽入", mark: "̍（上豎點）", contour: "4 高短促", ex: "毒 to̍k", demoTl: "to̍k", desc: "有 -p/-t/-k/-h 韻尾，高音短促收住（注意調符是一小豎點）。", sandhi: "-p/t/k→4；-h→3" }
  ],

  // 臺羅入門基礎小測驗（15題）
  basicsQuizzes: [
    { q: "臺羅中「ph、th、kh、tsh」加上 h 代表什麼意思？", options: ["送氣清音（像 ㄆㄊㄎㄘ）", "濁音（聲帶振動）", "喉塞入聲尾", "鼻化元音"], ans: 0, exp: "臺羅的送氣音一律在清聲母後加 h：ph(ㄆ)、th(ㄊ)、kh(ㄎ)、tsh(ㄘ)（台語A.pdf p.4）。" },
    { q: "下面哪一個聲母是華語沒有的「濁塞音」（聲帶先振動）？", options: ["g（如：語 gí、𠢕 gâu）", "k（如：顧 kòo）", "kh（如：去 khì）", "h（如：喜 hí）"], ans: 0, exp: "台語四大濁音聲母為 b、g、j、l，發音時聲帶須振動，不可唸成清音 p/k/ts。" },
    { q: "「蚵仔（ô-á）」與「烏仔（oo-á）」差別在於 o 與 oo，哪一個嘴唇要攏圓發 [ɔ]（像 ㄛ）？", options: ["oo（如：烏 oo、塗 thôo）", "o（如：蚵 ô、哥 ko）", "兩者發音完全相同", "oo 代表鼻化音"], ans: 0, exp: "臺羅正式版用 oo 表示圓唇 [ɔ]（ㄛ），單個 o 表示 [ə]（ㄜ）（台語A.pdf p.2, p.5）。" },
    { q: "「心（sim）」與「身（sin）」發音最關鍵的差別是？", options: ["sim 唸完雙唇必須緊閉（-m 尾）", "sin 唸完雙唇必須緊閉", "sim 是入聲字", "兩者只有聲調不同"], ans: 0, exp: "陽聲韻 -m（如 sim 心、kam 甘、iâm 鹽）結尾雙唇必須完全閉合！" },
    { q: "「衫（sann）」結尾的 -nn 代表什麼？", options: ["鼻化元音（口腔與鼻腔同時共鳴）", "要唸兩個 n", "拉長音節兩倍", "代表輕聲"], ans: 0, exp: "臺羅正式版以 -nn 表示鼻化元音（傳統白話字為上標 ⁿ），發音時氣流同時從口鼻出來。" },
    { q: "下面哪一個字屬於「入聲字」（第 4 或第 8 調）？", options: ["食（tsia̍h）", "衫（sann）", "同（tông）", "洞（tōng）"], ans: 0, exp: "以 -p、-t、-k、-h 結尾的音節都是入聲字（只有第4調陰入或第8調陽入）。" },
    { q: "臺羅「陽入（第 8 調）」的正式調符是哪一個？", options: ["音節上方一小豎點（to̍k 毒）", "無調符（tok 督）", "橫線（tōng 洞）", "帽子（tông 同）"], ans: 0, exp: "第 4 調陰入無調符（tok），第 8 調陽入標上豎點（to̍k）（台語A.pdf p.2, p.7）。" },
    { q: "臺羅調符標記的優先順序是？", options: ["a > oo > e, o > i, u", "i > u > a > o > e", "永遠標在第一個字母", "永遠標在最後一個字母"], ans: 0, exp: "口訣：a 最大，其次 oo，再來 e/o，最後 i/u（台語A.pdf p.7）。" },
    { q: "「油（第5調）」與「位（第7調）」同時有 i 和 u，調符應該標在哪？", options: ["iû（標 u）／ uī（標 i）", "îu（標 i）／ ūi（標 u）", "兩者都標在 i 上", "兩者都標在 u 上"], ans: 0, exp: "i 與 u 同時出現時，前面是介音、後面是主要元音，所以標在後面的字母：iû、uī！" },
    { q: "「黃（第5調）」與「塗（第5調）」的正確標調寫法是？", options: ["n̂g ／ thôo", "nĝ ／ thoô", "nĝ ／ thôô", "ńg ／ thóo"], ans: 0, exp: "雙字母 oo 及韻化輔音 ng，調符一律標在第一個字母上：thôo、n̂g（台語A.pdf p.7）。" },
    { q: "教育部臺羅正式版中，寫「七、菜、臺灣話」應使用哪組拼法？", options: ["tshit、tshài、Tâi-uân-uē", "chhit、chhài、Tâi-oân-oē", "cit、cài、Tâi-uan-ue", "qit、qài、Tâi-wan-we"], ans: 0, exp: "教育部臺羅正式版用 ts/tsh 與 ua/ue（不採用 POJ 的 ch/chh、oa/oe）。" },
    { q: "「高雄有大樓」中，「有（ū）」的聲母是什麼？", options: ["零聲母（無聲母，直接由韻母 u 起音）", "w 聲母", "y 聲母", "h 聲母"], ans: 0, exp: "臺羅沒有 y、w 聲母！像「有 ū、愛 ài、伊 i」都是零聲母音節（台語A.pdf p.3）。" },
    { q: "哪一個聲調的調值是「53 高降」（像華語第四聲俐落往下掉）？", options: ["第 2 調 陰上（tóng 黨）", "第 3 調 陰去（tòng 棟）", "第 5 調 陽平（tông 同）", "第 7 調 陽去（tōng 洞）"], ans: 0, exp: "記住最易混淆的 2 聲與 3 聲：第 2 調(ˊ)是高降 53，第 3 調(ˋ)反而是低降 21！" },
    { q: "「毋（不，第7調）」單獨由 m 構成音節，正確寫法是？", options: ["m̄", "mm̄", "um̄", "m7（正式考卷用）"], ans: 0, exp: "單字母韻化輔音 m 直接將調符標在 m 上：m̄（毋）（台語A.pdf p.7）。" },
    { q: "臺羅聲調排序「東、黨、棟、督、同、（動）、洞、毒」缺少第幾聲？", options: ["第 6 聲（陽上，通行腔多併入其他調類）", "第 4 聲（陰入）", "第 7 聲（陽去）", "第 9 聲"], ans: 0, exp: "臺灣台語通行腔共有「八聲七調」，第 6 聲陽上多已併入第 7 調或第 2 調（台語A.pdf p.2）。" }
  ]
};
