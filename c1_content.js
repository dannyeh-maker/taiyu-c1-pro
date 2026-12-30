// C1 臺灣台語認證（教育部 C 卷）專屬高階學習語料庫
// 依據：教育部《臺灣台語羅馬字拼音方案使用手冊》(113年8月修訂版) & 《臺灣台語推薦用字700字表》(113年8月修正)

window.C1_CONTENT = {
  // 高頻寫作必考 90 詞（用來標記詞庫中的「必考寫作字」，並補足未在 annesia265-544 中的超高頻基礎字）
  coreWritingWords: [
    "抑是","按呢","按怎","愛","袂","袂當","欲","無","無較縒","無彩","的","个","會","會當",
    "𠢕","囡仔","我","阮","彼","遐","遐爾","現出","好佳哉","好勢","予","法度","費氣","伊",
    "也","猶","𪜶","猶原","愈","偌","家己","敢若","共","佮","甲","敢","干焦","仝","到",
    "較","空","徛","克虧","抾","囥","可比","款","看覓","快活","見若","行","今仔日","緊",
    "揀","閣","講","姑不而將","慣勢","懸","規","規氣","幾若","骨力","內","咱","人","咧",
    "你","連鞭","恁","攏","勞力","毋","毋過","毋但","嘛","莫","若","僫","拍算","歹","歹勢",
    "爿","保庇","盤撋","糞埽","散赤","細","四界","序大","啥","啥物","熟似","身軀","上",
    "傷","所費","徙","紲","煞","媠","隨","隨在","代誌","逐","淡薄（仔）","當時","今","鬥",
    "鬥相共","沓","通","頭路","提","疼","刁工","塗","拖","智識","佇","踮","顛倒","定定",
    "定著","牢","著","得","轉","都","佗位","就","當做","昨昏","知","才調","站節","走","這",
    "濟","冊","親像","親情","凊彩","清氣","創","厝","𤆬","攢","揣","賰","遮","才","遮爾",
    "食","誠","照起工","斟酌","從","這馬","一寡（仔）","做伙","作穡","陣","拄","蹛","綴",
    "倚","怨嘆","晏","鬱卒"
  ],

  // 補足超高頻但可能未收在 annesia265-544 的教育部 700 字核心寫作字
  supplementalCore: [
    { word: "抑是", tl: "a̍h-sī", zh: "或是、或者", ex: "好抑是毋好", alt: "益是", note: "書寫選擇關係必用連詞，又音 iah-sī / ah-sī。" },
    { word: "袂", tl: "bē", zh: "不、不能、不會", ex: "袂食袂睏、袂行、袂來", alt: "𣍐", note: "助動詞，與後接動詞分寫，如 bē khì（袂去）；環綴連寫如 bē-kì-tit。" },
    { word: "袂當", tl: "bē-tàng", zh: "不行、不能、不可以", ex: "袂當去、袂當繼續", alt: "袂凍", note: "C 卷論述表「不可、不能」高頻書面詞，切勿寫成「袂凍」。" },
    { word: "欲", tl: "beh", zh: "要、如果、快要", ex: "欲食飯、欲知、強欲", alt: "要、卜", note: "助動詞，與後接動詞分寫，如 beh lâi（欲來）。" },
    { word: "無", tl: "bô", zh: "無、沒有", ex: "無錢、無閒", alt: "", note: "加動詞/形容詞分寫（bô tsò）；加名詞詞彙化當形容詞連寫（bô-tsînn）。" },
    { word: "的", tl: "ê", zh: "的", ex: "我的、公家的", alt: "个", note: "結構助詞，臺羅與前後詞分寫，如 guá ê mi̍h-kiānn。" },
    { word: "个", tl: "ê", zh: "個", ex: "一个、足濟个", alt: "", note: "量詞用「个」，結構助詞用「的」，寫作務必區分。" },
    { word: "會", tl: "ē", zh: "可以、會", ex: "會使、會曉", alt: "", note: "助動詞「會」與後接動詞分寫（ē khì）；「會使、會曉」連寫。" },
    { word: "會當", tl: "ē-tàng", zh: "可以、能夠", ex: "會當去、會當解決", alt: "會凍", note: "C 卷論述提建議時最常用！切勿誤寫為「會凍」。" },
    { word: "𠢕", tl: "gâu", zh: "很會、能幹、擅長、常常", ex: "𠢕早、假𠢕、𠢕煮食", alt: "賢、爻", note: "手寫筆畫較繁時可直接寫臺羅 gâu，避免寫異用字「賢／爻」。" },
    { word: "予", tl: "hōo", zh: "給、被", ex: "予你、予人請", alt: "互", note: "介詞與前後詞分寫（hōo i tsai）；後接輕聲代詞時以 -- 連寫（hōo--lí）。" },
    { word: "法度", tl: "huat-tōo", zh: "辦法", ex: "無法度、想無啥物法度", alt: "", note: "華語「辦法、方法」在台語中說「法度」最道地。" },
    { word: "伊", tl: "i", zh: "他、她", ex: "伊佮我、伊真媠", alt: "", note: "第三人稱單數不分男女皆寫「伊」。" },
    { word: "猶", tl: "iáu", zh: "還、尚", ex: "猶未、猶閣", alt: "", note: "常用複合詞：猶未（iáu-buē）、猶閣（iáu-koh）。" },
    { word: "猶原", tl: "iu-guân", zh: "仍然", ex: "猶原毋知、猶原堅持", alt: "", note: "C 卷書面語表「依然、仍然」的高分用詞。" },
    { word: "愈", tl: "jú", zh: "愈、越", ex: "愈來愈濟", alt: "", note: "連詞與前後詞分寫：jú lâi jú tsē（愈來愈濟）。" },
    { word: "家己", tl: "ka-tī", zh: "自己", ex: "家己人、靠家己", alt: "家治", note: "注意教育部標準用字為「家己」，不是「家治」。" },
    { word: "敢若", tl: "ká-ná", zh: "好像", ex: "伊敢若猶毋知、敢若欲落雨矣", alt: "假若", note: "比喻或推測用詞，亦可配合「親像」（tshin-tshiūnn）交替使用。" },
    { word: "甲", tl: "kah", zh: "得（程度補語助詞）", ex: "食甲足飽、講甲足投機", alt: "𢓜、徦、到", note: "結構助詞「甲」與前後詞分寫，如 kóng kah tsiok hó。" },
    { word: "較", tl: "khah", zh: "比較、更、再", ex: "較濟、閣較好", alt: "卡", note: "副詞與後面成分分寫（khah hó）；多音節副詞 koh-khah suí。切勿寫「卡」。" },
    { word: "閣", tl: "koh", zh: "再、還、更加", ex: "猶閣、閣再", alt: "擱、故", note: "高頻錯誤陷阱！教育部推薦用字是「閣」，不是「擱」。" },
    { word: "講", tl: "kóng", zh: "說、講", ex: "講話、我想講伊會來", alt: "", note: "句末轉折或提醒可用「……講」；引述觀點常用「有人講」。" },
    { word: "咱", tl: "lán", zh: "我們（包含聽者）", ex: "咱人、咱台灣", alt: "", note: "「咱」包含對方（我們大家），「阮」不包含對方。寫評論多用「咱」。" },
    { word: "阮", tl: "guán", zh: "我們（不含聽者）、我的", ex: "阮的、阮兜", alt: "", note: "指自己一方或家庭成員（如阮兜、阮爸母），又音 gún。" },
    { word: "攏", tl: "lóng", zh: "都、皆、全部", ex: "攏是、攏總", alt: "", note: "單音節副詞，與後修飾成分分寫，如 lóng ū（攏有）。" },
    { word: "毋", tl: "m̄", zh: "不", ex: "毋好、毋免、毋知", alt: "不、呣、唔", note: "單字母韻化輔音，調符標在 m 上（m̄）。" },
    { word: "毋過", tl: "m̄-koh", zh: "不過、但是", ex: "想欲買，毋過無錢。", alt: "毋閣", note: "轉折最高頻詞！注意是「毋過」，不是「毋閣」。" },
    { word: "毋但", tl: "m̄-nā", zh: "不但、不只是", ex: "毋但按呢，閣……", alt: "毋爾", note: "遞進句型「毋但……，閣……」（m̄-nā..., koh...），C 卷必備。" },
    { word: "嘛", tl: "mā", zh: "也", ex: "按呢嘛好、我嘛知", alt: "", note: "口語與書面皆極高頻，可與「也」（iā）交替使用增加書面感。" },
    { word: "若", tl: "nā", zh: "若、如果", ex: "早若知、若是", alt: "", note: "假設句「若（是）……，就……」，台語不說「如果」。" },
    { word: "上", tl: "siōng", zh: "上、最", ex: "上好、上濟、上重要", alt: "尚", note: "單音節副詞與後接詞分寫（siōng tuā）。推薦用字是「上」，不是「尚」。" },
    { word: "傷", tl: "siunn", zh: "太", ex: "傷鹹、傷大、傷過", alt: "", note: "表示「太、過於」，切勿直接套華語「太」。" },
    { word: "代誌", tl: "tāi-tsì", zh: "事、事情", ex: "無代誌、這件代誌", alt: "事志", note: "C 卷高頻核心詞，推薦用字為「代誌」。" },
    { word: "逐", tl: "ta̍k", zh: "每", ex: "逐个人、逐擺、逐工", alt: "", note: "表示「每一個、每一次」，如逐个人（ta̍k ê lâng）。" },
    { word: "著", tl: "tio̍h", zh: "對、得、到、必須", ex: "毋著、看著、著愛", alt: "", note: "表「必須、應該」常寫「著愛」（tio̍h-ài）；作動詞補語時多連寫（thiann-tio̍h）。" },
    { word: "就", tl: "tō", zh: "就……", ex: "按呢就著", alt: "著", note: "推薦用字「就」讀 tō（白讀）或 tsiū（文讀，如成就、就業）。" },
    { word: "這", tl: "tse / tsit", zh: "這", ex: "這是啥、這个、這陣", alt: "今、即", note: "指示詞「這」單獨用讀 tse，後接量詞讀 tsit 並分寫（tsit ê lâng）。" },
    { word: "濟", tl: "tsē", zh: "多", ex: "真濟、濟少", alt: "", note: "「多」在台語白讀寫「濟」（tsē），如「真濟人」。" },
    { word: "遮", tl: "tsia / tsiah", zh: "這、這裡／這麼", ex: "佇遮、遮緊", alt: "這、即", note: "「遮的」（tsia--ê 這些；tsia ê 這裡的），輕聲決定詞義！" },
    { word: "遮爾", tl: "tsiah-nī", zh: "多麼、這麼", ex: "遮爾媠、遮爾重要", alt: "遮呢、這呢、即爾", note: "高頻易錯詞！標準用字是「遮爾」，對應遠指「遐爾」（hiah-nī）。" },
    { word: "才", tl: "tsiah", zh: "才", ex: "到今你才知、拄才", alt: "則、即", note: "連接條件結果常用「按呢才（會當）……」。" },
    { word: "這馬", tl: "tsit-má", zh: "現在", ex: "這馬的社會、這馬隨來去", alt: "即馬、這碼、這嘛", note: "文章開頭破題超高頻詞！「這馬台灣社會……」。" },
    { word: "做伙", tl: "tsò-hué", zh: "一起", ex: "做伙打拚、做伙來去", alt: "做夥、作夥", note: "推薦用字是「做伙」，不是「做夥」。" },
    { word: "親像", tl: "tshin-tshiūnn", zh: "好像、好比、例如", ex: "親像講……", alt: "", note: "C 卷舉例神詞！華語「例如」在台語自然說成「親像（講）……」。" },
    { word: "顛倒", tl: "tian-tò", zh: "顛倒、反而", ex: "顛倒反、顛倒好", alt: "", note: "轉折加分詞！表示華語的「反而」。" },
    { word: "定著", tl: "tiānn-tio̍h", zh: "一定、安穩", ex: "定著會成功", alt: "", note: "表示「一定、必定」，比直譯「一定」更具台語韻味。" },
    { word: "沓", tl: "ta̍uh", zh: "慢慢的、反覆", ex: "沓沓仔講、沓沓仔流失", alt: "", note: "常用「沓沓仔」（ta̍uh-ta̍uh-á）表示「逐漸、慢慢地」。" },
    { word: "所費", tl: "sóo-huì", zh: "費用、開支、花費", ex: "都市的所費較懸", alt: "", note: "C 卷經濟／社會議題常用道地書面名詞。" },
    { word: "序大", tl: "sī-tuā", zh: "長輩", ex: "有孝序大、鄉親序大", alt: "視大", note: "高齡化、家庭議題必備詞彙，又常用「序大人」。" },
    { word: "智識", tl: "tì-sik", zh: "知識", ex: "智識份子、增進智識", alt: "知識", note: "注意教育部 700 字表推薦用字為「智識」（tì-sik）！" }
  ],

  // 來自《台語A.pdf》附錄三、附錄四的 10 大臺羅連字符與輕聲防扣分規則
  hyphenRules: [
    {
      id: "R1",
      title: "基本原則：詞內連寫（-），詞與詞分寫（空格）",
      rule: "單一詞彙（雙音節以上複合詞、派生詞）音節間用「-」連寫；句子裡不同詞類構成的詞組互相分寫（空一格）。",
      good: "ha̍k-hāu（學校）、pîng-iú（朋友）、sé sann（洗衫）",
      bad: "ha̍k hāu、sé-sann（及物動詞與賓語應分寫）",
      tip: "及物動詞＋賓語（看電視 khuànn tiān-sī、洗衫 sé sann）要分寫！"
    },
    {
      id: "R2",
      title: "助動詞、副詞、介詞、連詞、助詞：一律分寫",
      rule: "助動詞（ē/bē/beh/ū/bô）、副詞（tsin/lóng/siōng/khah）、介詞（tī/kā/hōo/tuì/thè）、連詞（kah/koh/ia̍h）、結構助詞（ê/kah）皆與前後詞分寫。",
      good: "ē khì（會去）、tsin hó（真好）、guá ê tsheh（我的冊）、kā lâng kóng（共人講）",
      bad: "ē-khì、tsin-hó、guá-ê tsheh、kā-lâng kóng",
      tip: "多音節副詞內部連寫，但與後面動詞分寫：m̄-bián khì（毋免去）、koh-khah suí（閣較媠）。"
    },
    {
      id: "R3",
      title: "輕聲符號（--）：前不留空格，保留原調！",
      rule: "輕聲詞前加雙連字號「--」，前面**絕對不空格**，且輕聲字**仍須標示原本聲調**！多個輕聲連綴時，每個詞前都加「--」。",
      good: "tsáu--tshut-khì（走出去）、khuànn--tio̍h--ah（看著矣）、āu--ji̍t（後日）、Lí--sian-sinn（李先生）",
      bad: "tsáu --tshut-khì（多了空格）、tsáu--tshut-khi（漏標原調）、tsáu-tshut-khì（漏輕聲符）",
      tip: "口訣：雙槓黏前面，原調不能刪！句尾助詞讀輕聲時亦同：Hó--bô?、Ū--ah!"
    },
    {
      id: "R4",
      title: "詞彙化連寫 vs. 詞組分寫（意義完全不同！）",
      rule: "慣用詞組一旦「詞彙化」成固定意思就必須連寫；保留字面原意則分寫。",
      good: "thâu-khak-thiànn（傷腦筋）vs. thâu-khak thiànn（頭痛）；ū-tsînn（富有）vs. ū tsînn（有錢）",
      bad: "把「吃素」tsia̍h-tshài 與「吃青菜」tsia̍h tshài 寫混",
      tip: "C 卷最愛考的辨義對照：oo-niau（時髦女性）vs. oo niau（黑貓）；tshenn-mê-gû（文盲）vs. tshenn-mê ê gû（瞎牛）。"
    },
    {
      id: "R5",
      title: "單音節補語／方位詞連寫；多音節分寫",
      rule: "「名方結構」與「動補結構」中，單音節方位詞或補語與前字連寫；雙音節以上則分寫。",
      good: "toh-á-tíng（桌仔頂）vs. toh-á tíng-kuân（桌仔頂懸）；siá-liáu（寫了）vs. tsíng-lí hó-sè（整理好勢）",
      bad: "toh-á-tíng-kuân、tsíng-lí-hó-sè、pâi-tsò-hué",
      tip: "記住：單音節黏一起（kóng-suah、tuā-mn̂g-āu），雙音節要分開（pâi tsò-hué）！"
    },
    {
      id: "R6",
      title: "指示詞與數詞量詞的分寫規則",
      rule: "指示詞（tsit/hit/tó）與數詞後接量詞時**分寫**；11～99 整數連寫；「百千萬億兆」黏前面數字、跟後面分寫。",
      good: "tsit ê lâng（這个人）、sann ê lâng（三个人）、jī-tsa̍p-sann（二十三）、sann-pah gōo（三百五）",
      bad: "tsit-ê lâng、sann-ê lâng、sann-pah-gōo",
      tip: "注意！詞彙化的指示詞才連寫：tsit-tsūn（這陣）、hit-lō（彼號）、tsiah-nī（遮爾）。"
    },
    {
      id: "R7",
      title: "「有／無」接形容詞分寫，接名詞變形容詞連寫",
      rule: "「有、無」＋形容詞 → 分寫；「有、無」＋名詞構成形容詞 → 連寫。",
      good: "ū suí（有媠）、bô suí（無媠）；ū-tshù-bī（有趣味）、bô-tsînn（無錢／貧窮）",
      bad: "ū-suí、ū tshù-bī（表「有趣」時應連寫）",
      tip: "問自己後面是形容詞還是名詞：媠是形容詞所以分寫，趣味是名詞所以連寫！"
    },
    {
      id: "R8",
      title: "「會……得／袂……得」環綴與時貌標誌連寫",
      rule: "動詞與環綴（會/袂……得）連寫；動詞與時貌標誌「咧、著、過」連寫。",
      good: "ē-kì-tit（會記得）、bē-hiáu-tit（袂曉得）、khiā--leh（徛咧）、khuànn-kuè（看過）",
      bad: "ē kì tit、khuànn kuè sann pún tsheh",
      tip: "「thiann-tio̍h siann（聽著聲）」：動詞+著連寫，後面賓語分寫。"
    },
    {
      id: "R9",
      title: "專有名詞大小寫與分寫規則",
      rule: "句首、姓名（姓與名分寫）、地名、機關名首字母大寫；專名後接單音節通名連寫，雙音節以上分寫。",
      good: "Tâi-pak-tshī（臺北市）、Tâi-lâm-lâng（臺南人）、Tâi-uân Hái-kiap（臺灣海峽）、Tōo Tshong-bîng（杜聰明）",
      bad: "Tâi-pak Tshī、Tâi-uân-Hái-kiap、pài-it 寫成 Pài-it（月份星期不大寫！）",
      tip: "注意手冊規定：月份（sann-gue̍h）、星期（pài-it）連寫且**首字母不大寫**！"
    },
    {
      id: "R10",
      title: "調符標記優先順序與標點半形",
      rule: "調符順序：a > oo > e, o > i, u；iu 標 u、ui 標 i；oo 和 ng 標在第一個字母；單獨 m 標在 m。全羅書寫用半形標點。",
      good: "ài、iô、iû（油）、uī（位）、thôo（塗）、n̂g（黃）、m̄（毋）",
      bad: "aì、íu、uî、toô、nĝ",
      tip: "最常標錯就是 iu（標後面 u）跟 ui（標後面 i），以及 oo 標在第一個 o（thôo）！"
    }
  ],

  // 臺羅連字符＆輕聲實戰測驗（25 題）
  hyphenQuizzes: [
    {
      q: "「這个人」（這個人）依照教育部臺羅規範應該怎麼寫？",
      options: ["tsit ê lâng", "tsit-ê lâng", "tsit-ê-lâng", "tsit--ê lâng"],
      ans: 0,
      exp: "指示詞（tsit）與後接量詞（ê）、名詞（lâng）皆須分寫（台語A.pdf p.52）。"
    },
    {
      q: "「走出去」的正確臺羅輕聲寫法是？",
      options: ["tsáu--tshut-khì", "tsáu --tshut-khì", "tsáu-tshut-khì", "tsáu--tshut-khi"],
      ans: 0,
      exp: "輕聲符「--」前不空格、與前字連寫，且輕聲字仍須保留原本聲調 khì（p.7, p.48）。"
    },
    {
      q: "想表達「真傷腦筋」（詞彙化）而非「頭真的很痛」，該怎麼寫？",
      options: ["tsin thâu-khak-thiànn", "thâu-khak tsin thiànn", "tsin-thâu-khak-thiànn", "tsin thâu-khak thiànn"],
      ans: 0,
      exp: "詞彙化表「傷腦筋」須連寫 thâu-khak-thiànn，副詞 tsin 與其分寫（p.48-49）。"
    },
    {
      q: "「看著矣」（看到了）有兩個輕聲詞連綴，正確寫法是？",
      options: ["khuànn--tio̍h--ah", "khuànn--tio̍h-ah", "khuànn-tio̍h--ah", "khuànn --tio̍h --ah"],
      ans: 0,
      exp: "多個輕聲詞連綴時，各詞前均加「--」且省略空格（p.48）。"
    },
    {
      q: "「整理好勢」（整理妥當）屬於動補結構，正確寫法是？",
      options: ["tsíng-lí hó-sè", "tsíng-lí-hó-sè", "tsíng lí hó-sè", "tsíng-lí--hó-sè"],
      ans: 0,
      exp: "動補結構中，補語為多音節（hó-sè）時與前面的動詞分寫（p.47, p.51）。"
    },
    {
      q: "「寫了」（寫完）屬於單音節動補結構，正確寫法是？",
      options: ["siá-liáu", "siá liáu", "siá--liáu", "siá liáu-ah"],
      ans: 0,
      exp: "單音節動詞和後接單音節補語須連寫：siá-liáu、kóng-suah（p.47, p.51）。"
    },
    {
      q: "「桌仔頂懸」（桌子上頭）的名方結構寫法是？",
      options: ["toh-á tíng-kuân", "toh-á-tíng-kuân", "toh á tíng-kuân", "toh-á--tíng-kuân"],
      ans: 0,
      exp: "方位詞為雙音節（tíng-kuân）時與前面名詞分寫；單音節才連寫（toh-á-tíng）（p.50）。"
    },
    {
      q: "「我的物件」（我的東西）結構助詞的正確寫法是？",
      options: ["guá ê mi̍h-kiānn", "guá-ê mi̍h-kiānn", "guá--ê mi̍h-kiānn", "guá ê mi̍h kiānn"],
      ans: 0,
      exp: "結構助詞「的」（ê）與前後詞分寫；雙音節名詞 mi̍h-kiānn 內部連寫（p.54）。"
    },
    {
      q: "「會記得」的正確寫法是？",
      options: ["ē-kì-tit", "ē kì-tit", "ē kì tit", "ē-kì tit"],
      ans: 0,
      exp: "動詞與環綴「會……得」、「袂……得」一律連寫（p.46, p.51）。"
    },
    {
      q: "「欲來」（要來）中助動詞「欲」的正確寫法是？",
      options: ["beh lâi", "beh-lâi", "beh--lâi", "behlâi"],
      ans: 0,
      exp: "助動詞「會、袂、欲、有、無」與後接動詞分寫（p.51）。"
    },
    {
      q: "想表達「吃素」（詞彙化）而非「吃蔬菜」，該選哪一個？",
      options: ["tsia̍h-tshài", "tsia̍h tshài", "tsia̍h--tshài", "tsia̍h ê tshài"],
      ans: 0,
      exp: "動賓結構詞彙化表「吃素」須連寫 tsia̍h-tshài；表「吃菜」才分寫 tsia̍h tshài（p.49）。"
    },
    {
      q: "「有媠」（漂亮）與「有趣味」（有趣）的正確組合是？",
      options: ["ū suí ／ ū-tshù-bī", "ū-suí ／ ū-tshù-bī", "ū suí ／ ū tshù-bī", "ū-suí ／ ū tshù-bī"],
      ans: 0,
      exp: "「有／無」＋形容詞分寫（ū suí）；「有／無」＋名詞構成形容詞連寫（ū-tshù-bī）（p.52）。"
    },
    {
      q: "「臺北市」與「臺灣海峽」的專有名詞規範寫法是？",
      options: ["Tâi-pak-tshī ／ Tâi-uân Hái-kiap", "Tâi-pak Tshī ／ Tâi-uân Hái-kiap", "Tâi-pak-tshī ／ Tâi-uân-Hái-kiap", "tâi-pak-tshī ／ tâi-uân hái-kiap"],
      ans: 0,
      exp: "專名後接單音節通名連寫（Tâi-pak-tshī）；接雙音節以上分寫（Tâi-uân Hái-kiap）（p.51）。"
    },
    {
      q: "「後天」（後日）與「以後、他日」（後日）的區別寫法是？",
      options: ["āu--ji̍t（後天）／ āu-ji̍t（日後）", "āu-ji̍t（後天）／ āu--ji̍t（日後）", "āu ji̍t（後天）／ āu-ji̍t（日後）", "兩者皆寫 āu-ji̍t"],
      ans: 0,
      exp: "700字表 #023「後日 āu--ji̍t」讀輕聲表「後天」；#024「後日 āu-ji̍t」不讀輕聲表「日後、他日」。"
    },
    {
      q: "「這些」（遮的）與「這裡的」（遮的）如何以臺羅區分？",
      options: ["tsia--ê（這些）／ tsia ê（這裡的）", "tsia-ê（這些）／ tsia ê（這裡的）", "tsia ê（這些）／ tsia--ê（這裡的）", "兩者皆寫 tsia-ê"],
      ans: 0,
      exp: "700字表 #646「遮的 tsia--ê」為這些；#647「遮的 tsia ê」（113年勘誤修正為分寫）為這裡的！"
    },
    {
      q: "「三百五」（350）的數字臺羅規範寫法是？",
      options: ["sann-pah gōo", "sann-pah-gōo", "sann pah gōo", "sann pah-gōo"],
      ans: 0,
      exp: "數字單位詞「百、千、萬、億、兆」與前面數詞連寫，與後面數詞分寫（p.53）。"
    },
    {
      q: "「拜一」（星期一）的正確大小寫與連寫是？",
      options: ["pài-it", "Pài-it", "pài it", "Pài-It"],
      ans: 0,
      exp: "月份名、星期名連寫，且首字母不大寫（p.53）。"
    },
    {
      q: "「油」與「位」的聲調符號應該標在哪個字母上？",
      options: ["iû ／ uī", "îu ／ ūi", "iú ／ uì", "îu ／ uī"],
      ans: 0,
      exp: "i、u 同時出現時，前者是介音，後者為主要元音：iu 標 u（iû），ui 標 i（uī）（p.7）。"
    },
    {
      q: "「塗」（泥土，第5調）與「黃」（第5調）的正確標調是？",
      options: ["thôo ／ n̂g", "thoô ／ nĝ", "thōo ／ n̄g", "thóo ／ ńg"],
      ans: 0,
      exp: "雙字母 oo 及韻化輔音 ng，調符皆標在第一個字母上：thôo、n̂g（p.7）。"
    },
    {
      q: "「講甲足花」（說得天花亂墜）中助詞「甲」的寫法是？",
      options: ["kóng kah tsiok hue", "kóng-kah tsiok hue", "kóng kah tsiok-hue", "kóng-kah-tsiok-hue"],
      ans: 0,
      exp: "結構助詞「甲」（kah）與前後詞分寫；副詞 tsiok 與後面分寫（p.54）。"
    },
    {
      q: "「愈來愈乖」的正確分寫是？",
      options: ["jú lâi jú kuai", "jú-lâi-jú-kuai", "jú-lâi jú-kuai", "jú lâi-jú kuai"],
      ans: 0,
      exp: "連詞「愈」（jú）與前後詞分寫（p.54）。"
    },
    {
      q: "「閣較媠」（更加漂亮）的正確寫法是？",
      options: ["koh-khah suí", "koh khah suí", "koh-khah-suí", "koh khah-suí"],
      ans: 0,
      exp: "多音節副詞內部連寫（koh-khah），但與所修飾的形容詞（suí）分寫（p.52）。"
    },
    {
      q: "「看過三本冊」的正確寫法是？",
      options: ["khuànn-kuè sann pún tsheh", "khuànn kuè sann pún tsheh", "khuànn-kuè sann-pún tsheh", "khuànn-kuè sann pún-tsheh"],
      ans: 0,
      exp: "動詞＋時貌標誌「過」連寫（khuànn-kuè）；數詞、量詞、名詞彼此分寫（p.51, p.53）。"
    },
    {
      q: "「替百姓講話」中介詞「替」的正確寫法是？",
      options: ["thè peh-sènn kóng-uē", "thè-peh-sènn kóng-uē", "thè peh-sènn kóng uē", "thè-peh sènn kóng-uē"],
      ans: 0,
      exp: "介詞（thè）與前後詞分寫（p.54）。"
    },
    {
      q: "「三分之一」這類分數的正確寫法是？",
      options: ["sann hun tsi it", "sann-hun-tsi-it", "sann-hun tsi-it", "sann hun-tsi-it"],
      ans: 0,
      exp: "分數之各音節分寫：sann hun tsi it、sann siânn jī（p.53）。"
    }
  ],

  // 戒掉「華語直譯腔」對照表（C 卷寫作提分最關鍵！）
  antiMandarin: [
    { zh: "現在、如今", bad: "現在 (hiān-tsāi) 一直重複", good: "這馬 (tsit-má) ／ 現此時 (hiān-tshú-sî) ／ 如今 (jû-kim)", ex: "這馬台灣社會面臨少子化的問題。" },
    { zh: "但是、可是", bad: "但是 (tān-sī) 單調重複", good: "毋過 (m̄-koh) ／ 顛倒 (tian-tò，反而)", ex: "科技帶來便利，毋過嘛造成人際疏離。" },
    { zh: "不但……而且……", bad: "不僅……而且……", good: "毋但……，閣…… (m̄-nā..., koh...)", ex: "毋但愛保護環境，閣愛從日常生活做起。" },
    { zh: "如果……就……", bad: "如果 (jû-kó)", good: "若（是）……，就…… (nā(-sī)..., tō...)", ex: "咱若無重視母語，文化就會沓沓仔流失。" },
    { zh: "例如、比如說", bad: "例如 (lē-jû) 一直用", good: "親像（講） (tshin-tshiūnn (kóng)) ／ 可比講 (khó-pí kóng)", ex: "親像講，社區會當定期舉辦台語故事活動。" },
    { zh: "能夠、可以", bad: "可以 (khó-í)", good: "會當 (ē-tàng) ／ 會使 (ē-sái)", ex: "政府會當透過補助來鼓勵創作。" },
    { zh: "不能、不可以", bad: "不可以、不能", good: "袂當 (bē-tàng) ／ 袂使 (bē-sái) ／ 毋通 (m̄-thang，別)", ex: "咱袂當干焦看眼前的利益。" },
    { zh: "非常、很、太", bad: "非常、很、太", good: "真 (tsin) ／ 誠 (tsiânn) ／ 遮爾 (tsiah-nī，這麼) ／ 傷 (siunn，太)", ex: "這件代誌對後一代誠重要，毋通傷輕視。" },
    { zh: "越來越……", bad: "越來越……", good: "愈來愈…… (jú lâi jú...)", ex: "高齡人口愈來愈濟，長照制度愛趕緊完善。" },
    { zh: "沒辦法／有辦法", bad: "沒辦法 (bô pān-huat)", good: "無法度 (bô huat-tōo) ／ 有法度 (ū huat-tōo)", ex: "單靠個人無法度解決，愛靠大家鬥相共。" },
    { zh: "逐漸、慢慢地", bad: "逐漸 (tio̍k-tsiām)", good: "沓沓仔 (ta̍uh-ta̍uh-á) ／ 慢慢仔 (bān-bān-á)", ex: "傳統手藝若無人傳承，就會沓沓仔失傳。" },
    { zh: "常常、時常", bad: "經常、常常", good: "定定 (tiānn-tiānn) ／ 三不五時 (sam-put-gōo-sî)", ex: "序大定定提醒咱，做人愛有站節。" },
    { zh: "只有、僅僅", bad: "只有、僅僅", good: "干焦 (kan-na) ／ 單單 (tan-tan)", ex: "學習母語袂當干焦靠學校一禮拜一節課。" },
    { zh: "仍然、依然", bad: "依然", good: "猶原 (iu-guân) ／ 猶閣 (iáu-koh)", ex: "雖然時代咧變，傳統美德猶原有伊的價值。" },
    { zh: "一定要、必須", bad: "必須要", good: "著愛 (tio̍h-ài) ／ 定著愛 (tiānn-tio̍h ài)", ex: "咱著愛家己先開口講，才有可能影響別人。" },
    { zh: "一起、共同", bad: "一起", good: "做伙 (tsò-hué) ／ 鬥陣 (tàu-tīn) ／ 鬥相共 (tàu-sann-kāng，幫忙)", ex: "家庭佮學校做伙拍拚，效果才會好。" },
    { zh: "和、與、跟", bad: "和 (hô)", good: "佮 (kah) ／ 參 (tsham)", ex: "經濟發展佮環境保護愛維持平衡。" },
    { zh: "把、對、給", bad: "把 (pá)", good: "共 (kā) ／ 予 (hōo)", ex: "咱愛共寶貴的台灣文化保留落來，傳予後一代。" },
    { zh: "每個人、每次", bad: "每個人", good: "逐个人 (ta̍k ê lâng) ／ 逐擺 (ta̍k pái)", ex: "逐个人攏有責任維護公共環境的清氣。" },
    { zh: "什麼、怎麼", bad: "什麼、怎麼", good: "啥物 (siánn-mih) ／ 按怎 (án-tsuánn)", ex: "咱愛思考按怎用新科技來幫贊傳統產業。" }
  ],

  // C1 加分俗諺與四字語（精選寫作百搭 18 句）
  proverbs: [
    { text: "食果子，拜樹頭。", tl: "Tsia̍h kué-tsí, pài tshiū-thâu.", zh: "飲水思源，不忘根本。", theme: "文化傳承／孝道／母語" },
    { text: "人咧做，天咧看。", tl: "Lâng teh tsò, thinn teh khuànn.", zh: "舉頭三尺有神明，強調自律與公義。", theme: "誠信／食安／社會倫理" },
    { text: "戲棚跤徛久就是你的。", tl: "Hì-pênn-kha khiā kú tō sī lí--ê.", zh: "持之以恆、堅持到底終會成功。", theme: "努力／教育／職涯" },
    { text: "一枝草，一點露。", tl: "Tsi̍t ki tsháu, tsi̍t tiám lōo.", zh: "天無絕人之路，萬物皆有生機與價值。", theme: "多元價值／弱勢關懷" },
    { text: "好空鬥相報。", tl: "Hó-khang tàu-sann-pò.", zh: "有好康互相分享，展現台灣人情味。", theme: "社區互動／網路資訊" },
    { text: "千金買厝，萬金買厝邊。", tl: "Tshian-kim bé tshù, bān-kim bé tshù-pinn.", zh: "好鄰居比好房子更珍貴。", theme: "社區營造／人際關係" },
    { text: "細漢偷挽匏，大漢偷牽牛。", tl: "Sè-hàn thau bán pû, tuā-hàn thau khan gû.", zh: "小惡不改終成大患，重視品格教育。", theme: "家庭教育／法治觀念" },
    { text: "三日無餾，peh上樹。", tl: "Sann ji̍t bô liū, peh tsiūnn tshiū.", zh: "三天不複習就會生疏遺忘。", theme: "學習／母語練習" },
    { text: "大鼎煮的飯較好食。", tl: "Tuā-tiánn tsú ê pn̄g khah hó-tsia̍h.", zh: "大家分工合作、共襄盛舉力量大。", theme: "團隊合作／公共事務" },
    { text: "照起工做。", tl: "Tsiàu-khí-kang tsò.", zh: "按部就班、腳踏實地把事做好。", theme: "職人精神／品質安全" },
    { text: "有量就有福。", tl: "Ū-liōng tō ū-hok.", zh: "心胸寬大、能包容他人就有福氣。", theme: "人際溝通／社會和諧" },
    { text: "輸人毋輸陣，輸陣歹看面。", tl: "Su lâng m̄ su tīn, su tīn pháinn-khuànn-bīn.", zh: "強調團體榮譽與拚勁，但亦可反思過度面子文化。", theme: "文化反思／競賽精神" },
    { text: "緊紡無好紗，緊嫁無好大家。", tl: "Kín pháng bô hó se, kín kè bô hó ta-ke.", zh: "欲速則不達，凡事須深思熟慮。", theme: "慢活／審慎決策" },
    { text: "一人一家代，公媽隨人祀。", tl: "Tsi̍t lâng tsi̍t ke tāi, kong-má suî lâng sài.", zh: "現代人各掃門前雪、冷漠現象的寫照。", theme: "都市疏離／社會冷漠" },
    { text: "家和萬事興。", tl: "Ka-hô bān-sū hing.", zh: "家庭和睦，萬事皆順遂。", theme: "家庭溝通／世代關係" },
    { text: "無較縒。", tl: "Bô-khah-tsua̍h.", zh: "於事無補、沒用。", theme: "批評無效政策／光說不練" },
    { text: "有站節。", tl: "Ū tsām-tsat.", zh: "做事有分寸、有節制。", theme: "網路言論／AI規範／自律" },
    { text: "拍斷手骨顛倒勇。", tl: "Phah-tn̄g tshiú-kut tian-tò ióng.", zh: "越挫越勇、化危機為轉機。", theme: "面對挫折／危機處理" }
  ],

  // C 卷寫作萬用結構骨架（起承轉合）
  writingFrames: [
    {
      stage: "起｜破題點出背景與立場",
      patterns: [
        { hz: "這馬台灣社會，……的現象愈來愈普遍。", tl: "Tsit-má Tâi-uân siā-huē, ... ê hiān-siōng jú lâi jú phóo-phiàn." },
        { hz: "針對這件代誌，有人認為……；毋過，照我的看法……。", tl: "Tsiam-tuì tsit kiānn tāi-tsì, ū-lâng jīn-uî ...; m̄-koh, tsiàu guá ê khuànn-huat ..." },
        { hz: "這个問題毋但影響著咱的日常生活，閣關係著後一代的未來。", tl: "Tsit ê būn-tê m̄-nā íng-hióng tio̍h lán ê ji̍t-siông sing-ua̍h, koh kuan-hē tio̍h āu-tsi̍t-tāi ê bī-lâi." }
      ]
    },
    {
      stage: "承｜展開核心理由與舉例",
      patterns: [
        { hz: "頭先（第一），咱著愛了解這背後的緣故。", tl: "Thâu-sing (Tē-it), lán tio̍h-ài liáu-kái tse puē-āu ê iân-kòo." },
        { hz: "親像講，……就是上明顯的例。", tl: "Tshin-tshiūnn kóng, ... tō sī siōng bîng-hián ê lē." },
        { hz: "閣再講（第二），若無……，顛倒會造成……。", tl: "Koh-tsài kóng (Tē-jī), nā bô ..., tian-tò ē tsō-sîng ..." }
      ]
    },
    {
      stage: "轉｜提出具體做法或反面思考",
      patterns: [
        { hz: "若是干焦怨嘆嘛無較縒，咱愛揣出具體的法度來解決。", tl: "Nā-sī kan-na uàn-thàn mā bô-khah-tsua̍h, lán ài tshuē-tshut kū-thé ê huat-tōo lâi kái-kuat." },
        { hz: "對家庭／學校／政府來講，會當……。", tl: "Tuì ka-tîng / ha̍k-hāu / tsìng-hú lâi kóng, ē-tàng ..." },
        { hz: "雖然這並毋是一工兩工就看會著成果的代誌，毋過……。", tl: "Sui-jiân tse pīng m̄-sī tsi̍t kang nn̄g kang tō khuànn-ē-tio̍h sîng-kó ê tāi-tsì, m̄-koh ..." }
      ]
    },
    {
      stage: "合｜總結呼應與升華",
      patterns: [
        { hz: "總講一句，……並無衝突，關鍵是咱愛有站節／維持平衡。", tl: "Tsóng kóng tsi̍t kù, ... pīng bô tshiong-tu̍t, kuan-kiān sī lán ài ū tsām-tsat / uî-tshî pîng-hîng." },
        { hz: "只要逐个人願意對家己做起，做伙鬥相共，定著會當……。", tl: "Tsí-iàu ta̍k ê lâng guān-ì tuì ka-tī tsò-khí, tsò-hué tàu-sann-kāng, tiānn-tio̍h ē-tàng ..." },
        { hz: "正所謂「（套用俗諺）」，……才是上長遠的路。", tl: "Tsiànn sóo-uī '...', tsiah sī siōng tn̂g-uán ê lōo." }
      ]
    }
  ],

  // C 卷書寫實戰題庫（含完整 C1 雙版本範文）
  writingPrompts: [
    {
      id: "W1",
      type: "評論寫作",
      targetWords: "150～200 字",
      minutes: 15,
      title: "家庭母語環境與語言生態",
      stimulus: "這馬台灣有真濟少年父母，佇厝內攏習慣講華語，真少講臺灣台語。有人認為，講華語較有競爭力，囡仔若會曉講華語佮英語就夠額矣；毋過，嘛有人煩惱，若無對厝內開始營造母語環境，台語會沓沓仔流失，以後囡仔毋但袂曉佮序大溝通，連咱家己的文化根源嘛會失落去。",
      task: "1. 你對這个現象有啥物看法？\n2. 你認為家庭、學校抑是政府，會當用啥物具體的法度來面對這个問題？",
      keywords: ["這馬 (tsit-má)", "競爭力 (kīng-tsing-li̍k)", "母語環境 (bó-gí khuân-kíng)", "沓沓仔 (ta̍uh-ta̍uh-á)", "序大 (sī-tuā)", "鬥相共 (tàu-sann-kāng)"],
      modelHanlo: "針對這个現象，我認為語言的學習並無衝突，毋免為了競爭力就放捔家己的母語。囡仔細漢吸收能力上好，會曉講華語、英語，同時閣會曉講台語，顛倒閣較有多元文化的優勢。正所謂「食果子，拜樹頭」，台語承載著台灣的歷史佮人情味，若無保護，親像自然生態失去多樣性仝款，一旦流失就真僫救轉來。\n\n欲改善這个問題，家庭是上關鍵的第一步。爸母會當對日常生活做起，親像食飯、𨑨迌的時陣自然講台語，莫予囡仔感覺講台語真壓力。另外，學校嘛會當設計趣味的實作課程，政府則應該鼓勵創作較濟少年人佮意的台語影視佮數位內容。只要家庭、學校佮政府做伙鬥相共，台語定著會當世代傳承落去。",
      modelTailo: "Tsiam-tuì tsit ê hiān-siōng, guá jīn-uî gí-giân ê ha̍k-si̍p pīng bô tshiong-tu̍t, m̄-bián uī-tio̍h kīng-tsing-li̍k tō pàng-sak ka-tī ê bó-gí. Gín-á sè-hàn khip-siu lîng-li̍k siōng hó, ē-hiáu kóng Huâ-gí, Ing-gí, tông-sî koh ē-hiáu kóng Tâi-gí, tian-tò koh-khah ū to-guân bûn-huà ê iu-sè. Tsiànn sóo-uī \"Tsia̍h kué-tsí, pài tshiū-thâu\", Tâi-gí sîng-tsài tio̍h Tâi-uân ê li̍k-sú kah jîn-tsîng-bī, nā bô pó-hōo, tshin-tshiūnn tsū-jiân sing-thài sit-khì to-iūnn-sìng kāng-khuán, it-tàn liû-sit tō tsin oh kiù--tńg-lâi.\n\nBeh kái-siān tsit ê būn-tê, ka-tîng sī siōng kuan-kiān ê tē-it pōo. Pē-bú ē-tàng tuì ji̍t-siông sing-ua̍h tsò-khí, tshin-tshiūnn tsia̍h-pn̄g, tshit-thô ê sî-tsūn tsū-jiân kóng Tâi-gí, mài hōo gín-á kám-kak kóng Tâi-gí tsin ap-li̍k. Līng-guā, ha̍k-hāu mā ē-tàng siat-kè tshù-bī ê si̍t-tsok khò-tîng, tsìng-hú tsik ing-kai kóo-lē tshòng-tsok khah tsē siàu-liân-lâng kah-ì ê Tâi-gí iánn-sī kah sòo-uī lāi-iông. Tsí-iàu ka-tîng, ha̍k-hāu kah tsìng-hú tsò-hué tàu-sann-kāng, Tâi-gí tiānn-tio̍h ē-tàng sè-tāi thuân-sîng--lo̍h-khì."
    },
    {
      id: "W2",
      type: "評論寫作",
      targetWords: "150～200 字",
      minutes: 15,
      title: "手機仔佮人工智慧對人際關係的影響",
      stimulus: "這馬逐个人出門攏離袂開手機仔，連一家伙仔做伙食飯，嘛定定看著逐家低頭滑手機仔，真少開講。閣加上人工智慧（AI）愈來愈發達，有人甚至會直接共 AI 傾吐心事，感覺比佮真人盤撋閣較輕鬆。",
      task: "1. 你按怎看現代人愈來愈倚靠手機仔佮 AI 這个現象？\n2. 咱應該按怎調整生活習慣，才袂予科技破壞真實的人際關係？",
      keywords: ["一家伙仔 (tsi̍t ke-hué-á)", "盤撋 (puânn-nuá)", "倚靠 (uá-khò)", "有站節 (ū tsām-tsat)", "溫度 (un-tōo)"],
      modelHanlo: "科技本底是欲幫贊人類生活較便利，毋過這馬真濟人顛倒予手機仔佮 AI 綁牢牢，這實在值得咱斟酌反思。AI 雖然真𠢕講話，隨時攏會當陪咱開講，毋過伊畢竟無真實的感情佮生活經驗；若傷過倚靠虛擬世界，久來咱就會漸漸袂曉佮身邊的人盤撋，家己嘛會愈來愈寂寞。\n\n照我的看法，咱毋免排斥科技，關鍵是使用愛「有站節」。親像講，一家伙仔食飯的時陣，會當約定共手機仔囥邊仔，專心聽對方分享一工的代誌；放假的時陣，嘛愛定定約親情朋友出門行踏，面對面相借問。科技會當幫咱省時間，毋過人佮人之間的溫度，猶原愛靠真實的互動才有法度累積。",
      modelTailo: "Kho-ki pún-té sī beh pang-tsān jîn-luī sing-ua̍h khah piān-lī, m̄-koh tsit-má tsin tsē lâng tian-tò hōo tshiú-ki-á kah AI pa̍k tiâu-tiâu, tse si̍t-tsāi ta̍t-tit lán tsim-tsiok huán-su. AI sui-jiân tsin gâu kóng-uē, suî-sî lóng ē-tàng puê lán khai-káng, m̄-koh i pit-kìng bô tsin-si̍t ê kám-tsîng kah sing-ua̍h king-giām; nā siunn-kuè uá-khò hi-gí sè-kài, kú--lâi lán tō ē tsiām-tsiām bē-hiáu kah sin-pinn ê lâng puânn-nuá, ka-tī mā ē jú lâi jú tsi̍k-bo̍k.\n\nTsiàu guá ê khuànn-huat, lán m̄-bián pâi-thik kho-ki, kuan-kiān sī sú-iōng ài \"ū tsām-tsat\". Tshin-tshiūnn kóng, tsi̍t ke-hué-á tsia̍h-pn̄g ê sî-tsūn, ē-tàng iok-tīng kā tshiú-ki-á khǹg pinn--á, tsuan-sim thiann tuì-hong hun-hióng tsi̍t kang ê tāi-tsì; pàng-ká ê sî-tsūn, mā ài tiānn-tiānn iok tshin-tsiânn pîng-iú tshut-mn̂g kiânn-ta̍h, bīn-tuì-bīn sio-tsioh-mn̄g. Kho-ki ē-tàng pang lán síng sî-kan, m̄-koh lâng kah lâng tsi-kan ê un-tōo, iu-guân ài khò tsin-si̍t ê hōo-tōng tsiah ū huat-tōo luí-tsik."
    },
    {
      id: "W3",
      type: "評論寫作",
      targetWords: "150～200 字",
      minutes: 15,
      title: "網購包裝佮減塑環保的兩難",
      stimulus: "網路買物件誠利便，毋過逐擺收著包裹，外口攏包著厚厚的紙箱、塑膠袋仔佮泡綿，拆了就變成規堆糞埽。有人講環保愛靠消費者家己減買，嘛有人認為廠商佮政府才應該負上大的責任。",
      task: "請你評論頂面的看法，說明你認為「減量包裝」應該由誰來做起，並提出具體建議。",
      keywords: ["利便 (lī-piān)", "糞埽 (pùn-sò)", "討債 (thó-tsè)", "循環 (sûn-huân)", "照起工 (tsiàu-khí-kang)"],
      modelHanlo: "網購雖然省時閣利便，毋過過度包裝確實造成真嚴重的環境負擔，看著規堆拆完就擲掉的塑膠袋仔，實在有夠討債。我認為減塑的責任袂當干焦推予消費者抑是廠商任何一方，愛雙方佮政府做伙配合，才有法度真正改善。\n\n頭先，政府會當訂定明確的規範，限制過度包裝，並獎勵業者使用可重複利用的循環箱；第二，電商平台應該主動提供「無額外包裝」抑是「合併寄送」的選項；上尾，咱消費者嘛愛養成好習慣，買物件進前先想清楚敢真正有需要，收著紙箱嘛愛照起工分類回收。只要逐家攏肯多做一步，便利佮環保其實會當兼顧。",
      modelTailo: "Bāng-kòo sui-jiân síng-sî koh lī-piān, m̄-koh kuè-tōo pau-tsong khak-si̍t tsō-sîng tsin giâm-tiōng ê khuân-kíng hū-tam, khuànn-tio̍h kui-tui thiah-uân tō tàn-tiāu ê sok-ka-tē-á, si̍t-tsāi ū-kàu thó-tsè. Guá jīn-uî kiám-sok ê tsik-jīm bē-tàng kan-na the hōo siau-huì-tsiá ia̍h-sī tshiúnn-siong jīm-hô tsi̍t hong, ài siang-hong kah tsìng-hú tsò-hué phuè-ha̍p, tsiah ū huat-tōo tsin-tsiànn kái-siān.\n\nThâu-sing, tsìng-hú ē-tàng tīng-tīng bîng-khak ê kui-huān, hān-tsè kuè-tōo pau-tsong, pīng tsióng-lē gia̍p-tsiá sú-iōng khó tiông-ho̍k lī-iōng ê sûn-huân-siunn; tē-jī, tiān-siong pîng-tâi ing-kai tsú-tōng thê-kiong \"bô gia̍h-guā pau-tsong\" ia̍h-sī \"ha̍p-pìng kià-sàng\" ê suán-hāng; siōng-bué, lán siau-huì-tsiá mā ài ióng-sîng hó si̍p-kuàn, bé mi̍h-kiānn tsìn-tsîng sing siūnn tshing-tshó kám tsin-tsiànn ū su-iàu, siu-tio̍h tsuá-siunn mā ài tsiàu-khí-kang hun-luī huê-siu. Tsí-iàu ta̍k-ke lóng khíng to tsò tsi̍t pōo, piān-lī kah khuân-pó kî-si̍t ē-tàng kiam-kòo."
    },
    {
      id: "W4",
      type: "文章寫作（長文）",
      targetWords: "250～300 字",
      minutes: 25,
      title: "台灣進入超高齡社會的挑戰佮機會",
      stimulus: "台灣已經進入「超高齡社會」，每五个台灣人當中，就有一个超過六十五歲。請以「面對超高齡社會，咱應該按怎準備？」為題，寫一篇 250～300 字的短文，說明你觀察著的現象、帶來的挑戰，以及個人、家庭抑是社會會當按怎因應。",
      task: "結構建議：第1段破題現況 → 第2段分析挑戰（照顧、醫療、獨居孤單）→ 第3段提出個人與社會的因應法度（老有所用、社區據點、健康管理）→ 結尾總結。",
      keywords: ["序大 (sī-tuā)", "勇健 (ióng-kiānn)", "所費 (sóo-huì)", "頭路 (thâu-lōo)", "鬥相共 (tàu-sann-kāng)", "快活 (khuìnn-ua̍h)"],
      modelHanlo: "這馬行佇台灣的大街小巷，會當真明顯感受著老歲仔人愈來愈濟。台灣已經正式進入超高齡社會，這毋但是人口數字的變化，閣深深影響著逐个家庭的生活節奏佮整個社會的運作。\n\n高齡化上直接的挑戰，就是照顧人力不足佮醫療所費愈來愈懸。真濟少年人愛出外食頭路，無法度規工留佇厝裡照顧序大；另一方面，有寡長輩退休了後失去生活重心，定定感覺寂寞鬱卒，身體嘛沓沓仔變䆀。若是咱猶原用過去的觀念來看待「變老」，社會的負擔定著會愈來愈重。\n\n毋過，高齡化其實嘛藏著新的機會。對個人來講，趁猶少年就愛養成運動的習慣、存好退休準備，老來才會勇健快活；對社會來講，咱應該打破年齡的限制，鼓勵健康閣有經驗的銀髮族繼續參與志工抑是彈性工作，予序大人會當發揮才調、感受家己的價值。同時，政府佮社區嘛愛加強關懷據點，予老歲仔人佇熟似的社區就近受著照顧、有伴會當開講。\n\n總講一句，變老是逐个人攏會行過的歷程。只要咱提早準備、用心營造友善長輩的環境，超高齡社會就毋是負擔，顛倒會成做一個閣較成熟、有溫度的社會。",
      modelTailo: "Tsit-má kiânn tī Tâi-uân ê tuā-ke sió-hāng, ē-tàng tsin bîng-hián kám-siū tio̍h lāu-huè-á-lâng jú lâi jú tsē. Tâi-uân í-king tsìng-sik tsìn-ji̍p tshiau-ko-lîng siā-huē, tse m̄-nā sī jîn-kháu sòo-jī ê piàn-huà, koh tshim-tshim íng-hióng tio̍h ta̍k ê ka-tîng ê sing-ua̍h tsiat-tsàu kah tsíng-kò siā-huē ê ūn-tsok.\n\nKo-lîng-huà siōng ti̍t-tsiap ê thiau-tsiàn, tō sī tsiàu-kòo jîn-li̍k put-tsiok kah i-liâu sóo-huì jú lâi jú kuân. Tsin tsē siàu-liân-lâng ài tshut-guā tsia̍h-thâu-lōo, bô huat-tōo kui kang lâu tī tshù--lí tsiàu-kòo sī-tuā; līng tsi̍t hong-bīn, ū-kuá tióng-puè thè-hiu liáu-āu sit-khì sing-ua̍h tiōng-sim, tiānn-tiānn kám-kak tsi̍k-bo̍k ut-tsut, sin-khu mā ta̍uh-ta̍uh-á piàn bái. Nā-sī lán iu-guân iōng kuè-khì ê kuan-liām lâi khuànn-thāi \"piàn lāu\", siā-huē ê hū-tam tiānn-tio̍h ē jú lâi jú tāng.\n\nM̄-koh, ko-lîng-huà kî-si̍t mā tshàng tio̍h sin ê ki-huē. Tuì kò-jîn lâi kóng, thàn iáu siàu-liân tō ài ióng-sîng ūn-tōng ê si̍p-kuàn, tshûn hó thè-hiu tsún-pī, lāu--lâi tsiah ē ióng-kiānn khuìnn-ua̍h; tuì siā-huē lâi kóng, lán ing-kai tánn-phuà nî-lîng ê hān-tsè, kóo-lē kiān-khong koh ū king-giām ê gîn-huat-tso̍k kè-sio̍k tsham-ú tsì-kang ia̍h-sī tuânn-sìng kang-tsok, hōo sī-tuā-lâng ē-tàng huat-hui tsâi-tiāu, kám-siū ka-tī ê kè-ta̍t. Tông-sî, tsìng-hú kah siā-huē mā ài ka-kiông kuan-huâi kì-tiám, hōo lāu-huè-á-lâng tī si̍k-sāi ê siā-khu tsiū-kīn siū-tio̍h tsiàu-kòo, ū phuānn ē-tàng khai-káng.\n\nTsóng kóng tsi̍t kù, piàn lāu sī ta̍k ê lâng lóng ē kiânn--kuè ê li̍k-tîng. Tsí-iàu lán thê-tsá tsún-pī, iōng-sim îng-tsō iú-siān tióng-puè ê khuân-kíng, tshiau-ko-lîng siā-huē tō m̄-sī hū-tam, tian-tò ē tsiânn-tsò tsi̍t ê koh-khah sîng-si̍k, ū un-tōo ê siā-huē."
    },
    {
      id: "W5",
      type: "文章寫作（長文）",
      targetWords: "250～300 字",
      minutes: 25,
      title: "傳統市場抑是超級市場？在地文化的保存",
      stimulus: "這馬真濟少年人慣勢去超級市場抑是上網買菜，覺得較清氣、價數透明；傳統菜市仔雖然較鬧熱、充滿人情味，毋過面對環境老舊佮客源流失的危機。請寫一篇 250～300 字的文章，談談你對傳統菜市仔的感情與觀察，以及傳統市場按怎轉型才袂予時代淘汰。",
      task: "結構建議：對比超市與菜市仔特色 → 點出傳統市場的文化價值（人情味、在地食材、台語場域）→ 提出具體轉型方案 → 總結。",
      keywords: ["慣勢 (kuàn-sì)", "清氣 (tshing-khì)", "鮮 (tshinn)", "盤撋 (puânn-nuá)", "照起工 (tsiàu-khí-kang)", "人情味 (jîn-tsîng-bī)"],
      modelHanlo: "對真濟台灣人來講，傳統菜市仔毋但是買魚買菜的所在，閣是細漢綴阿母行踏、充滿聲嗽佮氣味的共同記憶。毋過，這馬生活節奏愈來愈緊，超級市場佮生鮮網購因為環境清氣、時間彈性，吸引著愈來愈濟少年人，傳統市場確實面臨真大的轉型壓力。\n\n雖然超市誠利便，毋過傳統菜市仔有伊無可取代的魅力。佇菜市仔內底，食材往往是透早現採現送，特別鮮；閣較難得的是頭家佮人客之間的盤撋——頭家毋但會介紹今仔日佗一項菜上當季，有時閣會多送一寡蔥仔、芫荽，教咱按怎煮才好食。這種自然的人情味佮台語交流的場域，是冰冷的條碼機永遠取代袂牢的。\n\n欲予傳統菜市仔繼續行落去，單靠懷舊並無較縒，定著愛綴著時代來轉型。頭先，市場的排水、通風佮衛生環境愛徹底改善，予人客行起來感覺清氣閣舒適；第二，攤商會當導入電子支付、標明價數，甚至結合社群網路提供預訂服務，吸引上班族來買；上尾，政府嘛會當結合在地故事，共菜市仔打造做觀光佮食農教育的空間。\n\n只要留住人情味的靈魂，閣加入現代化的管理，傳統菜市仔定著會當拍斷手骨顛倒勇，成為台灣城市上媠的風景。",
      modelTailo: "Tuì tsin tsē Tâi-uân-lâng lâi kóng, thuân-thóng tshài-tshī-á m̄-nā sī bé hî bé tshài ê sóo-tsāi, koh sī sè-hàn tuè a-bú kiânn-ta̍h, tshiong-buán siann-sàu kah khì-bī ê kiōng-tông kì-ik. M̄-koh, tsit-má sing-ua̍h tsiat-tsàu jú lâi jú kín, tshiau-kip tshī-tiûnn kah sing-sian bāng-kòo in-uī khuân-kíng tshing-khì, sî-kan tuânn-sìng, khip-ín tio̍h jú lâi jú tsē siàu-liân-lâng, thuân-thóng tshī-tiûnn khak-si̍t bīn-lîm tsin tuā ê tsuán-hîng ap-li̍k.\n\nSui-jiân tshiau-tshī tsiânn lī-piān, m̄-koh thuân-thóng tshài-tshī-á ū i bô-khó tshú-tāi ê bī-li̍k. Tī tshài-tshī-á lāi-té, si̍t-tsâi íng-íng sī thàu-tsá hiān-tshái hiān-sàng, ti̍k-pia̍t tshinn; koh-khah lân-tit ê sī thâu-ke kah lâng-kheh tsi-kan ê puânn-nuá — thâu-ke m̄-nā ē kài-siāu kin-á-ji̍t tó tsi̍t hāng tshài siōng tng-kuì, ū-sî koh ē to sàng tsi̍t-kuá tshang-á, iân-sui, kà lán án-tsuánn tsú tsiah hó-tsia̍h. Tsit tsióng tsū-jiân ê jîn-tsîng-bī kah Tâi-gí kau-liû ê tiûnn-i̍k, sī ping-líng ê tiâu-bé-ki íng-uán tshú-tāi bē tiâu--ê.\n\nBeh hōo thuân-thóng tshài-tshī-á kè-sio̍k kiânn--lo̍h-khì, tan khò huâi-kiū pīng bô-khah-tsua̍h, tiānn-tio̍h ài tuè tio̍h sî-tāi lâi tsuán-hîng. Thâu-sing, tshī-tiûnn ê pâi-tsuí, thong-hong kah uē-sing khuân-kíng ài thiat-té kái-siān, hōo lâng-kheh kiânn--khí-lâi kám-kak tshing-khì koh sù-sī; tē-jī, thuann-siong ē-tàng tō-ji̍p tiān-tsú tsi-hù, piau-bîng kè-siàu, sīm-tsì kiat-ha̍p siā-kûn bāng-lōo thê-kiong ī-tīng ho̍k-bū, khip-ín siōng-pan-tso̍k lâi bé; siōng-bué, tsìng-hú mā ē-tàng kiat-ha̍p tsāi-tē kòo-sū, kā tshài-tshī-á tánn-tsō tsò kuan-kong kah si̍t-lông kàu-io̍k ê khong-kan.\n\nTsí-iàu lâu-tsū jîn-tsîng-bī ê lîng-hûn, koh ka-ji̍p hiān-tāi-huà ê kuán-lí, thuân-thóng tshài-tshī-á tiānn-tio̍h ē-tàng phah-tn̄g tshiú-kut tian-tò ióng, tsiânn-uî Tâi-uân siânn-tshī siōng suí ê hong-kíng."
    },
    {
      id: "W6",
      type: "文章寫作（長文）",
      targetWords: "250～300 字",
      minutes: 25,
      title: "終身學習的重要性：面對快速變遷的時代",
      stimulus: "這馬的科技佮社會變化誠緊，過去學校學的智識，過無幾冬可能就無夠用矣。請以「活到老、學到老」為中心思想，寫一篇 250～300 字的文章，分享你對終身學習的看法，並舉出家己抑是身邊人的經驗做例。",
      task: "結構建議：點出時代變化快 → 終身學習的好處（保持競爭力、頭腦靈活、開闊視野）→ 舉實例（例如學習台語、數位技能）→ 總結鼓勵。",
      keywords: ["智識 (tì-sik)", "骨力 (kut-la̍t)", "三日無餾 (sann ji̍t bô liū)", "戲棚跤徛久 (hì-pênn-kha khiā kú)", "充實 (tshiong-si̍t)"],
      modelHanlo: "俗語講：「三日無餾，peh上樹。」這句話放佇這馬變化遮爾緊的現代社會，特別有道理。過去咱總以為讀完大學、揣著頭路，學習的人生就結束矣；毋過這馬人工智慧佮新智識逐工攏咧更新，若無保持學習的習慣，真緊就會綴袂著時代的跤步。\n\n照我的看法，終身學習毋但是為了維持工作的競爭力，閣較重要的是予咱的生活保持熱情佮新鮮感。親像我自己，雖然平常時工作真無閒，猶原堅持逐工撥出一點鐘來練習臺灣台語。起初看台文漢字佮寫文章確實感覺真僫，定定寫甲真頭殼疼，毋過靠著逐工累積，這馬毋但愈寫愈順手，閣因為按呢重新認識著真濟台灣歷史佮先民的智慧。\n\n學習從來無嫌晏，關鍵是咱敢有彼份骨力佮好奇心。現此時網路資源遮爾豐富，社區大學嘛開辦真濟課程，只要有心，逐个人攏會當揣著適合家己的學習管道。正所謂「戲棚跤徛久就是你的」，只要咱願意沓沓仔累積、莫放棄，活到老、學到老，人生定著會愈活愈精彩、愈有滋味。",
      modelTailo: "Sio̍k-gí kóng: \"Sann ji̍t bô liū, peh tsiūnn tshiū.\" Tsit kù uē pàng tī tsit-má piàn-huà tsiah-nī kín ê hiān-tāi siā-huē, ti̍k-pia̍t ū tō-lí. Kuè-khì lán tsóng í-uî tha̍k-uân tāi-ha̍k, tshuē-tio̍h thâu-lōo, ha̍k-si̍p ê jîn-sing tō kiat-sok--ah; m̄-koh tsit-má jîn-kang tì-huī kah sin tì-sik ta̍k kang lóng teh king-sin, nā bô pó-tshî ha̍k-si̍p ê si̍p-kuàn, tsin kín tō ē tuè bē tio̍h sî-tāi ê kha-pōo.\n\nTsiàu guá ê khuànn-huat, tsiong-sin ha̍k-si̍p m̄-nā sī uī-tio̍h uî-tshî kang-tsok ê kīng-tsing-li̍k, koh-khah tiōng-iàu ê sī hōo lán ê sing-ua̍h pó-tshî jia̍t-tsîng kah sin-sian-kám. Tshin-tshiūnn guá ka-tī, sui-jiân pîng-siông-sî kang-tsok tsin bô-îng, iu-guân kian-tshî ta̍k kang puah-tshut tsi̍t tiám-tsing lâi liān-si̍p Tâi-uân Tâi-gí. Khí-tshoo khuànn Tâi-bûn Hàn-jī kah siá bûn-tsiunn khak-si̍t kám-kak tsin oh, tiānn-tiānn siá kah tsin thâu-khak-thiànn, m̄-koh khò tio̍h ta̍k kang luí-tsik, tsit-má m̄-nā jú siá jú sūn-tshiú, koh in-uī án-ne tiông-sin jīn-sik tio̍h tsin tsē Tâi-uân li̍k-sú kah sian-bîn ê tì-huī.\n\nHa̍k-si̍p tsiông-lâi bô hiâm uànn, kuan-kiān sī lán kám ū hit hūn kut-la̍t kah hònn-kî-sim. Hiān-tshú-sî bāng-lōo tsu-guân tsiah-nī hong-hù, siā-khu tāi-ha̍k mā khai-pān tsin tsē khò-tîng, tsí-iàu ū-sim, ta̍k ê lâng lóng ē-tàng tshuē-tio̍h sik-ha̍p ka-tī ê ha̍k-si̍p kuán-tō. Tsiànn sóo-uī \"Hì-pênn-kha khiā kú tō sī lí--ê\", tsí-iàu lán guān-ì ta̍uh-ta̍uh-á luí-tsik, mài hòng-khì, ua̍h kàu lāu, o̍h kàu lāu, jîn-sing tiānn-tio̍h ē jú ua̍h jú tsing-tshái, jú ū tsu-bī."
    }
  ],

  // 🎧 C 卷聽力進階高頻詞（取材自使用者手邊 C 卷聽力範例 file_38.pdf）
  listeningVocab: [
    { w: "損蕩", tl: "sńg-tōng", zh: "干擾、戲弄破壞（如：外力對語言傷過損蕩）" },
    { w: "黃酸", tl: "n̂g-sng", zh: "萎黃衰敗、漸漸衰微消失" },
    { w: "溜尾", tl: "liu-bué", zh: "（植物/事物）逐漸衰退枯萎" },
    { w: "頕頭", tl: "tàm-thâu", zh: "點頭（身體語言）" },
    { w: "共人睨", tl: "kā lâng gîn", zh: "斜眼瞪人、看人不順眼（身體語言）" },
    { w: "講話落風", tl: "kóng-uē làu-hong", zh: "講話漏風（發音特徵）" },
    { w: "假影咳嗽", tl: "ké-iánn ka-sàu", zh: "假裝咳嗽（語音變動信號）" },
    { w: "衰尾", tl: "sue-bué", zh: "運氣變差、走向沒落" }
  ],

  // 🎙️ C 卷口語表達實戰題庫（比照正式考試：構思 1 分鐘、錄音 2 分鐘）
  speakingPrompts: [
    {
      id: "S1",
      title: "少年父母佇厝內真少講台語，你按怎看？",
      cues: [
        "① 立場：講母語佮華語/英語無衝突（bô tshiong-tu̍t），顛倒較有優勢。",
        "② 理由：台語是文化根源，親像自然生態，流失就僫救（食果子，拜樹頭）。",
        "③ 做法：家庭自然講、學校辦趣味活動、政府鼓勵台語影視。"
      ],
      starter: "Tsiam-tuì tsit ê hiān-siōng, guá jīn-uî gí-giân ha̍k-si̍p pīng bô tshiong-tu̍t..."
    },
    {
      id: "S2",
      title: "AI 佮手機仔愈來愈方便，對人際關係有啥物影響？",
      cues: [
        "① 現象：一家伙仔食飯攏低頭滑手機仔，甚至共 AI 講心事。",
        "② 隱憂：傷過倚靠虛擬世界，久來會袂曉佮真人盤撋（puânn-nuá）。",
        "③ 建議：使用科技愛「有站節」，定定約親情朋友面對面相借問。"
      ],
      starter: "Kho-ki pún-té sī beh hōo sing-ua̍h khah piān-lī, m̄-koh tsit-má..."
    },
    {
      id: "S3",
      title: "台灣進入超高齡社會，咱個人佮社會應該按怎準備？",
      cues: [
        "① 挑戰：老歲仔人愈來愈濟，照顧人力不足、醫療所費懸。",
        "② 個人：趁少年養成運動習慣、存好退休金，老來較勇健快活。",
        "③ 社會：鼓勵銀髮族做志工發揮才調、加強社區關懷據點。"
      ],
      starter: "Tâi-uân í-king tsìn-ji̍p tshiau-ko-lîng siā-huē, tuì ta̍k ê ka-tîng lâi kóng..."
    },
    {
      id: "S4",
      title: "網購真利便，毋過包裝糞埽誠濟，你認為愛按怎改善？",
      cues: [
        "① 觀點：過度包裝誠討債（thó-tsè），責任愛政府、廠商、消費者做伙擔。",
        "② 政府／廠商：限制包裝、推廣循環箱、提供合併寄送。",
        "③ 個人：買進前先斟酌敢有需要，紙箱照起工分類回收。"
      ],
      starter: "Bāng-kòo sui-jiân lī-piān, m̄-koh kuè-tōo pau-tsong tsō-sîng tsin tuā ê khuân-kíng hū-tam..."
    },
    {
      id: "S5",
      title: "傳統菜市仔佮超級市場，你較佮意去佗一个？為啥物？",
      cues: [
        "① 對比：超市清氣、標價透明；菜市仔鮮（tshinn）閣有人情味。",
        "② 價值：菜市仔是頭家佮人客盤撋、自然講台語的場域。",
        "③ 轉型：改善衛生排水、加入電子支付，留住傳統靈魂。"
      ],
      starter: "Sui-jiân tshiau-tshī tsin tshing-khì koh lī-piān, m̄-koh guá iu-guân tsin kah-ì thuân-thóng tshài-tshī-á..."
    },
    {
      id: "S6",
      title: "現代變化遮爾緊，請分享你對「活到老、學到老」的看法。",
      cues: [
        "① 背景：科技佮新智識逐工更新（三日無餾，peh上樹）。",
        "② 實例：分享家己逐工撥一點鐘練台語的經驗佮收穫。",
        "③ 結語：學習無嫌晏，只要肯骨力累積（戲棚跤徛久就是你的）。"
      ],
      starter: "Sio̍k-gí kóng 'Sann ji̍t bô liū, peh tsiūnn tshiū', tsit-má sî-tāi piàn-huà tsiah-nī kín..."
    }
  ]
};
