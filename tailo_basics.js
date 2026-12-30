// 臺羅入門基礎資料庫（100% 對照教育部《臺灣台語羅馬字拼音方案使用手冊》113年8月修訂版）

window.TAILO_BASICS = {
  // 18 個聲母（4欄5列口訣表，台語A.pdf p.3-4）
  initials: [
    { sym: "p", zhuyin: "ㄅ", ipa: "[p]", method: "唇音・不送氣清塞音", words: "邊 pian・比 pí・包 pau", demoTl: "pian, pí, pau", tip: "雙唇緊閉爆破、不送氣，接近華語 ㄅ。" },
    { sym: "ph", zhuyin: "ㄆ", ipa: "[pʰ]", method: "唇音・送氣清塞音", words: "波 pho・普 phóo・芳 phang", demoTl: "pho, phóo, phang", tip: "雙唇爆破且強烈送氣，注意臺羅送氣一律加 h（ph）。" },
    { sym: "m", zhuyin: "ㄇ", ipa: "[m]", method: "唇音・鼻音", words: "毛 môo・綿 mî・摩 môo", demoTl: "môo, mî, bô-mî", tip: "雙唇閉合，氣流從鼻腔出來，與華語 ㄇ 相同。" },
    { sym: "b", zhuyin: "（濁音）", ipa: "[b]", method: "唇音・不送氣濁塞音", words: "文 bûn・武 bú・母 bú", demoTl: "bûn, bú, bú-tshin", tip: "⚠️ 華語沒有此音！雙唇閉合、聲帶先振動再放開（像英文 book 的 b），常與 p 混淆。" },

    { sym: "t", zhuyin: "ㄉ", ipa: "[t]", method: "舌尖音・不送氣清塞音", words: "地 tē・圖 tôo・頂 tíng", demoTl: "tē, tôo, tíng", tip: "舌尖抵上齒齦、不送氣，接近華語 ㄉ。" },
    { sym: "th", zhuyin: "ㄊ", ipa: "[tʰ]", method: "舌尖音・送氣清塞音", words: "他 thann・頭 thâu・痛 thàng", demoTl: "thâu, thàng, thiann", tip: "舌尖送氣爆破，接近華語 ㄊ，切勿念成英文 th！" },
    { sym: "n", zhuyin: "ㄋ", ipa: "[n]", method: "舌尖音・鼻音", words: "耐 nāi・腦 náu・怒 nōo", demoTl: "nāi, náu, nōo", tip: "舌尖抵齒齦、氣流從鼻出，與華語 ㄋ 相同。" },
    { sym: "l", zhuyin: "ㄌ", ipa: "[l]", method: "舌尖音・邊音", words: "柳 liú・伶 lîng・俐 lī", demoTl: "liú, lîng, lī", tip: "舌尖輕彈上齒齦，接近華語 ㄌ（台語常帶有輕微濁塞感）。" },

    { sym: "k", zhuyin: "ㄍ", ipa: "[k]", method: "舌根音・不送氣清塞音", words: "求 kiû・兼 kiam・顧 kòo", demoTl: "kiû, kiam, kòo", tip: "舌根抵軟顎、不送氣，接近華語 ㄍ。" },
    { sym: "kh", zhuyin: "ㄎ", ipa: "[kʰ]", method: "舌根音・送氣清塞音", words: "去 khì・空 khong・氣 khì", demoTl: "khì, khong, khì-siōng", tip: "舌根強烈送氣，接近華語 ㄎ。" },
    { sym: "ng", zhuyin: "（舌根鼻）", ipa: "[ŋ]", method: "舌根音・鼻音", words: "雅 ngá・娥 ngôo・吾 ngôo", demoTl: "ngá, ngôo, gín-á", tip: "⚠️ 華語只在韻尾出現，台語可當聲母！像「昂」的尾音拉長起頭，如 雅(ngá)、硬(ngē)。" },
    { sym: "g", zhuyin: "（濁音）", ipa: "[g]", method: "舌根音・不送氣濁塞音", words: "語 gí・言 giân・業 gia̍p", demoTl: "gí, giân, gia̍p", tip: "⚠️ 華語沒有此音！舌根阻氣、聲帶先振動（像英文 go 的 g），如 𠢕(gâu) ≠ 猴(kâu)。" },

    { sym: "ts", zhuyin: "ㄗ", ipa: "[ts]", method: "齒音・不送氣清塞擦音", words: "貞 tsing・節 tsiat・正 tsìng", demoTl: "tsing, tsiat, tsìng", tip: "後接 i 時會顎化聽起來像 ㄐ（如 錢 tsînn），其餘像 ㄗ。教育部正式版用 ts（非 ch）。" },
    { sym: "tsh", zhuyin: "ㄘ", ipa: "[tsʰ]", method: "齒音・送氣清塞擦音", words: "出 tshut・七 tshit・星 tshinn", demoTl: "tshut, tshit, tshinn", tip: "送氣版 ts；後接 i 時聽起來像 ㄑ（如 七 tshit、菜 tshài）。正式版用 tsh（非 chh）。" },
    { sym: "s", zhuyin: "ㄙ", ipa: "[s]", method: "齒音・清擦音", words: "時 sî・常 siông・事 sū", demoTl: "sî, siông, sū", tip: "後接 i 時會顎化像 ㄒ（如 時 sî、寫 siá），其餘像 ㄙ。" },
    { sym: "j", zhuyin: "（濁音）", ipa: "[dz]", method: "齒音・不送氣濁塞擦音", words: "入 ji̍p・柔 jiû・日 ji̍t", demoTl: "ji̍p, jiû, ji̍t", tip: "⚠️ 濁音聲母（像英文 zoo/jeep 的濁擦），部分腔調會唸成 l（如 日 ji̍t/li̍t）。" },

    { sym: "零聲母", zhuyin: "（無）", ipa: "∅", method: "喉音・零聲母", words: "英 ing・烏 oo・安 an", demoTl: "ing, oo, an", tip: "沒有輔音聲母，直接由韻母起音，如 愛(ài)、有(ū)、伊(i)。" },
    { sym: "h", zhuyin: "ㄏ", ipa: "[h]", method: "喉音・清擦音", words: "喜 hí・孝 hàu・行 hîng", demoTl: "hí, hàu, hîng", tip: "喉部輕輕呼氣，比華語 ㄏ 更柔和清輕。" }
  ],

  // 常用韻母分組（台語A.pdf p.5-6）
  finalGroups: [
    {
      cat: "口音韻（最關鍵：分清 oo 與 o！）",
      desc: "由純口部元音收尾。初學者第一關就是把 oo（圓唇 ㄛ）跟 o（央元音 ㄜ）分清楚！",
      items: [
        { sym: "a / e / i / u", ex: "阿 a・啞 é・伊 i・烏 u", demoTl: "a, é, i, u", tip: "四個基本元音，發音清楚飽滿。" },
        { sym: "oo [ɔ]", ex: "烏 oo・姑 koo・都 too・塗 thôo", demoTl: "oo, koo, too, thôo", tip: "⚠️ 嘴唇攏圓、開口較大（像華語 ㄛ），正式臺羅寫兩個 o（oo），調符標在第一個 o（thôo）。" },
        { sym: "o [ə]", ex: "蚵 ô・哥 ko・刀 to・好 hó", demoTl: "ô, ko, to, hó", tip: "⚠️ 嘴唇微展不嘟嘴（偏 ㄜ/o 音），如 蚵仔(ô-á) ≠ 烏仔(oo-á)！" },
        { sym: "ai / au / ia / io / iu", ex: "哀 ai・甌 au・崎 kiā・腰 io・油 iû", demoTl: "ai, au, kiā, io, iû", tip: "雙元音連滑：注意 iu 調符標在 u（iû）。" },
        { sym: "ua / ue / ui / iau / uai", ex: "娃 ua・話 uē・規 kui・妖 iau・歪 uai", demoTl: "ua, uē, kui, iau, uai", tip: "教育部臺羅用 u-（ua/ue），不用 POJ 的 oa/oe；ui 調符標在 i（uī）。" }
      ]
    },
    {
      cat: "鼻音韻（-nn 鼻化元音 & m / ng）",
      desc: "發音時口腔與鼻腔同時共鳴（不是多唸一個 n！），正式臺羅在韻母後加 -nn。",
      items: [
        { sym: "ann / enn / inn / onn", ex: "衫 sann・青 tshenn・甜 tinn・好 hònn", demoTl: "sann, tshenn, tinn, hònn", tip: "比較：衫(sann) 有鼻音 vs. 捎(sa) 無鼻音；甜(tinn) vs. 豬(ti)。" },
        { sym: "iann / iunn / uann / uainn", ex: "驚 kiann・薑 kiunn・山 suann・關 kuainn", demoTl: "kiann, kiunn, suann, kuainn", tip: "介音+鼻化元音，如 驚(kiann)、山(suann)、橫(huâinn)。" },
        { sym: "m / ng（韻化輔音）", ex: "毋 m̄・姆 ḿ・黃 n̂g・酸 sng", demoTl: "m̄, ḿ, n̂g, sng", tip: "m 和 ng 可以獨立當韻腹！調符標在 m（m̄）與 n（n̂g）上。" }
      ]
    },
    {
      cat: "陽聲韻（-m / -n / -ng 三種鼻尾音）",
      desc: "C1 發音必考！華語沒有閉口 -m 尾，台語務必把 -m、-n、-ng 分乾淨。",
      items: [
        { sym: "-m（am/im/om/iam）", ex: "甘 kam・心 sim・森 som・鹽 iâm", demoTl: "kam, sim, som, iâm", tip: "⚠️ 唸完最後「雙唇一定要完全閉起來」！試比較：心(sim 閉唇) vs. 身(sin 不閉唇)。" },
        { sym: "-n（an/in/ian/un/uan）", ex: "安 an・因 in・煙 ian・溫 un・冤 uan", demoTl: "an, in, ian, un, uan", tip: "舌尖輕抵上齒齦收尾（嘴巴微張不閉唇）。" },
        { sym: "-ng（ang/ing/ong/iang/iong）", ex: "東 tang・英 ing・攻 kong・雙 siang・中 tiong", demoTl: "tang, ing, kong, siang, tiong", tip: "舌根往後抬抵軟顎（後鼻音），如 雙(siang)、雄(hiông)。" }
      ]
    },
    {
      cat: "入聲韻（短促收尾：-h 與 -p / -t / -k）",
      desc: "入聲（第4、第8調）唸得短促有力，發音結束時只做「阻氣動作」、不要爆出氣音！",
      items: [
        { sym: "-h（喉塞音）", ex: "鴨 ah・雪 seh・食 tsia̍h・藥 io̍h・活 ua̍h", demoTl: "ah, seh, tsia̍h, io̍h, ua̍h", tip: "喉嚨瞬間收緊截斷聲音（像嚇一跳「啊！」停住）。變調時 -h 會脫落！" },
        { sym: "-p（雙唇閉塞）", ex: "壓 ap・急 kip・葉 hio̍h/ia̍p・十 tsa̍p", demoTl: "ap, kip, ia̍p, tsa̍p", tip: "與 -m 對應：短促唸完立刻緊閉雙唇（不要再張開送氣）。" },
        { sym: "-t（舌尖閉塞）", ex: "結 kat・直 ti̍t・骨 kut・月 gua̍t", demoTl: "kat, ti̍t, kut, gua̍t", tip: "與 -n 對應：短促唸完舌尖立刻頂住上齒齦截斷氣流。" },
        { sym: "-k（舌根閉塞）", ex: "國 kok・竹 tik・毒 to̍k・玉 gio̍k", demoTl: "kok, tik, to̍k, gio̍k", tip: "與 -ng 對應：短促唸完舌根立刻抵住軟顎截斷氣流。" }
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
    { q: "下面哪一個聲母是華語沒有的「濁塞音」（聲帶先振動）？", options: ["g（如：語 gí、𠢕 gâu）", "k（如：顧 kòo）", "kh（如：去 khì）", "h（如：喜 hí）"], ans: 0, exp: "台語四大濁音聲母為 b、g、j（及邊音 l），發音時聲帶須振動，不可唸成清音 p/k/ts。" },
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
