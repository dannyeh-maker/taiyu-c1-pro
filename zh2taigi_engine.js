// 華語 → 臺灣台語（漢字＋附註臺羅拼音）本機離線智慧翻譯引擎（含成語不直譯保護機制・100% iOS Safari 相容）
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
    "健":"健","康":"康","乐":"樂","爱":"愛","体":"體","护":"護","院":"院","药":"藥",
    "画":"畫","举":"舉","两":"兩","弹":"彈","废":"廢","马":"馬","虎":"虎","无":"無",
    "穷":"窮","尽":"盡","鸡":"雞","鸭":"鴨","龟":"龜","鱼":"魚","鸟":"鳥","龙":"龍"
  };

  // ==================== 華語成語／諺語專庫（嚴禁逐字直譯！） ====================
  // mode: "proverb" = 改用道地台語俗諺／慣用語意譯；"literary" = 通用四字成語整組文讀音保留
  var IDIOM_MAP = {
    // --- A. 對應道地台語俗諺／慣用語（意譯轉換，絕不字面直譯） ---
    "一舉兩得": ["一兼二顧", "it-kiam-jī-kòo", "proverb", "台語俗諺「一兼二顧，摸蜊仔兼洗褲」"],
    "一石二鳥": ["一兼二顧", "it-kiam-jī-kòo", "proverb", "台語俗諺「一兼二顧，摸蜊仔兼洗褲」"],
    "五十步笑百步": ["龜笑鱉無尾", "ku tshiò pih bô-bué", "proverb", "台語道地俗諺，不可直譯成華語字面"],
    "對牛彈琴": ["鴨仔聽雷", "ah-á thiann luî", "proverb", "台語道地慣用語（比喻講了聽無）"],
    "飲水思源": ["食果子拜樹頭", "tsia̍h kué-tsí pài tshiū-thâu", "proverb", "教育部收錄台語俗諺（懂得感恩）"],
    "忘恩負義": ["食果子袂記拜樹頭", "tsia̍h kué-tsí bē-kì pài tshiū-thâu", "proverb", "台語道地俗諺意譯"],
    "過河拆橋": ["過橋捒橋板", "kuè-kiô sak kiô-pán", "proverb", "台語道地俗諺意譯"],
    "得寸進尺": ["軟塗深掘", "nńg-thôo tshim-ku̍t", "proverb", "教育部收錄台語慣用語（亦作「上踏枋，上眠床」）"],
    "喧賓奪主": ["乞食趕廟公", "khit-tsia̍h kuánn biō-kong", "proverb", "教育部收錄台語俗諺"],
    "屋漏偏逢連夜雨": ["破船拄著對頭風", "phuà-tsûn tú-tio̍h tuì-thâu-hong", "proverb", "台語道地俗諺（衰事接連而來）"],
    "雪上加霜": ["破船拄著對頭風", "phuà-tsûn tú-tio̍h tuì-thâu-hong", "proverb", "台語俗諺意譯（書面文讀 suat-siōng ka-song）"],
    "半途而廢": ["有頭無尾", "ū-thâu-bô-bué", "proverb", "台語慣用語意譯（書面文讀 puàn-tôo jî huì）"],
    "一毛不拔": ["鹹酸澀", "kiâm-sng-siap", "proverb", "台語形容極度吝嗇（切勿字面直譯）"],
    "畫蛇添足": ["無代無誌加做工", "bô-tāi-bô-tsì ke tsò-kang", "proverb", "避開字面直譯（書面文讀 huā-siâ thiam-tsiok）"],
    "胡說八道": ["烏白講", "oo-pe̍h kóng", "proverb", "道地台語口語意譯"],
    "一派胡言": ["烏白講", "oo-pe̍h kóng", "proverb", "道地台語口語意譯"],
    "滿口胡言": ["烏白講", "oo-pe̍h kóng", "proverb", "道地台語口語意譯"],
    "胡作非為": ["烏白舞", "oo-pe̍h bú", "proverb", "道地台語口語意譯"],
    "馬馬虎虎": ["凊彩", "tshìn-tshái", "proverb", "道地台語口語意譯"],
    "無中生有": ["無影無跡", "bô-iánn bô-tsiah", "proverb", "道地台語慣用語"],
    "一乾二淨": ["清氣溜溜", "tshing-khì liu-liu", "proverb", "道地台語口語意譯"],
    "一清二楚": ["清清楚楚", "tshing-tshing-tshó-tshó", "proverb", "道地台語口語意譯"],
    "一無所有": ["啥物攏無", "siánn-mih lóng bô", "proverb", "道地台語口語意譯"],
    "一貧如洗": ["散赤甲無半仙", "sàn-tshiah kah bô puànn sián", "proverb", "道地台語意譯"],
    "家徒四壁": ["散赤甲無半仙", "sàn-tshiah kah bô puànn sián", "proverb", "道地台語意譯"],
    "省吃儉用": ["儉腸凹肚", "khiām-tn̂g neh-tóo", "proverb", "教育部收錄道地台語慣用語"],
    "手忙腳亂": ["手忙跤亂", "tshiú-bâng kha-luān", "proverb", "台語慣用語（口語亦常說「霧煞煞」）"],
    "張冠李戴": ["張公帽戴李公頭", "Tiunn-kong bō tì Lí-kong thâu", "proverb", "台語道地俗諺"],
    "以卵擊石": ["提雞卵去挵石頭", "thê ke-nn̄g khì lòng tsio̍h-thâu", "proverb", "台語俗諺意譯"],
    "得過且過": ["做一日和尚摃一日鐘", "tsò tsi̍t-ji̍t huê-siūnn kòng tsi̍t-ji̍t tsing", "proverb", "台語俗諺意譯"],
    "因小失大": ["貪小失大", "tham-sió sit-tuā", "proverb", "台語俗諺亦云「撿一粒芝麻，拍損一粒燒餅」"],
    "不勞而獲": ["無做著想欲食", "bô tsò tio̍h siūnn-beh tsia̍h", "proverb", "台語意譯（切勿字面直譯）"],
    "坐享其成": ["坐咧等收成", "tsē--leh tán siu-sîng", "proverb", "台語口語意譯"],
    "白手起家": ["空手起家", "khang-tshiú khí-ke", "proverb", "道地台語慣用語"],
    "腳踏實地": ["跤踏實地", "kha ta̍h si̍t-tē", "proverb", "道地台語慣用語"],
    "按部就班": ["照步來", "tsiàu-pōo lâi", "proverb", "道地台語慣用語"],
    "循序漸進": ["照步來", "tsiàu-pōo lâi", "proverb", "台語慣用語（書面文讀 sûn-sū tsiām-tsìn）"],
    "自作自受": ["家己做家己擔", "ka-kī tsò ka-kī tann", "proverb", "台語慣用語意譯"],
    "自言自語": ["家己對家己講話", "ka-kī tuì ka-kī kóng-uē", "proverb", "台語口語意譯"],
    "一敗塗地": ["輸甲脫褲", "su kah thǹg-khòo", "proverb", "道地台語生動意譯"],
    "目瞪口呆": ["看甲戇去", "khuànn kah gōng--khì", "proverb", "道地台語口語意譯"],
    "大吃一驚": ["驚一趒", "kiann tsi̍t-tiô", "proverb", "教育部道地台語詞彙"],
    "哭笑不得": ["欲哭無目屎", "beh khàu bô ba̍k-sái", "proverb", "台語俗諺意譯"],
    "啼笑皆非": ["欲哭無目屎", "beh khàu bô ba̍k-sái", "proverb", "台語俗諺意譯"],
    "垂頭喪氣": ["頭犁犁無精神", "thâu lê-lê bô tsing-sîn", "proverb", "台語意譯"],
    "無可奈何": ["無法度", "bô-huat-tōo", "proverb", "道地台語口語"],
    "無濟於事": ["無路用", "bô-lōo-īng", "proverb", "道地台語口語"],
    "人山人海": ["人滿出來", "lâng muá--tshut-lâi", "proverb", "台語意譯（亦常說「規大陣人」）"],
    "水洩不通": ["塞甲袂振袂動", "that kah bē tín-tāng", "proverb", "台語生動意譯"],
    "五花八門": ["百百款", "pah-pah-khuán", "proverb", "教育部道地台語詞彙"],
    "各式各樣": ["百百款", "pah-pah-khuán", "proverb", "教育部道地台語詞彙"],
    "應有盡有": ["啥物攏有", "siánn-mih lóng ū", "proverb", "道地台語口語意譯"],
    "拐彎抹角": ["彎彎斡斡", "uan-uan-uat-uat", "proverb", "教育部道地台語詞彙"],
    "喋喋不休": ["碎碎唸", "tshuì-tshuì-liām", "proverb", "道地台語慣用語"],
    "誇大其詞": ["膨風", "phòng-hong", "proverb", "教育部道地台語詞彙"],
    "道聽塗說": ["聽人烏白講", "thiann lâng oo-pe̍h kóng", "proverb", "台語口語意譯"],
    "不約而同": ["無相約就仝款", "bô sio-iok tsiū kāng-khuán", "proverb", "台語意譯（書面文讀 put-iok jî tông）"],
    "異想天開": ["發白日夢", "huat pe̍h-ji̍t-bāng", "proverb", "台語慣用語意譯"],
    "得不償失": ["無划算", "bô hua̍t-sǹg", "proverb", "台語意譯（亦作「蝕本」）"],
    "微不足道": ["細漢代誌", "sè-hàn tāi-tsì", "proverb", "台語口語意譯"],
    "迫不及待": ["忍袂牢", "jím bē tiâu", "proverb", "台語意譯（亦作「趕緊欲」）"],
    "如釋重負": ["放下大石頭", "pàng-hē tuā tsio̍h-thâu", "proverb", "台語意譯"],
    "口是心非": ["喙講一套、心想一套", "tshuì kóng tsi̍t thò, sim siūnn tsi̍t thò", "proverb", "台語意譯"],
    "心不在焉": ["無專心", "bô tsuan-sim", "proverb", "台語口語意譯"],
    "井底之蛙": ["井底水雞", "tsínn-té tsuí-ke", "proverb", "台語道地意譯"],
    "火上加油": ["提油救火", "thê iû kiù hué", "proverb", "台語慣用語"],
    "偷雞不著蝕把米": ["偷掠雞無著閣蝕一把米", "thau lia̍h ke bô tio̍h koh si̍h tsi̍t pé bí", "proverb", "台語道地俗諺"],
    "打鐵趁熱": ["拍鐵愛趁燒", "phah-thih ài thàn sio", "proverb", "台語道地俗諺"],
    "隔牆有耳": ["壁邊有耳", "piah-pinn ū hīnn", "proverb", "台語俗諺意譯"],
    "紙包不住火": ["紙包袂住火", "tsuá pau bē tiâu hué", "proverb", "台語俗諺意譯"],
    "習慣成自然": ["慣勢著成自然", "kuàn-sì tio̍h sîng tsū-jiân", "proverb", "台語俗諺意譯"],
    "一帆風順": ["一路順風", "tsi̍t-lōo sūn-hong", "proverb", "台語常用祝福語"],
    "船到橋頭自然直": ["行到橋頭自然直", "kiânn kàu kiô-thâu tsū-jiân ti̍t", "proverb", "台語道地俗諺"],
    "百聞不如一見": ["聽一百擺不如看一擺", "thiann tsi̍t-pah pái put-jû khuànn tsi̍t pái", "proverb", "台語俗諺意譯"],
    "遠親不如近鄰": ["好厝邊贏過遠親情", "hó tshù-pinn iânn kuè hn̄g tshin-tsiânn", "proverb", "台語道地俗諺"],
    "小題大作": ["小代誌做大文章", "sió tāi-tsì tsò tuā bûn-tsiong", "proverb", "台語意譯"],
    "小題大做": ["小代誌做大文章", "sió tāi-tsì tsò tuā bûn-tsiong", "proverb", "台語意譯"],
    "入鄉隨俗": ["入庄隨俗", "ji̍p-tsng suî-sio̍k", "proverb", "台語慣用語"],
    "不計其數": ["算袂完", "sǹg bē uân", "proverb", "台語口語意譯"],
    "不知所措": ["毋知按怎好", "m̄ tsai án-tsuánn hó", "proverb", "台語口語意譯"],
    "不知天高地厚": ["毋知天懸地厚", "m̄ tsai thinn kuân tē kāu", "proverb", "台語慣用語"],
    "不知好歹": ["毋知好歹", "m̄ tsai hó-pháinn", "proverb", "台語慣用語"],
    "雞飛狗跳": ["雞飛狗走", "ke pue káu tsáu", "proverb", "台語慣用語"],
    "理直氣壯": ["有理講大聲", "ū lí kóng tuā-siann", "proverb", "台語意譯"],
    "眼不見為淨": ["目睭無看心較清", "ba̍k-tsiu bô khuànn sim khah tshing", "proverb", "台語俗諺意譯"],
    "山明水秀": ["好山好水", "hó-san hó-tsuí", "proverb", "台語意譯"],
    "門庭若市": ["人客滿滿是", "lâng-kheh muá-muá-sī", "proverb", "台語意譯"],
    "車水馬龍": ["車滿滿是", "tshia muá-muá-sī", "proverb", "台語意譯"],
    "日新月異": ["愈來愈進步", "jú lâi jú tsìn-pōo", "proverb", "台語意譯"],
    "前功盡棄": ["白費工夫", "pe̍h-huì kang-hu", "proverb", "台語意譯"],
    "兩全其美": ["兩爿攏好", "nn̄g-pîng lóng hó", "proverb", "台語口語意譯（文讀 lióng-tsuân kî-bí）"],
    "一模一樣": ["仝款", "kāng-khuán", "proverb", "道地台語口語（文讀 it-bôo-it-iūnn）"],
    "莫名其妙": ["無頭無尾", "bô-thâu-bô-bué", "proverb", "台語口語（文讀 bo̍k-bîng-kî-miāu）"],
    "設身處地": ["替人設想", "thè lâng siat-sióng", "proverb", "台語意譯"],
    "千方百計": ["想盡辦法", "siūnn tsīn pān-huat", "proverb", "台語意譯"],
    "名副其實": ["有影有跡", "ū-iánn ū-tsiah", "proverb", "台語意譯（文讀 bîng-hù kî-si̍t）"],
    "殺雞儆猴": ["刣雞教猴", "thâi ke kà kâu", "proverb", "台語俗諺意譯"],
    "殺雞取卵": ["刣雞取卵", "thâi ke tshú nn̄g", "proverb", "台語意譯"],
    "人不可貌相": ["人袂使看面貌", "lâng bē-sái khuànn bīn-māu", "proverb", "台語俗諺意譯"],
    "同甘共苦": ["有福同享、有難同當", "ū hok tông-hióng, ū lān tông-tong", "proverb", "台語慣用語"],
    "心直口快": ["有話直講", "ū uē ti̍t kóng", "proverb", "台語口語意譯"],
    "騎虎難下": ["騎虎難落", "khiâ hóo lân lo̍h", "proverb", "台語慣用語"],
    "左右為難": ["進退兩難", "tsìn-thè lióng-lân", "proverb", "台語慣用語"],
    "弄巧成拙": ["愛巧反變戇", "ài khá huán piàn gōng", "proverb", "台語意譯"],
    "喜出望外": ["歡喜甲想袂到", "huann-hí kah siūnn bē kàu", "proverb", "台語意譯"],
    "水到渠成": ["時機到自然成", "sî-ki kàu tsū-jiân sîng", "proverb", "台語意譯"],
    "樂極生悲": ["歡喜過頭反轉出代誌", "huann-hí kuè-thâu huán-tńg tshut tāi-tsì", "proverb", "台語意譯（文讀 lo̍k-ki̍k sing-pi）"],
    "開門見山": ["直接講重點", "ti̍t-tsiap kóng tiōng-tiám", "proverb", "台語意譯（文讀 khai-mn̂g kiàn-san）"],
    "功虧一簣": ["差一步就成功", "tsha tsi̍t-pōo tsiū sîng-kong", "proverb", "台語意譯（文讀 kong-khui it-kuī）"],
    "不以為然": ["無認同", "bô jīn-tông", "proverb", "台語口語意譯"],
    "不了了之": ["無下文", "bô hā-bûn", "proverb", "台語口語意譯"],
    "亂七八糟": ["亂操操", "luān-tshau-tshau", "proverb", "道地台語口語（文讀 luān-tshi-pa-tsau）"],
    "畫餅充飢": ["看會著食袂著", "khuànn ē tio̍h tsia̍h bē tio̍h", "proverb", "台語意譯（亦作「畫大餅」）"],
    "自以為是": ["家己以為真𠢕", "ka-kī í-uî tsin gâu", "proverb", "台語意譯"],

    // --- B. 通用漢文四字成語（整組用教育部「文讀音」唸，絕不可拆字白話直譯！） ---
    "一刀兩斷": ["一刀兩斷", "it-to-lióng-tuān", "literary", "通用成語，整組採文讀音"],
    "理所當然": ["理所當然", "lí-sóo-tong-jiân", "literary", "教育部臺華共同詞（文讀；口語可說「應該的」）"],
    "不知不覺": ["不知不覺", "put-ti-put-kak", "literary", "教育部臺華共同詞（文讀）"],
    "不可思議": ["不可思議", "put-khó-su-gī", "literary", "教育部臺華共同詞（文讀；口語「想袂到」）"],
    "獨一無二": ["獨一無二", "to̍k-it-bû-jī", "literary", "教育部臺華共同詞（文讀）"],
    "心甘情願": ["心甘情願", "sim-kam-tsîng-guān", "literary", "教育部臺華共同詞（文讀）"],
    "一心一意": ["一心一意", "it-sim-it-ì", "literary", "教育部臺華共同詞（文讀）"],
    "千辛萬苦": ["千辛萬苦", "tshian-sin-bān-khóo", "literary", "教育部臺華共同詞（文讀）"],
    "馬耳東風": ["馬耳東風", "má-ní-tong-hong", "literary", "教育部臺華共同詞（俗諺亦可說「鴨仔聽雷」）"],
    "亡羊補牢": ["亡羊補牢", "bông-iông póo-lô", "literary", "通用成語，整組採文讀音"],
    "守株待兔": ["守株待兔", "siú-tu tāi-thòo", "literary", "通用成語，整組採文讀音"],
    "胸有成竹": ["胸有成竹", "hiong-iú sîng-tiok", "literary", "通用成語，整組採文讀音"],
    "水落石出": ["水落石出", "suí-lo̍k si̍k-tshut", "literary", "通用成語，整組採文讀音"],
    "錦上添花": ["錦上添花", "kím-siōng thiam-hua", "literary", "通用成語，整組採文讀音"],
    "畫龍點睛": ["畫龍點睛", "huā-liông tiám-tsing", "literary", "通用成語，整組採文讀音"],
    "雪中送炭": ["雪中送炭", "suat-tiong sàng-thuànn", "literary", "通用成語，整組採文讀音"],
    "落井下石": ["落井下石", "lo̍k-tsíng hā-si̍k", "literary", "通用成語，整組採文讀音"],
    "破釜沉舟": ["破釜沉舟", "phò-hú tîm-tsiu", "literary", "通用成語，整組採文讀音"],
    "狐假虎威": ["狐假虎威", "hôo-ká hóo-ui", "literary", "通用成語，整組採文讀音"],
    "班門弄斧": ["班門弄斧", "pan-bûn lōng-hú", "literary", "通用成語，整組採文讀音"],
    "掩耳盜鈴": ["掩耳盜鈴", "iám-ní tō-lîng", "literary", "通用成語，整組採文讀音"],
    "杯弓蛇影": ["杯弓蛇影", "pue-kiong siâ-íng", "literary", "通用成語，整組採文讀音"],
    "盲人摸象": ["盲人摸象", "bông-jîn bong-tshiūnn", "literary", "通用成語，整組採文讀音"],
    "紙上談兵": ["紙上談兵", "tsí-siōng tâm-ping", "literary", "通用成語，整組採文讀音"],
    "刻舟求劍": ["刻舟求劍", "khik-tsiu kiû-kiàm", "literary", "通用成語，整組採文讀音"],
    "拔苗助長": ["拔苗助長", "pua̍t-biâu tsōo-tióng", "literary", "通用成語，整組採文讀音"],
    "唇亡齒寒": ["唇亡齒寒", "sûn-bông khí-hân", "literary", "通用成語，整組採文讀音"],
    "未雨綢繆": ["未雨綢繆", "bī-ú tiû-biû", "literary", "通用成語，整組採文讀音"],
    "杞人憂天": ["杞人憂天", "kí-jîn iu-thian", "literary", "通用成語，整組採文讀音"],
    "魚目混珠": ["魚目混珠", "gû-bo̍k hūn-tsu", "literary", "通用成語，整組採文讀音"],
    "指鹿為馬": ["指鹿為馬", "tsí-lo̍k uî-má", "literary", "通用成語，整組採文讀音"],
    "物極必反": ["物極必反", "bu̍t-ki̍k pit-huán", "literary", "通用成語，整組採文讀音"],
    "實事求是": ["實事求是", "si̍t-sū kiû-sī", "literary", "通用成語，整組採文讀音"],
    "全心全意": ["全心全意", "tsuân-sim tsuân-ì", "literary", "通用成語，整組採文讀音"],
    "溫故知新": ["溫故知新", "un-kòo ti-sin", "literary", "通用成語，整組採文讀音"],
    "相輔相成": ["相輔相成", "siong-hú siong-sîng", "literary", "通用成語，整組採文讀音"],
    "截長補短": ["截長補短", "tsia̍t-tiông póo-tuán", "literary", "通用成語，整組採文讀音"],
    "一視同仁": ["一視同仁", "it-sī tông-jîn", "literary", "通用成語，整組採文讀音"],
    "潛移默化": ["潛移默化", "tsiâm-î bi̍k-huà", "literary", "通用成語，整組採文讀音"],
    "耳濡目染": ["耳濡目染", "ní-jû bo̍k-jiám", "literary", "通用成語，整組採文讀音"],
    "刮目相看": ["刮目相看", "kuat-bo̍k siong-khàn", "literary", "通用成語，整組採文讀音"],
    "一鳴驚人": ["一鳴驚人", "it-bîng king-jîn", "literary", "通用成語，整組採文讀音"],
    "安居樂業": ["安居樂業", "an-ku lo̍k-gia̍p", "literary", "通用成語，整組採文讀音"],
    "國泰民安": ["國泰民安", "kok-thài bîn-an", "literary", "通用成語，整組採文讀音"],
    "風調雨順": ["風調雨順", "hong-tiâu ú-sūn", "literary", "通用成語，整組採文讀音"],
    "十全十美": ["十全十美", "si̍p-tsuân si̍p-bí", "literary", "通用成語，整組採文讀音"],
    "美中不足": ["美中不足", "bí-tiong put-tsiok", "literary", "通用成語，整組採文讀音"],
    "因禍得福": ["因禍得福", "in-hō tik-hok", "literary", "通用成語，整組採文讀音"],
    "對症下藥": ["對症下藥", "tuì-tsìng hā-io̍h", "literary", "通用成語，整組採文讀音"],
    "藥到病除": ["藥到病除", "io̍h-tò pīng-tî", "literary", "通用成語，整組採文讀音"],
    "起死回生": ["起死回生", "khí-sú huê-sing", "literary", "通用成語，整組採文讀音"],
    "順水推舟": ["順水推舟", "sūn-suí thui-tsiu", "literary", "通用成語，整組採文讀音"],
    "順手牽羊": ["順手牽羊", "sūn-tshiú khian-iûnn", "literary", "通用成語，整組採文讀音"],
    "大驚小怪": ["大驚小怪", "tuā-kiann sió-kuài", "literary", "通用成語，保持原詞"],
    "半信半疑": ["半信半疑", "puànn-sìn puànn-gî", "literary", "通用成語，保持原詞"],
    "半斤八兩": ["半斤八兩", "puànn-kin pueh-niú", "literary", "通用成語，保持原詞"],
    "九牛一毛": ["九牛一毛", "kiú-giû it-môo", "literary", "通用成語，整組採文讀音"],
    "事半功倍": ["事半功倍", "sū-puànn kong-puē", "literary", "通用成語，整組採文讀音"],
    "事倍功半": ["事倍功半", "sū-puē kong-puànn", "literary", "通用成語，整組採文讀音"],
    "自食其力": ["自食其力", "tsū-si̍t kî-li̍k", "literary", "通用成語，整組採文讀音"],
    "一舉一動": ["一舉一動", "it-kú it-tōng", "literary", "通用成語，整組採文讀音"],
    "全力以赴": ["全力以赴", "tsuân-li̍k í-hù", "literary", "通用成語，整組採文讀音"],
    "萬無一失": ["萬無一失", "bān-bû it-sit", "literary", "通用成語，整組採文讀音"],
    "名不虛傳": ["名不虛傳", "bîng-put hu-thuân", "literary", "通用成語，整組採文讀音"],
    "言行一致": ["言行一致", "giân-hîng it-tì", "literary", "通用成語，整組採文讀音"],
    "表裡如一": ["表裡如一", "piáu-lí jû-it", "literary", "通用成語，整組採文讀音"],
    "不屈不撓": ["不屈不撓", "put-khut put-lâu", "literary", "通用成語，整組採文讀音"],
    "持之以恆": ["持之以恆", "tshî-tsi í-hîng", "literary", "通用成語，整組採文讀音"],
    "迎刃而解": ["迎刃而解", "gîng-jīm jî-kái", "literary", "通用成語，整組採文讀音"],
    "當機立斷": ["當機立斷", "tong-ki li̍p-tuān", "literary", "通用成語，整組採文讀音"],
    "集思廣益": ["集思廣益", "tsi̍p-su kóng-ik", "literary", "通用成語，整組採文讀音"],
    "異口同聲": ["異口同聲", "ī-khóo tông-sing", "literary", "通用成語，整組採文讀音"],
    "同心協力": ["同心協力", "tông-sim hia̍p-li̍k", "literary", "通用成語，整組採文讀音"],
    "眾志成城": ["眾志成城", "tsìng-tsì sîng-sîng", "literary", "通用成語，整組採文讀音"],
    "朝三暮四": ["朝三暮四", "tiau-sam bōo-sù", "literary", "通用成語，整組採文讀音"],
    "見義勇為": ["見義勇為", "kiàn-gī ióng-uî", "literary", "通用成語，整組採文讀音"],
    "精益求精": ["精益求精", "tsing-ik kiû-tsing", "literary", "通用成語，整組採文讀音"],
    "實至名歸": ["實至名歸", "si̍t-tsì bîng-kui", "literary", "通用成語，整組採文讀音"],
    "力不從心": ["力不從心", "li̍k-put tsiông-sim", "literary", "通用成語，整組採文讀音"],
    "投桃報李": ["投桃報李", "tôo-thô pò-lí", "literary", "通用成語，整組採文讀音"],
    "相敬如賓": ["相敬如賓", "siong-kìng jû-pin", "literary", "通用成語，整組採文讀音"],
    "情投意合": ["情投意合", "tsîng-tôo ì-ha̍p", "literary", "通用成語，整組採文讀音"],
    "志同道合": ["志同道合", "tsì-tông tō-ha̍p", "literary", "通用成語，整組採文讀音"],
    "不遺餘力": ["不遺餘力", "put-uî û-li̍k", "literary", "通用成語，整組採文讀音"],
    "義不容辭": ["義不容辭", "gī-put iông-sû", "literary", "通用成語，整組採文讀音"],
    "不恥下問": ["不恥下問", "put-thí hā-būn", "literary", "通用成語，整組採文讀音"],
    "大材小用": ["大材小用", "tāi-tsâi siáu-iōng", "literary", "通用成語，整組採文讀音"],
    "自相矛盾": ["自相矛盾", "tsū-siong mâu-tún", "literary", "通用成語，整組採文讀音"],
    "投鼠忌器": ["投鼠忌器", "tôo-tshú kī-khì", "literary", "通用成語，整組採文讀音"],
    "螳臂當車": ["螳臂當車", "tông-pì tong-ku", "literary", "通用成語，整組採文讀音"],
    "東施效顰": ["東施效顰", "tong-si hāu-pîn", "literary", "通用成語，整組採文讀音"],
    "如魚得水": ["如魚得水", "jû-gû tik-suí", "literary", "通用成語，整組採文讀音"],
    "堅持不懈": ["堅持不懈", "kian-tshî put-hāi", "literary", "通用成語，整組採文讀音"],
    "不折不扣": ["不折不扣", "put-tsiat put-khàu", "literary", "通用成語，整組採文讀音"],
    "不慌不忙": ["不慌不忙", "put-hong put-bông", "literary", "通用成語，整組採文讀音"],
    "為時未晚": ["為時未晚", "uî-sî bī-buán", "literary", "通用成語，整組採文讀音"],
    "為時已晚": ["為時已晚", "uî-sî í-buán", "literary", "通用成語，整組採文讀音"]
  };

  // 高頻漢字「純文讀音」對照（供未收錄四字成語防呆使用，避免混入白話音如 bô/tsi̍t/lâng）
  var LITERARY_CHAR_MAP = {
    "一":"it","二":"jī","三":"sam","四":"sù","五":"ngóo","六":"lio̍k","七":"tshit","八":"pat","九":"kiú","十":"si̍p",
    "百":"pik","千":"tshian","萬":"bān","不":"put","無":"bû","有":"iú","非":"hui","未":"bī","莫":"bo̍k",
    "之":"tsi","而":"jî","以":"í","於":"û","其":"kî","所":"sóo","為":"uî","如":"jû","若":"jio̍k",
    "人":"jîn","天":"thian","地":"tē","山":"san","水":"suí","日":"ji̍t","月":"gua̍t","年":"liân",
    "大":"tāi","小":"siáu","多":"to","少":"siáu","長":"tiông","短":"tuán","高":"ko","低":"te",
    "生":"sing","死":"sú","成":"sîng","敗":"pāi","得":"tik","失":"sit","進":"tsìn","退":"thè",
    "上":"siōng","下":"hā","前":"tsiân","後":"hiō","中":"tiong","內":"luē","外":"guā",
    "心":"sim","手":"siú","目":"bo̍k","口":"khóo","耳":"ní","足":"tsiok","言":"giân","行":"hîng","知":"ti","見":"kiàn"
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
    "千萬不要": ["千萬莫", "tshian-bān mài"],
    "千萬別": ["千萬莫", "tshian-bān mài"],
    "也別": ["嘛莫", "mā mài"],
    "做事": ["做代誌", "tsò tāi-tsì"],
    "簡直": ["簡直", "kán-ti̍t"],
    "總是": ["總是", "tsóng-sī"],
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

  function lookupIdiom(sub) {
    if (Object.prototype.hasOwnProperty.call(IDIOM_MAP, sub)) {
      var rec = IDIOM_MAP[sub];
      return { hz: rec[0], tl: rec[1], mode: rec[2], note: rec[3] };
    }
    return null;
  }

  function lookupDict(sub) {
    if (Object.prototype.hasOwnProperty.call(EXTRA_PHRASES, sub)) {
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

  function lookupSingleChar(ch, preferLiterary) {
    if (preferLiterary && Object.prototype.hasOwnProperty.call(LITERARY_CHAR_MAP, ch)) {
      return { hz: ch, tl: LITERARY_CHAR_MAP[ch] };
    }
    var hdict = window.HANZI_DICT;
    if (!hdict || !Object.prototype.hasOwnProperty.call(hdict, ch)) {
      return { hz: ch, tl: ch };
    }
    var entry = hdict[ch];
    if (typeof entry === "string") {
      return { hz: ch, tl: entry.split("/")[0].trim() };
    }
    if (Array.isArray(entry) && entry.length) {
      var tag = preferLiterary ? "【文】" : "【白】";
      var pick = entry[0][0];
      for (var i = 0; i < entry.length; i++) {
        if (String(entry[i][0]).indexOf(tag) !== -1) {
          pick = entry[i][0];
          break;
        }
      }
      var clean = String(pick || "").replace(/【[^】]+】/g, "").split("/")[0].trim();
      return { hz: ch, tl: clean || ch };
    }
    return { hz: ch, tl: ch };
  }

  // 防呆偵測：未收錄的四字華語成語結構（如 不X不Y / 無X無Y / 一X一Y / 千X萬Y / X而Y / X之Y / X以Y / X如Y）
  // 確保絕不會被拆字硬套白話音（例如「不」被換成「毋」）！
  var NON_IDIOM_CHARS = "我你他她它們的了嗎呢吧啊喔哦這那在是有會要沒很太跟把給被說看吃喝走去來嗎";
  function isLikelyMandarinIdiom(sub) {
    if (!sub || sub.length !== 4) return false;
    var c0 = sub.charAt(0), c1 = sub.charAt(1), c2 = sub.charAt(2), c3 = sub.charAt(3);
    if (!isCJK(c0) || !isCJK(c1) || !isCJK(c2) || !isCJK(c3)) return false;
    // If starts or ends with obvious colloquial pronouns/particles, not a 4-char classical idiom
    if (NON_IDIOM_CHARS.indexOf(c0) !== -1 || "的了嗎呢吧啊喔哦".indexOf(c3) !== -1) return false;
    if ("的是在了嗎呢吧".indexOf(c1) !== -1 || "的是在了嗎呢吧".indexOf(c2) !== -1) return false;
    // Classic ABAC / parallel idiom frames: 不X不Y, 無X無Y, 一X一Y, 半X半Y, 自X自Y, 大X大Y, 百X百Y, 千X萬Y, 有X無Y
    if (c0 === c2 && "不無一半自大百千有".indexOf(c0) !== -1) return true;
    if (c0 === "千" && c2 === "萬") return true;
    if (c0 === "萬" && c2 === "千") return true;
    if (c0 === "百" && c2 === "千") return true;
    if (c0 === "有" && c2 === "無") return true;
    if (c0 === "無" && c2 === "不") return true;
    if (c0 === "不" && c2 === "而") return true;
    // Classical literary function characters inside 4-char phrase (之/而/以/於/其/所/如/若/為/非/未/莫)
    if ("之而以於其所".indexOf(c1) !== -1 || "之而以於其所".indexOf(c2) !== -1) {
      // Exclude everyday phrases like "可以", "所以", "之前", "之後", "其實"
      if (sub.indexOf("可以") !== -1 || sub.indexOf("所以") !== -1 || sub.indexOf("之前") !== -1 ||
          sub.indexOf("之後") !== -1 || sub.indexOf("其實") !== -1 || sub.indexOf("而且") !== -1 ||
          sub.indexOf("因為") !== -1 || sub.indexOf("認為") !== -1 || sub.indexOf("以為") !== -1) {
        return false;
      }
      return true;
    }
    return false;
  }

  function readLiteraryIdiom(sub) {
    var parts = [];
    for (var i = 0; i < sub.length; i++) {
      parts.push(lookupSingleChar(sub.charAt(i), true).tl);
    }
    // Standard 2+2 hyphenation for 4-char literary idioms (e.g. put-tsiat put-khàu)
    if (parts.length === 4) {
      return parts[0] + "-" + parts[1] + " " + parts[2] + "-" + parts[3];
    }
    return parts.join("-");
  }

  function capFirst(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function translateSentence(rawText) {
    var text = normInput(rawText);
    if (!text) return { tokens: [], hanzi: "", tailo: "", swaps: [], idiomNotes: [] };

    var tokens = [];
    var swaps = [];
    var idiomNotes = [];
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

      // ASCII / numbers chunk
      if (/[A-Za-z0-9]/.test(ch)) {
        var j = i;
        while (j < n && /[A-Za-z0-9._+-]/.test(text.charAt(j))) j++;
        var chunk = text.slice(i, j);
        tokens.push({ src: chunk, hz: chunk, tl: chunk, kind: "ascii", swapped: false });
        i = j;
        continue;
      }

      // 1) Highest Priority: Idiom / Proverb longest match (length 8 down to 4) — NEVER literal word-by-word!
      var idiomHit = null;
      var idiomSub = "";
      var maxIdiomL = Math.min(8, n - i);
      for (var IL = maxIdiomL; IL >= 4; IL--) {
        var isub = text.slice(i, i + IL);
        var ih = lookupIdiom(isub);
        if (ih) {
          idiomHit = ih;
          idiomSub = isub;
          break;
        }
      }
      if (idiomHit) {
        var isProverb = idiomHit.mode === "proverb";
        tokens.push({
          src: idiomSub,
          hz: idiomHit.hz,
          tl: idiomHit.tl,
          kind: isProverb ? "idiom_proverb" : "idiom_literary",
          swapped: isProverb,
          note: idiomHit.note
        });
        if (!swapSeen["IDIOM:" + idiomSub]) {
          swapSeen["IDIOM:" + idiomSub] = true;
          if (isProverb) {
            idiomNotes.push("🏮 華語成語「" + idiomSub + "」→ 改用道地台語「" + idiomHit.hz + " (" + idiomHit.tl + ")」｜" + idiomHit.note);
          } else {
            idiomNotes.push("📜 成語文讀「" + idiomSub + " (" + idiomHit.tl + ")」｜" + idiomHit.note + "（不拆字白話直譯）");
          }
        }
        i += idiomSub.length;
        continue;
      }

      // 2) Clause-final particle check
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

      // 3) Check unlisted 4-char classical idiom guardrail BEFORE chopping into 1-2 char colloquial swaps!
      if (n - i >= 4) {
        var sub4 = text.slice(i, i + 4);
        var dict4 = lookupDict(sub4);
        if (!dict4 && isLikelyMandarinIdiom(sub4)) {
          var litTl = readLiteraryIdiom(sub4);
          tokens.push({
            src: sub4,
            hz: sub4,
            tl: litTl,
            kind: "idiom_guard",
            swapped: false,
            note: "偵測為四字成語結構，以文讀音保留原詞，避免逐字硬翻"
          });
          if (!swapSeen["GUARD:" + sub4]) {
            swapSeen["GUARD:" + sub4] = true;
            idiomNotes.push("⚠️ 偵測到成語結構「" + sub4 + "」：成語不可字面直翻成台語白話／俚語，已自動採文讀音（" + litTl + "）保留；正式寫作建議改用對應台語俗諺或意譯！");
          }
          i += 4;
          continue;
        }
      }

      // 4) Longest-match dictionary lookup (length 6 down to 1)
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
        var sc = lookupSingleChar(ch, false);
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
      swaps: swaps,
      idiomNotes: idiomNotes
    };
  }

  return {
    translate: translateSentence
  };
})();
