/* Monarch Menswear - Central Product Catalog Database */

const products = [
    // 1. Casual Apparel (休閒服飾)
    {
        id: "casual-1",
        name: "Classic Denim Jacket",
        chn_name: "經典純棉藍染牛仔外套",
        category: "casual",
        category_chn: "休閒服飾",
        price: 3280,
        image: "assets/casual-1.jpg",
        description: "採用高規格 13.5oz 重磅純棉牛仔布料，經多次傳統手工藍染工藝，呈現獨一無二的深邃色澤。經典的三代工裝版型，搭配復古金屬刻紋排扣與雙胸前翻蓋口袋，車線緊密考究。隨著穿著時間的洗禮，將產生專屬於您的獨特貓鬚與色落印記。",
        highlights: [
            "100% 頂級重磅純棉丹寧布",
            "傳統手工多道藍染工藝",
            "經典耐磨三代立體裁減工裝版型",
            "Monarch 訂製雕刻黃銅排扣"
        ],
        specs: {
            "材質": "100% 棉 (Cotton)",
            "版型": "直筒標準版型 (Regular Fit)",
            "洗滌建議": "建議單獨反面冷水手洗，以延緩色落進程",
            "產地": "日本岡山合作工坊"
        }
    },
    {
        id: "casual-2",
        name: "Premium Knit Sweater",
        chn_name: "高質感羊毛混紡針織衫",
        category: "casual",
        category_chn: "休閒服飾",
        price: 2580,
        image: "assets/casual-2.jpg",
        description: "精選優質美麗諾羊毛（Merino Wool）與長纖維棉混紡而成，兼具卓越的保暖度與極致親膚的柔軟手感，絕不刺癢。經典中高圓領設計，領口、袖口及衣襬採用加固羅紋針織，經久穿不易變形。簡約溫潤的色澤，是秋冬季優雅層次穿搭的黃金單品。",
        highlights: [
            "70% 美麗諾羊毛 + 30% 長纖維棉",
            "12針細密針織工藝，保暖且輕盈",
            "雙層加固羅紋圓領與防風袖口",
            "質地豐盈蓬鬆，具有天然抗皺彈性"
        ],
        specs: {
            "材質": "70% 美麗諾羊毛, 30% 棉",
            "版型": "休閒修身版型 (Slim Casual)",
            "洗滌建議": "建議乾洗或使用中性洗劑手洗，平鋪晾乾",
            "產地": "義大利針織工坊"
        }
    },
    {
        id: "casual-3",
        name: "French Linen Shirt",
        chn_name: "法式極簡亞麻休閒襯衫",
        category: "casual",
        category_chn: "休閒服飾",
        price: 1980,
        image: "assets/casual-3.jpg",
        description: "精選法國諾曼第地區的高級長纖維天然亞麻，經水洗工藝處理，帶來透氣、排汗、爽滑的著用體驗。法式簡約一體式門襟設計，搭配高品質天然貝殼扣。微寬鬆的剪裁，散發隨性且不失貴族格調的意式優雅氣息，最適合陽光海岸與日常休閒。",
        highlights: [
            "100% 法國進口諾曼第天然亞麻",
            "特殊成衣水洗工藝，觸感柔軟親膚",
            "天然深海珍貝鈕扣，折射璀璨光澤",
            "高透氣微寬鬆剪裁，炎夏酷暑依舊乾爽"
        ],
        specs: {
            "材質": "100% 亞麻 (Linen)",
            "版型": "落肩休閒版型 (Relaxed Fit)",
            "洗滌建議": "冷水溫和機洗，建議吊掛自然陰乾",
            "產地": "法國原料 / 台灣精品製造"
        }
    },
    {
        id: "casual-4",
        name: "Urban Cargo Pants",
        chn_name: "都市修身多口袋工裝褲",
        category: "casual",
        category_chn: "休閒服飾",
        price: 2280,
        image: "assets/casual-4.jpg",
        description: "打破傳統工裝褲的臃腫版型，採用符合亞洲人體學的 3D 立體修身剪裁，視覺拉長腿部線條。面料採用高密度竹節棉雙股斜紋布，耐磨且具有微彈性。側邊貼合式雙工裝口袋，簡約而不累贅，將軍事硬朗風格與現代都市美學完美融合。",
        highlights: [
            "98% 雙股斜紋竹節棉 + 2% 彈性纖維",
            "3D 立體修身膝蓋褶皺設計，活動自如",
            "隱藏式精緻側邊軍裝口袋，大容量不臃腫",
            "YKK 頂級金屬拉鍊搭配加固金屬鈕扣"
        ],
        specs: {
            "材質": "98% 棉, 2% 氨綸 (Spandex)",
            "版型": "立體修身小腳版型 (Slim-tapered)",
            "洗滌建議": "可正常冷水機洗，與淺色衣物分開洗滌",
            "產地": "越南高端服裝廠"
        }
    },

    // 2. Formal Apparel (正式服飾)
    {
        id: "formal-1",
        name: "Tailored Suit Set",
        chn_name: "炭灰色修身羊毛西裝套裝",
        category: "formal",
        category_chn: "正式服飾",
        price: 12800,
        image: "assets/formal-1.jpg",
        description: "Monarch 標誌性經典正裝系列。採用澳洲頂級 Super 120's 雙股超細純羊毛面料，手感細滑，懸垂感極佳且具備出色的天然抗皺性。傳統半毛芯（Half Canvas）工藝製作，胸挺腰細，肩部立體圓潤。沉穩的深炭灰，是您出席商務會議與正式晚宴的尊榮首選。",
        highlights: [
            "100% 澳洲 Super 120's 頂級超細羊毛",
            "精湛半毛芯工藝，上身挺拔且靈活舒適",
            "經典兩扣單排扣，修身英式平駁領設計",
            "套裝內含立體剪裁西裝外套與修身西褲"
        ],
        specs: {
            "材質": "100% 羊毛 (Wool) / 內襯：100% 賓霸銅氨絲",
            "版型": "英式修身版型 (Tailored Slim Fit)",
            "洗滌建議": "限專業乾洗，平鋪存放，防蟲防潮",
            "產地": "英國薩維爾街合作品牌工坊"
        }
    },
    {
        id: "formal-2",
        name: "Double-Breasted Overcoat",
        chn_name: "奢華雙排扣羊毛呢大衣",
        category: "formal",
        category_chn: "正式服飾",
        price: 9800,
        image: "assets/formal-2.jpg",
        description: "抵禦凜冽寒冬的紳士重裝。選用 850g 重磅羊毛雙面呢面料，添加極致保暖的喀什米爾山羊絨，觸感如嬰兒肌膚般軟糯。經典的六扣雙排扣軍裝版型，挺括大氣。超大戧駁領設計與俐落的手工明線，彰顯頂級大衣的卓爾不群與尊貴氣場。",
        highlights: [
            "90% 精選綿羊毛 + 10% 頂級喀什米爾羊絨",
            "850g 高密度重磅保暖，無畏嚴酷低溫",
            "經典霸氣六扣雙排扣，寬大戧駁領口",
            "手工隱藏線跡縫紉，內部全真絲包邊"
        ],
        specs: {
            "材質": "90% 羊毛, 10% 羊絨 (Cashmere)",
            "版型": "中長款中筒修身版型 (Overcoat Fit)",
            "洗滌建議": "限專業乾洗，不可水洗，避免高溫熨燙",
            "產地": "義大利比耶拉織造工藝"
        }
    },
    {
        id: "formal-3",
        name: "Herringbone Dress Shirt",
        chn_name: "頂級白魚骨紋正裝襯衫",
        category: "formal",
        category_chn: "正式服飾",
        price: 2800,
        image: "assets/formal-3.jpg",
        description: "採用 120 支雙股長絨棉製成，精細的魚骨紋（Herringbone）編織工藝為白襯衫注入奢華層次感。面料經液氨免燙整理，不易起皺，一整天保持紳士的體面與俐落。完美硬挺的半寬角領，無論是搭配領帶還是解開扣子，皆能展現精緻尊貴格調。",
        highlights: [
            "120支超高支數雙股埃及長絨棉",
            "法式優雅魚骨編織紋，面料光澤內斂",
            "先進液氨免燙防皺處理，透氣易保養",
            "領尖內置可拆卸金屬領撐，隨時硬挺立體"
        ],
        specs: {
            "材質": "100% 埃及棉 (Giza Cotton)",
            "版型": "高級正裝修身剪裁 (Dress Slim Fit)",
            "洗滌建議": "溫水機洗，低溫烘乾或吊掛晾乾，易熨燙",
            "產地": "台灣高端定製工坊"
        }
    },
    {
        id: "formal-4",
        name: "Wool Tapered Trousers",
        chn_name: "海軍藍西裝羊毛修身九分褲",
        category: "formal",
        category_chn: "正式服飾",
        price: 3500,
        image: "assets/formal-4.jpg",
        description: "現代紳士正裝美學的精髓。選用輕量化精紡羊毛面料，具有優異的吸濕排汗性與溫度調節功能，四季皆宜。採用符合亞洲人體學的漸縮九分剪裁（Tapered），完美修飾小腿輪廓，下擺微微露出腳踝，無論搭配皮鞋或休閒小白鞋，皆能游刃有餘地切換通勤與日常。",
        highlights: [
            "100% 精紡輕量美麗諾羊毛，防皺耐磨",
            "經典漸縮九分版型，視覺上拉長身材比例",
            "腰部隱藏式防滑矽膠條，牢固鎖住襯衫衣角",
            "前後對稱雙隱藏式口袋，精緻優雅"
        ],
        specs: {
            "材質": "100% 羊毛 / 口袋布：高密度精梳棉",
            "版型": "漸縮九分修身版型 (Tapered Nine-tenths)",
            "洗滌建議": "建議專業乾洗，亦可低溫溫和手洗",
            "產地": "日本合資精工服裝廠"
        }
    },

    // 3. Jewelry (飾品)
    {
        id: "jewelry-1",
        name: "Sterling Silver Ring",
        chn_name: "925純銀立體幾何切面戒指",
        category: "jewelry",
        category_chn: "飾品",
        price: 2200,
        image: "assets/jewelry-1.jpg",
        description: "採用國際標準 925 足銀打造，經過數十道手工鏡面拋光與霧面拉絲冷冽雙重工藝交替處理。獨特的多面立體幾何切角設計，能隨著光線角度的變化折射出低調而深邃的金屬光芒。內圈微弧形人體工學導角設計，確保全天候著用無負擔的極致舒適度。",
        highlights: [
            "標準 925 足銀純手工精密鑄造",
            "鏡面拋光與霧面拉絲雙重高難度對比工藝",
            "硬朗的多面幾何切角設計，富含建築美學",
            "內圈人體工學抗敏感弧面拋光，完美貼合"
        ],
        specs: {
            "材質": "925 足銀 (Sterling Silver)",
            "工藝": "手工切削、拉絲霧面與亮面拋光",
            "寬度": "6.0 mm 厚實指寬",
            "保養建議": "常溫配戴，不戴時放防氧化夾鏈袋，附贈擦銀布"
        }
    },
    {
        id: "jewelry-2",
        name: "Obsidian Bead Bracelet",
        chn_name: "天然雙眼黑曜石串珠手鏈",
        category: "jewelry",
        category_chn: "飾品",
        price: 1850,
        image: "assets/jewelry-2.jpg",
        description: "精選每顆皆具備深邃「雙貓眼」虹彩的頂級天然黑曜石珠，在陽光照射下散發出幽暗神祕的綠紫雙色虹光。中間嵌有一顆 Monarch 定製手工雕刻的 18K 黃金包銀配珠，刻印品牌荊棘王冠徽章。具有避邪擋煞、安定心神與極致奢華的紳士護身佩戴美學。",
        highlights: [
            "10mm 頂級天然雙眼虹彩黑曜石珠",
            "Monarch 專屬定製 18K金包銀手工雕紋配珠",
            "高強度日本彈力絲線編織，堅固不易斷裂",
            "沉穩神祕氣場，完美融入正裝與休閒穿搭"
        ],
        specs: {
            "材質": "天然黑曜石, 18K包金925銀配件",
            "尺寸": "適合手圍 16cm - 18cm (可微調彈力)",
            "珠徑": "10 mm 標準大氣珠徑",
            "保養建議": "避免接觸化學清潔劑，定期用清水沖洗消磁"
        }
    },
    {
        id: "jewelry-3",
        name: "Titanium Pendant Necklace",
        chn_name: "鈦鋼幾何棱角吊墜項鍊",
        category: "jewelry",
        category_chn: "飾品",
        price: 2400,
        image: "assets/jewelry-3.jpg",
        description: "採用高科技航太級 316L 鈦鋼（Titanium Steel）鑄造，具備抗強酸鹼、不褪色、不過敏與極致堅硬耐磨的物理特性。吊墜主體為極簡不對稱立體棱錐造型，邊角鋒利俐落。搭配一條經過高壓氧化的暗黑古銀色細切角古巴鏈，完美詮釋前衛街頭與暗黑工業美學。",
        highlights: [
            "316L 醫療航太級鈦鋼，極致抗敏不褪色",
            "極簡不對稱建築風立體棱錐吊墜",
            "古銀氧化細削面古巴鏈，粗獷中富含精緻",
            "多段可調節延長扣，適配多種領口深度的穿搭"
        ],
        specs: {
            "材質": "316L 鈦鋼 (Titanium Steel)",
            "鏈長": "50 cm + 5 cm 可調節延長鏈",
            "吊墜尺寸": "長 32mm, 寬 8mm",
            "保養建議": "耐用度極高，可配戴淋浴，無需特別保養"
        }
    },

    // 4. Accessories (配件)
    {
        id: "accessories-1",
        name: "Full-Grain Leather Belt",
        chn_name: "義大利手工全粒面真皮皮帶",
        category: "accessories",
        category_chn: "配件",
        price: 2680,
        image: "assets/accessories-1.jpg",
        description: "精選義大利托斯卡尼大區的頂級全粒面（Full-Grain）植鞣牛皮，保留了皮革天然的毛孔與細膩紋理。皮帶厚度達 4.0mm，堅韌耐用，隨著歲月的沈澱，皮革將煥發出溫潤古樸的光澤與深邃的焦糖包漿。搭配手工拋光的實心純銅扣，質感厚實。",
        highlights: [
            "100% 義大利托斯卡尼頂級全粒面植鞣牛皮",
            "4.0mm 紮實單厚皮革切片，拒絕夾層人造革",
            "實心純黃銅一體鑄造針扣，表面手工拉絲處理",
            "皮帶邊緣多次手工打磨塗邊，平滑無瑕疵"
        ],
        specs: {
            "材質": "義大利植鞣牛皮, 實心純銅扣",
            "帶寬": "3.5 cm (經典商務休閒通用帶寬)",
            "帶長": "提供 S/M/L 三種長度，附打孔器",
            "保養建議": "每季定期塗抹貂油或皮革保養乳"
        }
    },
    {
        id: "accessories-2",
        name: "Luxury Chronograph Watch",
        chn_name: "奢華暗黑三眼計時男士手錶",
        category: "accessories",
        category_chn: "配件",
        price: 18500,
        image: "assets/accessories-2.jpg",
        description: "Monarch 高端時計傑作。採用 42mm 精鋼錶殼，經啞光黑真空離子電鍍（PVD）處理，硬朗耐磨。搭載高精度瑞士製石英計時機芯，具備精確到 1/10 秒的三眼計時盤與日期顯示窗。抗刮雙拱藍寶石水晶鏡面，內層塗覆防眩光多層藍膜。經典賽車賽道風格，展現強悍內斂的運動紳士靈魂。",
        highlights: [
            "瑞士高品質石英計時機芯 (Swiss Quartz Movement)",
            "雙拱藍寶石防刮水晶玻璃鏡面 (無懼日常摩擦)",
            "啞光黑 316L 精鋼錶殼與進口頂級油蠟牛皮錶帶",
            "100米 (10 ATM) 深海級生活與浮潛防水等級"
        ],
        specs: {
            "錶徑": "42 mm 大氣錶盤 / 厚度：11.5 mm",
            "錶帶": "22 mm 義大利手工縫製植鞣牛皮帶",
            "機芯": "瑞士 ETA 石英計時機芯",
            "防水": "100 米生活防水，旋入式錶冠加強防護"
        }
    },
    {
        id: "accessories-3",
        name: "Aviator Sunglasses",
        chn_name: "經典飛行員偏光太陽鏡",
        category: "accessories",
        category_chn: "配件",
        price: 4200,
        image: "assets/accessories-3.jpg",
        description: "致敬經典硬漢美學的雙梁飛行員框鏡。鏡架採用極致輕盈且極具彈性的航太β鈦金屬，全重僅 18g，配戴如若無物。配置頂級 9 層奈米偏光（Polarized）高清鏡片，能百分百阻隔強烈反射眩光與有害紫外線，並提升色彩飽和度，是您駕車與戶外休旅的靈魂伴侶。",
        highlights: [
            "航太級超輕量 β-Titanium 鈦金屬雙梁鏡架",
            "9層奈米塗層德國尼龍偏光鏡片 (防眩光、耐刮傷)",
            "UV400 最高等級全面阻絕 UVA/UVB 有害紫外線",
            "真空離子電鍍工藝，防汗液腐蝕，經久不退色"
        ],
        specs: {
            "材質": "β-鈦金屬鏡架 / 尼龍偏光鏡片",
            "重量": "約 18g (羽量級舒適無壓迫)",
            "配件": "隨附真皮手工眼鏡盒、雙面細緻眼鏡布",
            "保養建議": "使用專用眼鏡布擦拭，避免放置高溫烈日車內"
        }
    },

    // 5. Others (其它類)
    {
        id: "others-1",
        name: "Oud Wood Cologne",
        chn_name: "沉香木與香根草沙龍淡香水",
        category: "others",
        category_chn: "其它類",
        price: 4800,
        image: "assets/others-1.jpg",
        description: "一場充滿神秘張力與貴族煙燻感的東方嗅覺饗宴。前調以溫暖香辛的粉紅胡椒與豆蔻破題；中調緩緩釋放出珍罕沉香木（Oud Wood）、花梨木與檀香木的溫潤奶香與深邃木質氣息；後調以略帶大地煙燻的香根草、琥珀與東加豆收尾。深沈、性感且極富修養，代表著閱歷豐富的紳士氣息。",
        highlights: [
            "前調：豆蔻、粉紅胡椒、花梨木",
            "中調：頂級野生沉香木、印度檀香木、香根草",
            "後調：灰琥珀、東加豆、大溪地香草",
            "採用重磅八角厚玻璃香水瓶，黃銅雕刻金屬蓋"
        ],
        specs: {
            "容量": "100 ml - EDP (淡香精沙龍等級)",
            "留香時間": "約 8 小時以上高留香持久度",
            "使用建议": "距離肌膚約 15 公分噴灑於手腕內側、耳後及頸部",
            "產地": "法國香水重鎮格拉斯 (Grasse)"
        }
    },
    {
        id: "others-2",
        name: "Leather Travel Duffle",
        chn_name: "頂級植鞣真皮旅行手提包",
        category: "others",
        category_chn: "其它類",
        price: 7500,
        image: "assets/others-2.jpg",
        description: "專為週末商務差旅與輕旅行設計的重磅手提行囊。選用厚實飽滿的義大利手感油蠟植鞣牛皮，保留天然牛皮粗獷美麗的紋路。大容量主袋設計，內部設有專屬防震筆電隔層與多個收納拉鍊袋。兩側黃銅五金搭扣可自由調節包袋容量，提把處粗線手工馬鞍縫加固，可承重達 25 公斤。",
        highlights: [
            "嚴選厚達 2.0mm 義大利進口重磅油蠟植鞣牛皮",
            "頂級實心純黃銅重型拉鍊與活動式粗銅鉤扣",
            "底座增設5顆防磨黃銅鉚釘腳座，防潮防污損",
            "超大容量內置 15.6吋防震電腦袋與拉鍊暗袋"
        ],
        specs: {
            "材質": "頂級油蠟植鞣牛皮 / 內襯：超高密度防刮帆布",
            "尺寸": "長 52cm, 寬 24cm, 高 30cm (符合國際登機尺寸)",
            "承重": "可安全承重達 25 kg",
            "保養建議": "避免暴雨淋濕，定期擦拭透明皮革保養蠟"
        }
    }
];
