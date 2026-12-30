// C2 專業級挑戰專屬模組：文白異讀（24組+15題）、近義詞細微辨析（10組+15題）、C卷長篇閱讀理解（3篇12題）、C2進階改寫題庫（W7/W8）

window.C2_MODULE = {
  // ==================== 1. 文白異讀（24 組高頻必考） ====================
  bunPehPairs: [
    { char: "人", peh: "lâng", pehEx: "台灣人、好人、讀冊人", bun: "jîn", bunEx: "人類、個人、人際、人民", demoTl: "Tâi-uân-lâng, jîn-luī" },
    { char: "生", peh: "senn / sinn", pehEx: "生囡仔、生成、生份", bun: "sing", bunEx: "生命、生活、生態、學生", demoTl: "senn-sîng, sing-thài" },
    { char: "成", peh: "tsiânn", pehEx: "成做、成人、三成", bun: "sîng", bunEx: "成功、成就、造成、成長", demoTl: "tsiânn-tsò, sîng-kong" },
    { char: "明", peh: "miâ / bîn", pehEx: "明仔載 (bîn-á-tsài)", bun: "bîng", bunEx: "明白、明顯、文明、說明", demoTl: "bîn-á-tsài, bîng-hián" },
    { char: "學", peh: "o̍h", pehEx: "學台語、學講話、活到老學到老", bun: "ha̍k", bunEx: "學校、學習、大學、學問", demoTl: "o̍h Tâi-gí, ha̍k-si̍p" },
    { char: "行", peh: "kiânn", pehEx: "行路、行踏、行船", bun: "hîng", bunEx: "行為、行政、進行、實行", demoTl: "kiânn-lōo, hîng-uî" },
    { char: "正", peh: "tsiànn", pehEx: "正爿、正月、正港", bun: "tsìng", bunEx: "正式、正確、正義、改正", demoTl: "tsiànn-pîng, tsìng-khak" },
    { char: "定", peh: "tiānn", pehEx: "定定、定著、徛定定", bun: "tīng", bunEx: "決定、安定、規定、一定", demoTl: "tiānn-tio̍h, kuat-tīng" },
    { char: "名", peh: "miâ", pehEx: "名姓、出名、有名", bun: "bîng", bunEx: "名譽、名次、匿名、簽名", demoTl: "tshut-miâ, bîng-ū" },
    { char: "平", peh: "pênn / pînn", pehEx: "平地、平平、大平", bun: "pîng", bunEx: "公平、和平、平衡、平常", demoTl: "pênn-pênn, pîng-hîng" },
    { char: "大", peh: "tuā", pehEx: "大漢、序大、大細、大鼎", bun: "tāi", bunEx: "大學、大眾、擴大、現代", demoTl: "tuā-hàn, tāi-ha̍k" },
    { char: "老", peh: "lāu", pehEx: "老歲仔、老實、老爸", bun: "ló", bunEx: "老化、敬老、養老、長老", demoTl: "lāu-huè-á, ló-huà" },
    { char: "舊", peh: "kū", pehEx: "舊厝、舊症頭、新舊", bun: "kiū", bunEx: "懷舊、依舊、老舊", demoTl: "kū-tshù, huâi-kiū" },
    { char: "遠", peh: "hn̄g", pehEx: "真遠、遠遠、遠路", bun: "uán", bunEx: "永遠、長遠、遙遠", demoTl: "tsin hn̄g, íng-uán" },
    { char: "重", peh: "tāng", pehEx: "真重、重擔、輕重", bun: "tiōng", bunEx: "重要、重視、嚴重、尊重", demoTl: "tsin tāng, tiōng-iàu" },
    { char: "長", peh: "tn̂g", pehEx: "長短、長長、長褲", bun: "tiông / tióng", bunEx: "長遠、成長、長輩、校長", demoTl: "tn̂g-té, sîng-tióng" },
    { char: "分", peh: "pun", pehEx: "分物件、平分、分家", bun: "hun", bunEx: "分析、分別、分類、充分", demoTl: "pun mi̍h-kiānn, hun-sik" },
    { char: "問", peh: "mn̄g", pehEx: "問問題、相借問、問路", bun: "būn", bunEx: "問題、訪問、學問、顧問", demoTl: "sio-tsioh-mn̄g, būn-tê" },
    { char: "聽", peh: "thiann", pehEx: "聽話、聽見、聽歌", bun: "thing / thìng", bunEx: "聽眾、視聽、旁聽", demoTl: "thiann-uē, thìng-tsiòng" },
    { char: "讀", peh: "tha̍k", pehEx: "讀冊、讀書、讀大學", bun: "to̍k", bunEx: "閱讀、朗讀、讀者", demoTl: "tha̍k-tsheh, ua̍t-to̍k" },
    { char: "話", peh: "uē", pehEx: "講話、台灣話、閒仔話", bun: "huā", bunEx: "對話、電話、話題、白話", demoTl: "Tâi-uân-uē, tuì-huā" },
    { char: "情", peh: "tsiânn", pehEx: "親情 (tshin-tsiânn)、姑情", bun: "tsîng", bunEx: "感情、人情味、情形、熱情", demoTl: "tshin-tsiânn, jîn-tsîng-bī" },
    { char: "年", peh: "nî", pehEx: "過年、今年、好年冬", bun: "liân", bunEx: "年齡、少年 (siàu-liân)、年代", demoTl: "kuè-nî, siàu-liân" },
    { char: "食", peh: "tsia̍h", pehEx: "食飯、食頭路、食果子", bun: "si̍t", bunEx: "飲食、食材、食農教育", demoTl: "tsia̍h-pn̄g, si̍t-tsâi" }
  ],

  bunPehQuizzes: [
    { q: "「親情五十」（親戚們）佮「人情味」的「情」，正確讀音分別是？", options: ["tsiânn（白讀）／ tsîng（文讀）", "tsîng（文讀）／ tsiânn（白讀）", "兩者攏讀 tsîng", "兩者攏讀 tsiânn"], ans: 0, exp: "親戚寫「親情」讀白讀 tshin-tsiânn；「人情味、感情、情形」讀文讀 tsîng！" },
    { q: "「學台語」佮「終身學習」的「學」，正確讀音分別是？", options: ["o̍h（白讀）／ ha̍k（文讀）", "ha̍k（文讀）／ o̍h（白讀）", "兩者攏讀 ha̍k", "兩者攏讀 o̍h"], ans: 0, exp: "口語動詞「學台語」讀白讀 o̍h；書面複詞「學習、學校、學問」讀文讀 ha̍k。" },
    { q: "「食頭路」佮「在地食材」的「食」，正確讀音分別是？", options: ["tsia̍h（白讀）／ si̍t（文讀）", "si̍t（文讀）／ tsia̍h（白讀）", "兩者攏讀 tsia̍h", "兩者攏讀 si̍t"], ans: 0, exp: "日常動詞「食飯、食頭路」讀 tsia̍h；書面名詞「食材、飲食、食農」讀文讀 si̍t。" },
    { q: "「這件代誌真重要」的「重」與「行李真重」的「重」，讀音分別是？", options: ["tiōng（文讀）／ tāng（白讀）", "tāng（白讀）／ tiōng（文讀）", "兩者攏讀 tāng", "兩者攏讀 tiōng"], ans: 0, exp: "「重要、重視、嚴重」讀文讀 tiōng；表重量「真重、重擔」讀白讀 tāng。" },
    { q: "「行踏」（走動）佮「行為」的「行」，讀音分別是？", options: ["kiânn（白讀）／ hîng（文讀）", "hîng（文讀）／ kiânn（白讀）", "兩者攏讀 kiânn", "兩者攏讀 hîng"], ans: 0, exp: "「行路、行踏」讀白讀 kiânn；「行為、進行、行政」讀文讀 hîng。" },
    { q: "「讀冊」佮「閱讀測驗」的「讀」，讀音分別是？", options: ["tha̍k（白讀）／ to̍k（文讀）", "to̍k（文讀）／ tha̍k（白讀）", "兩者攏讀 tha̍k", "兩者攏讀 to̍k"], ans: 0, exp: "口語「讀冊」讀 tha̍k；書面語「閱讀 ua̍t-to̍k、朗讀 lóng-to̍k」讀文讀 to̍k！" },
    { q: "「台灣話」佮「情境對話」的「話」，讀音分別是？", options: ["uē（白讀）／ huā（文讀）", "huā（文讀）／ uē（白讀）", "兩者攏讀 uē", "兩者攏讀 huā"], ans: 0, exp: "「講話、台灣話」讀白讀 uē；「對話 tuì-huā、電話、話題」讀文讀 huā。" },
    { q: "「問路」佮「解決問題」的「問」，讀音分別是？", options: ["mn̄g（白讀）／ būn（文讀）", "būn（文讀）／ mn̄g（白讀）", "兩者攏讀 mn̄g", "兩者攏讀 būn"], ans: 0, exp: "動詞「問路、相借問」讀 mn̄g；名詞「問題 būn-tê、學問、訪問」讀文讀 būn。" },
    { q: "「老歲仔」佮「社會老化」的「老」，讀音分別是？", options: ["lāu（白讀）／ ló（文讀）", "ló（文讀）／ lāu（白讀）", "兩者攏讀 lāu", "兩者攏讀 ló"], ans: 0, exp: "「老歲仔 lāu-huè-á、老實」讀白讀 lāu；「老化 ló-huà、養老、敬老」讀文讀 ló。" },
    { q: "「這條路真遠」佮「永遠」的「遠」，讀音分別是？", options: ["hn̄g（白讀）／ uán（文讀）", "uán（文讀）／ hn̄g（白讀）", "兩者攏讀 hn̄g", "兩者攏讀 uán"], ans: 0, exp: "口語形容詞「真遠」讀 hn̄g；書面語「永遠 íng-uán、長遠 tn̂g-uán」讀文讀 uán。" },
    { q: "「正爿」（右邊）佮「正確」的「正」，讀音分別是？", options: ["tsiànn（白讀）／ tsìng（文讀）", "tsìng（文讀）／ tsiànn（白讀）", "兩者攏讀 tsìng", "兩者攏讀 tsiànn"], ans: 0, exp: "「正爿、正月、正港」讀白讀 tsiànn；「正確 tsìng-khak、正式、正義」讀文讀 tsìng。" },
    { q: "「成做」（成為）佮「造成影響」的「成」，讀音分別是？", options: ["tsiânn（白讀）／ sîng（文讀）", "sîng（文讀）／ tsiânn（白讀）", "兩者攏讀 sîng", "兩者攏讀 tsiânn"], ans: 0, exp: "「成做 tsiânn-tsò、三成」讀白讀 tsiânn；「造成 tsō-sîng、成功、成就」讀文讀 sîng。" },
    { q: "「自然生態」佮「天生生成」的「生」，讀音分別是？", options: ["sing（文讀）／ senn（白讀）", "senn（白讀）／ sing（文讀）", "兩者攏讀 sing", "兩者攏讀 senn"], ans: 0, exp: "「生態 sing-thài、生活、生命」讀文讀 sing；「生成 senn-sîng、生囡仔」讀白讀 senn。" },
    { q: "「分物件」佮「分析問題」的「分」，讀音分別是？", options: ["pun（白讀）／ hun（文讀）", "hun（文讀）／ pun（白讀）", "兩者攏讀 hun", "兩者攏讀 pun"], ans: 0, exp: "動詞分配「分物件」讀白讀 pun；書面「分析 hun-sik、分類、分別」讀文讀 hun。" },
    { q: "「過年」佮「少年家」（年輕人）的「年」，讀音分別是？", options: ["nî（白讀）／ liân（文讀）", "liân（文讀）／ nî（白讀）", "兩者攏讀 nî", "兩者攏讀 liân"], ans: 0, exp: "「過年 kuè-nî、好年冬」讀 nî；教育部700字 #448「少年」讀文讀 siàu-liân！" }
  ],

  // ==================== 2. 近義詞細微辨析（10 組 C2 必考） ====================
  nuanceGroups: [
    {
      title: "① 華語「帶」→ 4 種精準區分",
      items: [
        { w: "𤆬", tl: "tshuā", use: "帶領（人）、照顧小孩：𤆬頭、𤆬囡仔、我𤆬你去。" },
        { w: "紮", tl: "tsah", use: "隨身攜帶（物品）：紮錢、紮便當、無紮雨傘。" },
        { w: "帶", tl: "tuà", use: "附帶、呈現：面帶笑容（bīn tuà tshiò-iông）、褲帶。" },
        { w: "帶", tl: "tài", use: "帶有（抽象／疾病）：帶病（tài-pēnn）、連帶責任。" }
      ]
    },
    {
      title: "② 華語「拿／舉／端／扛」→ 5 種手部精準動詞",
      items: [
        { w: "提", tl: "the̍h", use: "一般用手拿取：提物件、提錢、提筆。" },
        { w: "攑", tl: "gia̍h", use: "拿著長條物、舉起、豎起：攑箸、攑頭、攑手、攑旗仔。" },
        { w: "夯", tl: "giâ", use: "用肩膀扛起（重物）：夯貨、橫柴夯入灶。" },
        { w: "捀", tl: "phâng", use: "雙手平端承接：捀茶、捀菜、捀碗。" },
        { w: "捧", tl: "phóng", use: "雙手合攏掬起：捧水、捧米。" }
      ]
    },
    {
      title: "③ 華語「放」→ 3 種語境辨析",
      items: [
        { w: "囥", tl: "khǹg", use: "放置、存放、保留：共手機仔囥邊仔、囥步（留一手）。" },
        { w: "下", tl: "hē", use: "放入（調味料／資本／承諾）：下鹽、下本錢、下願。" },
        { w: "放", tl: "pàng", use: "釋放、放下、放開：放假、放捔（放棄）、放心。" }
      ]
    },
    {
      title: "④ 華語「整理／準備／調整」→ 4 種精準區分",
      items: [
        { w: "攢", tl: "tshuân", use: "事前準備妥當：攢碗箸、物件攢好勢、攢便便。" },
        { w: "款", tl: "khuán", use: "收拾、打包整理：款行李、款物件。" },
        { w: "撨", tl: "tshiâu", use: "挪移、調整、協商談判：撨時間、撨價數、撨椅仔。" },
        { w: "摒", tl: "piànn", use: "打掃清理、傾倒：摒房間、摒糞埽。" }
      ]
    },
    {
      title: "⑤ 華語「不要／不能／不用」→ 4 種否定語氣",
      items: [
        { w: "毋通", tl: "m̄-thang", use: "書面／勸戒「切勿、不可以」：做人毋通傷囂俳、毋通放棄。" },
        { w: "莫", tl: "mài", use: "直接制止「別、不要」：莫去、莫講、莫予囡仔感覺有壓力。" },
        { w: "袂當", tl: "bē-tàng", use: "客觀／制度上「不能、不行」：袂當干焦看眼前利益。" },
        { w: "毋免", tl: "m̄-bián", use: "「不必、不需要」：毋免驚、毋免排斥科技。" }
      ]
    },
    {
      title: "⑥ 華語「我們」→ 必須嚴格區分咱 vs. 阮",
      items: [
        { w: "咱", tl: "lán", use: "包含聽者／讀者（我們大家）：咱台灣、咱這一代（C卷評論最常用！）。" },
        { w: "阮", tl: "guán", use: "排除聽者（我們這邊／我方）：阮兜（我家）、阮阿母、阮公司。" }
      ]
    },
    {
      title: "⑦ 華語「在／住」→ 佇 vs. 蹛 vs. 踮",
      items: [
        { w: "佇", tl: "tī", use: "介詞表地點「在」：佇遮、佇台灣、佇厝內。" },
        { w: "蹛", tl: "tuà", use: "動詞表「居住、住宿」：蹛飯店、蹛台北、蹛佇庄跤。" },
        { w: "踮", tl: "tiàm", use: "方言動詞「待在、居住」：我踮遮等你、恁兜踮佗位？" }
      ]
    },
    {
      title: "⑧ 華語「丟／扔／摔」→ 4 種力道層次",
      items: [
        { w: "擲", tl: "tàn", use: "一般丟棄、拋擲：擲掉（丟掉）、擲石頭。" },
        { w: "㧒", tl: "hiat", use: "用力揮手甩丟：㧒捔（丟掉）、烏白㧒。" },
        { w: "掔", tl: "khian", use: "拿物投擲打擊：掔石頭、烏白掔。" },
        { w: "抨", tl: "phiann", use: "重重摔擲：物件四界抨、抨椅仔。" }
      ]
    },
    {
      title: "⑨ 華語「看／留意／瞪」→ 4 種視覺動詞",
      items: [
        { w: "看", tl: "khuànn", use: "一般觀看、認為：看冊、看覓、照我的看法。" },
        { w: "斟酌", tl: "tsim-tsiok", use: "仔細審視、謹慎留意：斟酌看、斟酌反思。" },
        { w: "眯", tl: "bî", use: "偷偷瞄一眼、小睡片刻：予我眯著、小眯一下。" },
        { w: "睨", tl: "gîn", use: "斜眼瞪視、不滿看人：共人睨（C卷聽力考過！）。" }
      ]
    },
    {
      title: "⑩ 華語「很／太／這麼」→ 5 種程度精準選詞",
      items: [
        { w: "真", tl: "tsin", use: "通用程度副詞「很」：真好、真濟。" },
        { w: "誠", tl: "tsiânn", use: "書面感較強「相當、很」：誠重要、誠利便、誠貴。" },
        { w: "遮爾", tl: "tsiah-nī", use: "感嘆「這麼、多麼」：變化遮爾緊、遮爾媠。" },
        { w: "傷", tl: "siunn", use: "過度「太、過於」（常帶批評）：傷過倚靠、傷貴。" },
        { w: "有夠", tl: "ū-kàu", use: "強烈感嘆「夠…、真…」：有夠討債、有夠費氣。" }
      ]
    }
  ],

  nuanceQuizzes: [
    { q: "「出門愛記持＿＿雨傘，免得等一下落西北雨。」空格上精準的詞是？", options: ["紮 (tsah)", "𤆬 (tshuā)", "捀 (phâng)", "夯 (giâ)"], ans: 0, exp: "隨身攜帶物品（錢、便當、雨傘）用「紮 tsah」；帶人或小孩才用「𤆬 tshuā」！" },
    { q: "「伊退休了後，定定替查某囝＿＿囡仔。」空格應填？", options: ["𤆬 (tshuā)", "紮 (tsah)", "帶 (tài)", "提 (the̍h)"], ans: 0, exp: "帶領、照顧小孩固定用「𤆬 tshuā」（𤆬囡仔、𤆬頭）。" },
    { q: "「人客來矣，緊去＿＿茶來請人客！」空格應填？", options: ["捀 (phâng)", "夯 (giâ)", "攑 (gia̍h)", "搝 (khiú)"], ans: 0, exp: "雙手平端茶水菜餚給客人用「捀 phâng」（捀茶、捀菜）。" },
    { q: "「一家伙仔食飯的時陣，應該共手機仔＿＿邊仔，專心開講。」空格上道地的是？", options: ["囥 (khǹg)", "下 (hē)", "紮 (tsah)", "撨 (tshiâu)"], ans: 0, exp: "放置物品在某處用「囥 khǹg」；「下 hē」多用於下鹽、下本錢。" },
    { q: "「煮湯的時陣莫＿＿傷濟鹽，才袂傷鹹。」空格應填？", options: ["下 (hē)", "囥 (khǹg)", "放 (pàng)", "攢 (tshuân)"], ans: 0, exp: "放入調味料或資本用「下 hē」（下鹽、下本錢）。" },
    { q: "「這項方案兩方意見無仝，愛坐落來好好仔＿＿。」（協商調整）空格應填？", options: ["撨 (tshiâu)", "款 (khuán)", "摒 (piànn)", "攢 (tshuân)"], ans: 0, exp: "調整、協商談攏用「撨 tshiâu」（撨價數、撨時間）；收拾行李用「款」，打掃用「摒」。" },
    { q: "「欲食飯矣，緊去＿＿碗箸！」（把碗筷準備好）空格應填？", options: ["攢 (tshuân)", "摒 (piànn)", "撨 (tshiâu)", "紮 (tsah)"], ans: 0, exp: "事前準備妥當用「攢 tshuân」（攢碗箸、攢好勢）。" },
    { q: "「寫評論呼籲全台灣讀者一起重視母語」，第一句應該用佗一个代名詞？", options: ["咱 (lán)", "阮 (guán)", "𪜶 (in)", "恁 (lín)"], ans: 0, exp: "「咱 lán」包含讀者（我們大家），評論社會公共議題必用「咱」；「阮」不包含聽者！" },
    { q: "「這件代誌關係著後一代，咱＿＿干焦看眼前的利益。」（制度／原則上不可以）", options: ["袂當 (bē-tàng)", "毋免 (m̄-bián)", "無彩 (bô-tshái)", "無較縒 (bô-khah-tsua̍h)"], ans: 0, exp: "「袂當 bē-tàng」表不可以、不能；「毋免」是不必、不需要。" },
    { q: "「明仔載欲出國，暗時愛先共＿＿好勢。」（把行李打包整理好）", options: ["行李款 (khuán)", "行李摒 (piànn)", "行李撨 (tshiâu)", "行李紮 (tsah)"], ans: 0, exp: "整理收拾行李固定說「款行李」（khuán hîng-lí）。" },
    { q: "「伊今仔日心情䆀，隨便講兩句就共人＿＿。」（斜眼瞪人）", options: ["睨 (gîn)", "眯 (bî)", "斟酌 (tsim-tsiok)", "臆 (ioh)"], ans: 0, exp: "「睨 gîn」是斜眼瞪人（C 卷聽力範例考題出現過！）；「眯 bî」是瞄一眼或小睡。" },
    { q: "「老師問問題的時陣，同學攏真積極＿＿手發言。」", options: ["攑 (gia̍h)", "夯 (giâ)", "捀 (phâng)", "捧 (phóng)"], ans: 0, exp: "舉手、舉頭、拿筷子用「攑 gia̍h」（攑手、攑頭、攑箸）；「夯 giâ」是扛重物。" },
    { q: "「欲寫一篇深度評論，愛先＿＿思考這背後的結構問題。」（仔細審慎）", options: ["斟酌 (tsim-tsiok)", "凊彩 (tshìn-tshái)", "雄雄 (hiông-hiông)", "淡薄 (tām-po̍h)"], ans: 0, exp: "「斟酌 tsim-tsiok」表仔細、審慎留意，C 卷高分書面副詞！" },
    { q: "「過年前一家伙仔愛做伙＿＿房間、清糞埽。」（打掃清理）", options: ["摒 (piànn)", "款 (khuán)", "攢 (tshuân)", "撨 (tshiâu)"], ans: 0, exp: "打掃整理環境、傾倒垃圾用「摒 piànn」（摒房間、摒糞埽）。" },
    { q: "「科技雖然利便，毋過＿＿倚靠 AI 顛倒會失去獨立思考。」（過度、太）", options: ["傷過 (siunn-kuè)", "誠 (tsiânn)", "遮爾 (tsiah-nī)", "小可 (sió-khuá)"], ans: 0, exp: "「傷／傷過 siunn-kuè」帶有「過度、太超過」的批評語氣，最適合 C2 思辨語境！" }
  ],

  // ==================== 3. C 卷長篇閱讀理解模擬（3 篇 12 題） ====================
  readingPassages: [
    {
      id: "R1",
      title: "〈語言的生態系統佮台灣的多元聲嗽〉",
      tag: "語言文化・C1/C2",
      demoTl: "Tī tsū-jiân-kài lāi-té, tsi̍t ê sing-thài hē-thóng nā beh ún-tīng, tō su-iàu to-iūnn ê sing-bu̍t hōo-siōng i-tsûn.",
      text: "佇自然界內底，一个生態系統若欲穩定，就需要多樣的生物互相依存；語言的世界其實嘛是仝款。言語學家定定共語言比喻做生物物種：當強勢語言因為經濟、媒體抑是政策的力量不斷擴張，弱勢母語若無受著適當的保護，就會親像失去棲地的鳥仔仝款，沓沓仔「黃酸」、甚至消失去。\n\n有人認為，全球化時代逐家講仝一種語言溝通較利便，何必花遐爾濟資源來救台語、客語抑是原住民族語？毋過，這款看法干焦看見語言的「工具價值」，煞無看見伊背後的「文化載體」。每一種語言攏藏著先民對這塊土地的觀察——親像台語形容無仝款式的「拿」，就分做提、攑、夯、捀、捧；形容落雨也有霎霎仔雨、西北雨、做風颱。若是失去了母語，咱失去的毋但是幾句話，閣是一套理解台灣土地的獨特視角。\n\n所以，推動國家語言復振並毋是「排斥外語」，顛倒是在全球化的浪潮當中，予台灣人同時保有「行向世界的翅膀」佮「紮佇土地的根」。",
      vocabNotes: "黃酸 (n̂g-sng)：枯黃衰敗｜棲地 (tshe-tē)：棲息地｜霎霎仔雨 (sap-sap-á-hōo)：毛毛細雨｜復振 (ho̍k-tsín)：復興振興",
      questions: [
        {
          q: "1. 根據本文，作者為啥物共語言比喻做「自然界的生態系統」？",
          options: ["強調多元語言互相共存的重要性，弱勢語言缺乏環境就會流失", "說明語言像動物仝款需要科學實驗室來飼養", "主張政府完全毋通插手任何語言政策", "認為強勢語言一定會自動消失"],
          ans: 0,
          exp: "第一段指出生態穩定靠物種多樣性，語言若失去使用環境（棲地）就會逐漸黃酸消失。"
        },
        {
          q: "2. 作者舉出台語「提、攑、夯、捀、捧」遮的詞，主要欲證明啥物觀點？",
          options: ["語言承載著細膩的生活文化佮土地視角，毋但只是溝通工具", "台語的動詞傷複雜，真僫學習", "華語完全無法度表達手部動作", "台語干焦適合用來形容做工仔人的生活"],
          ans: 0,
          exp: "第二段反駁「單一語言工具論」，以精細的動作與天氣詞彙說明語言是獨特的文化載體。"
        },
        {
          q: "3. 根據第三段，「行向世界的翅膀」佮「紮佇土地的根」這句暗喻，表達作者啥物立場？",
          options: ["學習國際外語佮傳承本土母語並無衝突，應該雙管齊下", "應該先放棄英語，全心學台語才著", "母語干焦適合留佇國內，無法度走向國際", "全球化一定會徹底消滅所有在地文化"],
          ans: 0,
          exp: "作者明確指出推動母語復振並非排斥外語，而是同時保有國際視野（翅膀）與文化根源（根）。"
        },
        {
          q: "4. 文中第一段的「黃酸（n̂g-sng）」佇這个語境內底，上接近啥物意思？",
          options: ["語言活力漸漸衰微、走向萎縮消失", "語言聽起來酸溜溜真難聽", "書本放傷久變黃去", "天氣變熱予人無精神"],
          ans: 0,
          exp: "「黃酸」原指植物枯黃，文中引申指弱勢語言逐漸衰敗流失（亦呼應教育部 C 卷聽力範例用法！）。"
        }
      ]
    },
    {
      id: "R2",
      title: "〈演算法時代的「聽話」佮獨立思考〉",
      tag: "科技思辨・C2",
      demoTl: "Tsit-má lán ta̍k kang phah-khui tshiú-ki-á, siā-kûn pîng-tâi tō ē tsiàu lán pîng-siông-sî kah-ì khuànn ê lāi-iông, sòng-lâi tsi̍t phian koh tsi̍t phian ê tsu-sìn.",
      text: "這馬咱逐工拍開手機仔，社群平台就會照咱平常時佮意看的內容，送來一篇閣一篇的資訊。表面上看來，這套演算法真「貼心」，幫咱篩選掉無興趣的雜訊；毋過，若斟酌思考，這種設計顛倒可能予人沓沓仔陷入「同溫層」的陷阱——咱看著的永遠是佮家己立場相仝的聲音，久來就會誤以為全天下的人攏佮家己想仝款。\n\n閣較值得警戒的是，為了搝住使用者的目光，演算法往往會優先推播情緒強烈、聳動甚至真假難辨的短影音。人若慣勢接受這種「免經過頭殼」的即時刺激，就會漸漸失去耐心去閱讀長篇分析，嘛愈來愈僫接受無仝立場的理性對話。一旦社會逐家攏干焦肯聽家己愛聽的話，公共討論就會變做互相唱聲、冤家相罵的所在。\n\n面對這个時代的挑戰，要求科技公司主動放棄流量並無切實際；上根本的法度，猶原是培養咱家己的「媒體素養」。看資訊進前先停三秒鐘問家己：這个消息的來源可靠無？敢有另一爿的觀點？唯有保持這份清醒佮懷疑的精神，咱才袂予演算法牽著鼻仔行。",
      vocabNotes: "篩選 (thai-suán)：過濾挑選｜搝住 (khiú-tsū)：抓住、拉住｜唱聲 (tshiàng-siann)：大聲反對挑釁｜牽著鼻仔行：被人牽著鼻子走",
      questions: [
        {
          q: "1. 根據第一段，作者對社群演算法的「貼心」抱持啥物態度？",
          options: ["先點出表面便利，再反轉批判伊會限制視野、製造同溫層", "完全肯定演算法能幫現代人節省時間", "認為演算法只有對少年人有影響", "主張應該立法全面禁止手機仔"],
          ans: 0,
          exp: "第一段使用「表面上看來……毋過，若斟酌思考，顛倒……」的典型 C2 欲揚先抑筆法，批判同溫層效應。"
        },
        {
          q: "2. 文中第二段「互相唱聲（tshiàng-siann）」的語意上接近下面佗一項？",
          options: ["大聲表達不滿、出言挑釁對立", "做伙唱歌聯絡感情", "互相稱讚對方講甲真好", "安靜聆聽別人的意見"],
          ans: 0,
          exp: "教育部700字 #606「唱聲 tshiàng-siann」即大聲表達反對或不滿、出言挑釁之意。"
        },
        {
          q: "3. 關於解決演算法偏誤的法度，作者認為上實際、上根本的是啥物？",
          options: ["使用者家己培養媒體素養、查證來源並主動接觸多元觀點", "等待科技公司發善心自動關閉推薦演算法", "完全停用所有網路佮社群軟體", "干焦看情緒強烈的短影音就好"],
          ans: 0,
          exp: "第三段指出期待平台主動放棄流量不切實際，最根本在於培養自身的媒體素養與獨立查證習慣。"
        },
        {
          q: "4. 下面佗一句俗語，上適合做本文結尾的呼應？",
          options: ["「聽話愛聽兩爿，才袂予人牽著鼻仔行。」", "「緊紡無好紗，緊嫁無好大家。」", "「千金買厝，萬金買厝邊。」", "「一枝草，一點露。」"],
          ans: 0,
          exp: "文章主旨強調兼聽不同立場、不被演算法牽著走，選項 A 最切合全文核心。"
        }
      ]
    },
    {
      id: "R3",
      title: "〈菜市仔透早的燈火〉",
      tag: "文學散文・C2",
      demoTl: "Thàu-tsá gōo tiám guā, siânn-tshī iáu tī oo-àm tiong teh khùn, kū tshài-tshī-á ê tiān-hué í-king tsi̍t pha koh tsi̍t pha tiám--khí-lâi.",
      text: "透早五點外，城市猶佇烏暗中咧睏，舊菜市仔的電火已經一葩閣一葩點起來。賣魚的阿伯捲起褲跤，雙手抐著冰冷的碎冰，共拄對漁港送來的鮮魚仔一尾一尾排予整齊；隔轉賣菜的阿嬸，一邊揀去黃掉的菜葉，一邊共頭一陣來買菜的熟似人客相借問：「今仔日這批菠薐仔足幼茈，買兩把轉去炒豬肝上補！」\n\n對真濟人來講，傳統菜市仔可能塗跤澹漉漉、環境無超市遐爾清氣；毋過，佇遮買賣的從來毋但只是魚肉青菜。阿嬸多送的一支蔥仔、頭家教人按怎炕肉才會芳的撇步，甚至厝邊頭尾佇巷仔口停落來講的幾句家常話，攏是這座城市上真實的脈搏。每一聲清脆的叫賣，親像替新的一工拍開序幕。\n\n雖然這馬的商業模式一直咧變，真濟老攤位嘛面臨無人接手的危機，毋過每次行入去彼片黃黃燒燒的電火下跤，鼻著熟似的菜芳佮海味，我就知影：只要這份人情味猶佇咧，這塊土地的記憶就袂真正老去。",
      vocabNotes: "一葩電火 (tsi̍t pha tiān-hué)：一盞電燈｜抐 (lā)：攪拌翻動｜幼茈 (iù-tsínn)：細嫩｜澹漉漉 (tâm-lok-lok)：溼答答",
      questions: [
        {
          q: "1. 文中第一段阿嬸講的「這批菠薐仔足幼茈（iù-tsínn）」，「幼茈」是形容啥物？",
          options: ["蔬菜非常鮮嫩細緻", "蔬菜放傷久已經爛去", "蔬菜的價數真便宜", "蔬菜洗甲真清氣"],
          ans: 0,
          exp: "教育部700字 #664「茈 tsínn」指幼、嫩（茈薑、幼茈），形容菠菜非常鮮嫩。"
        },
        {
          q: "2. 作者寫「每一聲清脆的叫賣，親像替新的一工拍開序幕」，運用了啥物寫作技巧？",
          options: ["以聽覺意象配合明喻，展現傳統市場充滿生命力的早晨氛圍", "以反諷語氣批評菜市仔傷過吵鬧", "以數據客觀統計市場的營業時間", "以誇飾法形容市場建築物真懸"],
          ans: 0,
          exp: "「親像……拍開序幕」是典型的明喻與聽覺描寫，營造生機勃勃的晨間感。"
        },
        {
          q: "3. 根據全文，作者佇結尾想表達的核心情感是啥物？",
          options: ["傳統菜市仔雖面臨轉型危機，但伊承載的人情味佮土地記憶無可取代", "傳統菜市仔應該全部拆掉改建做超級市場", "透早五點去買菜比暗時較省錢", "賣魚阿伯的工作比賣菜阿嬸閣較辛苦"],
          ans: 0,
          exp: "第三段以「黃黃燒燒的電火」象徵溫暖的人情與土地記憶，點出菜市仔的精神價值。"
        },
        {
          q: "4. 第一段「一葩電火」的量詞「葩（pha）」，閣會當用來算下面佗一項物件？",
          options: ["兩葩葡萄", "兩葩書冊", "兩葩椅仔", "兩葩計程車"],
          ans: 0,
          exp: "教育部700字 #370「葩 pha」可作「盞（一葩電火）」或「串（兩葩葡萄）」的量詞！"
        }
      ]
    }
  ],

  // ==================== 4. C2 進階改寫與深度思辨題庫（加入寫作分頁） ====================
  c2WritingPrompts: [
    {
      id: "W7",
      type: "C2 詩改散文＋短評",
      targetWords: "180～220 字",
      minutes: 20,
      isC2: true,
      title: "現代詩改寫散文：〈老灶跤的煙〉",
      stimulus: "【原詩】\n透早的火光，燃著一鼎燒滾的番薯糜\n阿媽的手，捀起規家人的三頓\n彼陣白白芳芳的煙，飛過紅磚仔壁\n飛入去我這馬都市的眠夢\n\n【題目】請先用散文體裁改寫這首詩的畫面（毋通照抄原句），並評論「老灶跤的煙」佇現代人心中象徵啥物意義。",
      task: "C2 評分關鍵：\n1. 確實轉換體裁（將詩句意象化為細膩流暢的散文，融入道地動詞如燃、捀、鼻著）。\n2. 深入詮釋象徵意涵（家鄉記憶、長輩的疼惜、都市遊子的精神寄託）。",
      keywords: ["燃火 (hiânn-hué)", "番薯糜 (han-tsî-muê)", "捀 (phâng)", "數念 (siàu-liām)", "人情味 (jîn-tsîng-bī)", "食果子拜樹頭"],
      summaryAnchors: ["灶跤", "煙", "阿媽", "番薯糜", "都市", "眠夢", "tsàu-kha", "a-má", "han-tsî-muê"],
      modelHanlo: "天色猶未全光，古早厝的老灶跤已經傳出柴火噼啪的聲嗽。阿媽彎著腰，熟手地燃火煮出一大鼎芳貢貢的番薯糜，再用彼雙佈滿皺紋、卻充滿力量的手，穩穩仔捀起規家人的三頓。白茫茫的炊煙沓沓仔升起，穿過紅磚仔壁，煞一路飄過歲月，成做我這馬蹛佇都市高樓內底，暗暝上溫柔的眠夢。\n\n照我的看法，這首詩裡的「老灶跤的煙」，毋但只是煮食的氣味，閣是代代相傳的愛佮文化根源的象徵。這馬咱生活佇冰冷、節奏緊繃的現代城市，外食誠利便，卻定定食無細漢彼種安定的滋味。彼陣煙提醒著在外打拚的遊子：無論咱行甲偌遠，總有一個所在留著一盞燈、一碗燒糜咧等咱轉去。正所謂「食果子，拜樹頭」，守住這份對家鄉佮序大的數念，咱的心才袂佇繁華世界裡迷失方向。",
      modelTailo: "Thinn-sik iáu-buē tsuân kng, kóo-tsá-tshù ê lāu tsàu-kha í-king thuân-tshut tshâ-hué phih-phah ê siann-sàu. A-má uan tio̍h io, si̍k-tshiú tē hiânn-hué tsú-tshut tsi̍t tuā tiánn phang-kòng-kòng ê han-tsî-muê, tsài iōng hit siang pòo-buán jiâu-bûn, khiok tshiong-buán li̍k-liōng ê tshiú, ún-ún-á phâng-khí kui ke-lâng ê sann-tǹg. Pe̍h-bâng-bâng ê tshue-ian ta̍uh-ta̍uh-á sing-khí, tshng-kuè âng-tsng-á-piah, suah tsi̍t lōo phiau-kuè suè-gua̍t, tsiânn-tsò guá tsit-má tuà tī too-tshī ko-lâu lāi-té, àm-mî siōng un-jiû ê bîn-bāng.\n\nTsiàu guá ê khuànn-huat, tsit siú si lí ê \"lāu tsàu-kha ê ian\", m̄-nā tsí-sī tsú-tsia̍h ê khì-bī, koh sī tāi-tāi sio-thuân ê ài kah bûn-huà kun-guân ê siōng-tsing. Tsit-má lán sing-ua̍h tī ping-líng, tsiat-tsàu kín-penn ê hiān-tāi siânn-tshī, guā-si̍t tsiânn lī-piān, khiok tiānn-tiānn tsia̍h bô sè-hàn hit tsióng an-tīng ê tsu-bī. Hit tsūn ian thê-tshínn tio̍h tsāi-guā phah-piànn ê iû-tsú: bô-lūn lán kiânn kah juā hn̄g, tsóng ū tsi̍t ê sóo-tsāi lâu tio̍h tsi̍t pha ting, tsi̍t uánn sio-muê teh tán lán tńg--khì. Tsiànn sóo-uī \"Tsia̍h kué-tsí, pài tshiū-thâu\", siú-tsū tsit hūn tuì ka-hiong kah sī-tuā ê siàu-liām, lán ê sim tsiah bē tī huân-huâ sè-kài lí bê-sit hong-hiòng."
    },
    {
      id: "W8",
      type: "C2 新聞摘要＋雙面思辨",
      targetWords: "200～250 字",
      minutes: 20,
      isC2: true,
      title: "AI 虛擬台語主播的機會佮隱憂",
      stimulus: "【新聞摘錄】近期有媒體運用人工智慧合成技術，推出二十四點鐘無歇睏的「AI 虛擬台語新聞主播」，只要輸入文字稿就會當即時播報。支持者認為這會當大幅降低台語節目製作所費、擴大台語內容的曝光率；反對者則煩惱，AI 發音猶有連讀變調生硬的問題，閣可能排擠真人台語主播的頭路，失去真實新聞現場的溫度。",
      task: "C2 評分關鍵：\n1. 先用 2 句精準摘要新聞核心爭議（低成本高曝光 vs. 變調生硬與真人就業）。\n2. 分別從正反兩面深度分析，最後提出具建設性的折衷方案（如人機協作、嚴格審音）。",
      keywords: ["所費 (sóo-huì)", "頭路 (thâu-lōo)", "連讀變調", "照起工 (tsiàu-khí-kang)", "有站節 (ū tsām-tsat)", "人機協作"],
      summaryAnchors: ["AI", "主播", "所費", "變調", "溫度", "頭路", "tsú-pòo", "sóo-huì"],
      modelHanlo: "近期媒體推出全日播報的「AI 虛擬台語主播」，雖然有法度省下製作所費、增加台語曝光度，卻也引發發音變調生硬、排擠真人頭路佮缺乏新聞溫度等爭議。這件代誌正反映了科技創新佮語言品質之間的拉扯。\n\n對正面來講，長期以來台語媒體資源有限，AI 確實適合處理氣象、交通抑是即時快訊這類制式資訊，予聽眾隨時攏聽會著台語，對營造語言環境有一定幫贊。毋過，從反面來看，台語的精髓佇於活跳跳的連讀變調、輕聲語氣佮在地感情；若無嚴格校對，生硬甚至錯誤的 AI 腔顛倒會誤導少年世代對台語發音的認知，這是咱袂當輕視的風險。\n\n總講一句，咱毋免全盤排斥 AI，也袂當凊彩放任伊取代真人。上理想的做法是「人機協作」：日常快訊交予 AI 輔助，且須由專業台語審音人員照起工把關語音品質；至於深度專題、在地訪談佮文化評論，則留予有血有肉的真人主播發揮才調。如此一來，科技才會真正成做傳承台語的好幫手。",
      modelTailo: "Kīn-kî muî-thé thui-tshut tsuân-ji̍t pòo-pò ê \"AI hi-gí Tâi-gí tsú-pòo\", sui-jiân ū huat-tōo síng-hā tsè-tsok sóo-huì, tsing-ka Tâi-gí pho̍k-kong-tōo, khiok iā ín-huat huat-im liân-to̍k piàn-tiāu senn-ngē, pâi-kheh tsin-lâng thâu-lōo kah khiam-khuat sin-bûn un-tōo tíng tsing-gī. Tsit kiānn tāi-tsì tsiànn huán-ìng liáu kho-ki tshòng-sin kah gí-giân phín-tsit tsi-kan ê la-tshé.\n\nTuì tsìng-bīn lâi kóng, tn̂g-kî í-lâi Tâi-gí muî-thé tsu-guân iú-hān, AI khak-si̍t sik-ha̍p tshú-lí khì-siōng, kau-thong ia̍h-sī tsik-sî khuài-sìn tsit luī tsè-sik tsu-sìn, hōo thìng-tsiòng suî-sî lóng thiann-ē-tio̍h Tâi-gí, tuì îng-tsō gí-giân khuân-kíng ū it-tīng pang-tsān. M̄-koh, tsiông huán-bīn lâi khuànn, Tâi-gí ê tsing-tshué tī-î ua̍h-thiàu-thiàu ê liân-to̍k piàn-tiāu, khin-siann gí-khì kah tsāi-tē kám-tsîng; nā bô giâm-keh hāu-tuì, senn-ngē sīm-tsì tshò-ngōo ê AI khiunn tian-tò ē gōo-tō siàu-liân sè-tāi tuì Tâi-gí huat-im ê jīn-ti, tse sī lán bē-tàng khin-sī ê hong-hiám.\n\nTsóng kóng tsi̍t kù, lán m̄-bián tsuân-puânn pâi-thik AI, iā bē-tàng tshìn-tshái hòng-jīm i tshú-tāi tsin-lâng. Siōng lí-sióng ê tsò-huat sī \"jîn-ki hia̍p-tsok\": ji̍t-siông khuài-sìn kau hōo AI hú-tsōo, tshiánn su iû tsuan-gia̍p Tâi-gí sím-im jîn-uân tsiàu-khí-kang pá-kuan gí-im phín-tsit; tsì-î tshim-tōo tsuan-tê, tsāi-tē hóng-tâm kah bûn-huà phîng-lūn, tsik lâu hōo ū-hueh-ū-bah ê tsin-lâng tsú-pòo huat-hui tsâi-tiāu. Jû-tshú tsi̍t lâi, kho-ki tsiah ē tsin-tsiànn tsiânn-tsò thuân-sîng Tâi-gí ê hó pang-tshiú."
    }
  ]
};
