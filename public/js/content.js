/* =====================================================================
   WICKED BAR · Soi 6 Pattaya — TOUT LE CONTENU DU SITE EST ICI
   Tu changes un texte, un horaire, une photo, un event : c'est dans ce fichier.
   ===================================================================== */
window.WICKED = {

  /* ---------- INFOS DU BAR ---------- */
  info: {
    todo: false,
    hoursTodo: false,                  // horaires des flyers : tous les jours 16:00 – 02:00
    open: "16:00",
    close: "02:00",
    address: "WVRP+XCV, Soi 6, Muang Pattaya, Bang Lamung, Chon Buri 20150",
    mapQuery: "WVRP+XCV Pattaya",
    mapUrl: "",                        // vide = recherche Google Maps « Wicked Bar Soi 6 Pattaya »
    mapEmbed: "",                      // vide = carte Google Maps de la même recherche (coller ici le lien « Intégrer une carte » pour l'épingle exacte)
    live: "https://www.youtube.com/@WBS6LivePattaya",
    support: "https://wickedsoi6.wickedgroup.tips/",
    socials: [
      { name: "Facebook",  icon: "fb", url: "https://www.facebook.com/WickedBarPattayaSoi6" },
      { name: "Instagram", icon: "ig", url: "https://www.instagram.com/wickedbarpattayasoi6/" },
      { name: "YouTube",   icon: "yt", url: "https://www.youtube.com/@WBS6LivePattaya" },
      { name: "TikTok",    icon: "tt", url: "https://www.tiktok.com/@wickedpattayasoi6" },
      { name: "X",         icon: "x",  url: "https://x.com/WickedBarSoi6" }
    ]
  },

  logo: "assets/logo/logo-wicked.webp",     // logo 3D chrome (bas de page)
  logoFlat: "assets/logo/logo-flat.webp",   // logo plat vert néon (intro + haut de page)

  /* ---------- VIDÉO DU HAUT ----------
     video = la fille au bikini orange (boucle), poster = première image (s'affiche pendant le chargement).
     focus = le point de la vidéo qui reste toujours visible (x% y%), ici son visage. */
  hero: {
    video: "assets/video/wicked-girl.mp4",
    poster: "assets/video/wicked-girl-poster.webp",
    image: "assets/video/wicked-girl-poster.webp",
    focus: "50% 30%"
  },

  /* fond de l'intro (image floutée et sombre derrière le logo) */
  introImage: "assets/video/wicked-intro-poster.webp",
  introVideo: "assets/video/wicked-intro.mp4",

  /* ---------- SON ----------
     sfx = petits bruits de bar dans les menus (fichiers dans assets/audio/sfx/) */
  sound: {
    music: "assets/audio/wicked.mp3",
    musicVolume: .85,
    sfx: true,
    sfxVolume: .8
  },

  /* ---------- LES FILLES ---------- */
  girls: Array.from({ length: 16 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return { src: `assets/girls/girl-${n}.webp`, thumb: `assets/girls/girl-${n}-s.webp`, name: "" };
  }),

  /* vidéos de la galerie (après les photos, sans son : la musique du site joue) */
  videos: [
    { video: "assets/gallery/video-01.mp4", thumb: "assets/gallery/video-01-s.webp" },
    { video: "assets/gallery/video-02.mp4", thumb: "assets/gallery/video-02-s.webp" },
    { video: "assets/gallery/video-03.mp4", thumb: "assets/gallery/video-03-s.webp" },
    { video: "assets/gallery/video-04.mp4", thumb: "assets/gallery/video-04-s.webp" },
    { video: "assets/gallery/video-05.mp4", thumb: "assets/gallery/video-05-s.webp" },
    { video: "assets/gallery/video-06.mp4", thumb: "assets/gallery/video-06-s.webp" },
    { video: "assets/gallery/video-07.mp4", thumb: "assets/gallery/video-07-s.webp" },
    { video: "assets/gallery/video-08.mp4", thumb: "assets/gallery/video-08-s.webp" },
    { video: "assets/gallery/video-09.mp4", thumb: "assets/gallery/video-09-s.webp" }
  ],

  /* ---------- BOUTONS DU HAUT : MENU + RECRUTEMENT ----------
     menu : une image par langue (en, th, ko, ja, zh). Langue manquante = image anglaise.
     Vide = bouton caché. */
  /* Menu des boissons traduit selon la langue du site. Ligne = [nom, prix THB] ; nom simple = marque, { en, ko, ja, zh, th } = traduit. */
  drinkMenu: [{"cat": {"en": "Spirits", "ko": "주류", "ja": "スピリッツ", "zh": "烈酒", "th": "สุรา"}, "items": [["Absolut Vodka", 165], ["Kulov Vodka", 135], ["Grey Goose Vodka", 220], ["Smirnoff Vodka", 165], [{"en": "House vodka", "ko": "하우스 보드카", "ja": "ハウスウォッカ", "zh": "店家伏特加", "th": "วอดก้าเฮาส์"}, 135], ["Jack Daniel's", 165], ["Jim Beam", 140], ["Jameson", 155], ["Southern Comfort", 155], ["Captain Morgan Dark", 140], ["Captain Morgan Gold", 160], ["Malibu Rum", 130], ["Bacardi Rum", 140], ["Gordon's Gin", 155], ["Gilbey's Gin", 135], ["Bombay Gin", 170], ["Jägermeister", 155], ["Fireball", 160], ["Black Label", 180], ["Red Label", 140], ["J&B Whiskey", 135], ["Chivas", 160], ["Hennessy VSOP", 300], ["Havana Club", 160], ["Canadian Club", 160], ["Campari", 140], ["Cointreau", 150], ["Amaretto", 135], ["SangSom", 90], ["Baileys", 150], ["Kahlúa", 150], ["Patrón Tequila", 240], ["Sierra Tequila", 150], ["Tequila Rose", 140], [{"en": "House tequila", "ko": "하우스 데킬라", "ja": "ハウステキーラ", "zh": "店家龙舌兰", "th": "เตกีล่าเฮาส์"}, 150], ["Blend 285", 90], ["Blue Curaçao", 150], ["Regency", 160], ["Bundaberg", 160], [{"en": "Sambuca white", "ko": "삼부카 화이트", "ja": "サンブーカ ホワイト", "zh": "白杉布卡", "th": "ซัมบูกา ไวท์"}, 140], [{"en": "Peppermint", "ko": "페퍼민트", "ja": "ペパーミント", "zh": "薄荷酒", "th": "เปปเปอร์มินต์"}, 150], ["B52", 160], ["Black Russian", 200], ["White Russian", 240], ["Jägerbomb", 165], [{"en": "Soju", "ko": "소주", "ja": "焼酎（ソジュ）", "zh": "烧酒", "th": "โซจู"}, 120]]}, {"cat": {"en": "Beers", "ko": "맥주", "ja": "ビール", "zh": "啤酒", "th": "เบียร์"}, "items": [["Chang", 105], ["Leo", 105], ["Singha", 105], ["San Miguel Light", 120], ["San Miguel Zero", 120], ["Heineken", 120], ["Heineken Zero", 120], ["Tiger", 105], ["My Beer", 105], ["Thatchers Gold", 250], ["Smirnoff Ice", 135], ["SPY", 115]]}, {"cat": {"en": "Lady drinks", "ko": "레이디 드링크", "ja": "レディドリンク", "zh": "女士饮品", "th": "เลดี้ดริ้งก์"}, "items": [[{"en": "Lady drink", "ko": "레이디 드링크", "ja": "レディドリンク", "zh": "女士饮品", "th": "เลดี้ดริ้งก์"}, 195], ["Lady Blowjob", 220], [{"en": "Top shelf / cocktail", "ko": "탑 셸프 / 칵테일", "ja": "トップシェルフ / カクテル", "zh": "顶级酒 / 鸡尾酒", "th": "ท็อปเชลฟ์ / ค็อกเทล"}, 220]]}, {"cat": {"en": "Soft drinks", "ko": "소프트드링크", "ja": "ソフトドリンク", "zh": "软饮", "th": "ซอฟต์ดริ้งก์"}, "items": [["Coke", 85], ["Coke Light", 85], ["Coke Zero", 85], ["Sprite", 85], [{"en": "Ginger ale", "ko": "진저에일", "ja": "ジンジャーエール", "zh": "姜汁汽水", "th": "จินเจอร์เอล"}, 85], [{"en": "Schweppes lemon", "ko": "슈웹스 레몬", "ja": "シュウェップス レモン", "zh": "怡泉柠檬", "th": "ชเวปส์ เลมอน"}, 85], [{"en": "Orange juice", "ko": "오렌지 주스", "ja": "オレンジジュース", "zh": "橙汁", "th": "น้ำส้ม"}, 85], [{"en": "Apple juice", "ko": "사과 주스", "ja": "アップルジュース", "zh": "苹果汁", "th": "น้ำแอปเปิ้ล"}, 85], [{"en": "Cranberry juice", "ko": "크랜베리 주스", "ja": "クランベリージュース", "zh": "蔓越莓汁", "th": "น้ำแครนเบอร์รี่"}, 85], [{"en": "Pineapple juice", "ko": "파인애플 주스", "ja": "パイナップルジュース", "zh": "菠萝汁", "th": "น้ำสับปะรด"}, 85], [{"en": "Soda", "ko": "소다", "ja": "ソーダ", "zh": "苏打水", "th": "โซดา"}, 85], [{"en": "Tonic", "ko": "토닉", "ja": "トニック", "zh": "汤力水", "th": "โทนิค"}, 85], [{"en": "Water", "ko": "물", "ja": "お水", "zh": "水", "th": "น้ำเปล่า"}, 85], ["Red Bull", 85], ["Red Bull Original", 125]]}],
  jobFlyer: "assets/img/recrutement.webp",   // flyer qui s'ouvre avec « สมัครงานร่วมทีมกับเรา »

  /* ---------- EVENTS ----------
     date = le jour de la soirée (AAAA-MM-JJ, heure de Bangkok).
     Une soirée passée disparaît toute seule le lendemain à la fermeture. */
  events: [
    { date: "2026-12-16", from: "16:00", to: "02:00", name: "Pond", kind: "birthday",
      img: "assets/events/pond-birthday-wed-16-dec.webp", thumb: "assets/events/pond-birthday-wed-16-dec-s.webp" },
    { date: "2026-12-19", from: "16:00", to: "02:00", name: "AJ", kind: "birthday",
      img: "assets/events/aj-birthday-sat-19-dec.webp", thumb: "assets/events/aj-birthday-sat-19-dec-s.webp" },
    { date: "2026-12-24", from: "16:00", to: "02:00", name: "Eye", kind: "birthday",
      img: "assets/events/eye-birthday-thu-24-dec.webp", thumb: "assets/events/eye-birthday-thu-24-dec-s.webp" },
    { date: "2026-12-25", from: "16:00", to: "02:00", title: "Christmas Party", kind: "party",
      img: "assets/events/christmas-fri-25-dec.webp", thumb: "assets/events/christmas-fri-25-dec-s.webp" },
    { date: "2026-12-31", from: "16:00", to: "02:00", title: "New Year's Eve Party", kind: "party",
      img: "assets/events/new-year-thu-31-dec.webp", thumb: "assets/events/new-year-thu-31-dec-s.webp" }
  ],

  /* ---------- PARTY STARTER PACK (prix en THB) ---------- */
  barBg: "assets/img/bar-bg.webp",
  pack: [
    { name: "Lady Shot Rack", price: "1,170", img: "assets/pack/lady-shot-rack.webp", thumb: "assets/pack/lady-shot-rack-s.webp" },
    { name: "Heart Rack",     price: "2,340", img: "assets/pack/heart-rack.webp",     thumb: "assets/pack/heart-rack-s.webp" },
    { name: "VIP Rack",       price: "4,680", img: "assets/pack/vip-rack.webp",       thumb: "assets/pack/vip-rack-s.webp", hot: true },
    { name: "36 Shot Spiral Tower", price: "7,020", img: "assets/pack/spiral-tower.webp", thumb: "assets/pack/spiral-tower-s.webp" },
    { name: "Shot Tower",     price: "11,700", img: "assets/pack/shot-tower.webp",    thumb: "assets/pack/shot-tower-s.webp", top: true },
    { name: "Newbie Meet Up", when: "newbieWhen", img: "assets/pack/newbie-meetup.webp", thumb: "assets/pack/newbie-meetup-s.webp" }
  ],

  /* ---------- TEXTES (EN / KO / JA / ZH / TH) ----------
     *mot* = mot en vert néon */
  text: {
    en: {
      menuBtn: "Menu", menuTitle: "Drink menu", menuNote: "Prices in THB", jobBtn: "สมัครงานร่วมทีมกับเรา",
      introLine: "Soi 6 · Pattaya · 20+", enter: "Let's party", skip: "Skip", sound: "Sound",
      navBar: "The Bar", navEvents: "Events", navGirls: "Girls", navLive: "Live", navFind: "Find us",
      live: "LIVE", support: "Support the girls", supportShort: "Support",
      openNow: "Open", closedNow: "Closed", opensAt: "opens", closesAt: "until", thaiTime: "Thai time",
      tagline: "Soi 6 *madness* starts here.",
      heroSub: "Loud music, cold drinks, crazy nights and the wildest girls on Soi 6. Come in, get wicked.",
      ctaGirls: "Meet the girls", ctaEvents: "Next party",
      next: "Next party",
      barKicker: "The Bar", barTitle: "Hot girls. *Loud* nights.",
      barLines: ["Wicked girls love to party. They drink, they dance, they laugh loud, and trust us, nobody here is shy.",
                 "Green neon, big bass, cold drinks and shots on the table. Sit down with the hottest crew on Soi 6 and let the night go crazy."],
      pack: "Party starter pack",
      legendBtn: "Party like a legend", packSub: "Racks, towers and shots to share with the girls. Pick your weapon.", newbieWhen: "Every Tuesday · 19:30", packHot: "Most wanted", packTop: "Legend", packHow: "How it works",
      steps: [["Grab a seat", "The girls come say hi."], ["Order a drink", "And one for her too."], ["Drink with the girls", "Cheers, shots, games, laughs."], ["Get wicked", "Everyone's tipsy, everyone's happy."]],
      hours: "Hours", age: "20+ only", idTxt: "Bring your ID", everyday: "Every day",
      eventsKicker: "Events", eventsTitle: "Party *nights*.", eventsSub: "Birthdays, crazy nights and special parties. Tap a flyer to see it big.",
      birthday: "'s Birthday Party", tonight: "Tonight", tomorrow: "Tomorrow", inDays: "In {n} days", noEvents: "New parties coming soon. Follow us to know first.",
      girlsKicker: "The Girls", girlsTitle: "The *wicked* crew.", girlsSub: "Real girls, real photos, on Soi 6. Tap a photo to see it big.",
      liveKicker: "Live", liveTitle: "Watch us *live*.", liveSub: "The party streams live from the bar. Watch, say hi in the chat, and show the girls some love.",
      liveCard: "Wicked live on YouTube", liveCta: "Watch live",
      supportCard: "Support the girls", supportTxt: "Send the girls a tip, even from home. 100% for them.", supportCta: "Send a tip",
      findKicker: "Find us", findTitle: "See you on *Soi 6*.", address: "Address", openMaps: "Open in Google Maps",
      follow: "Follow the madness", tbc: "to confirm", footer: "Drink responsibly · 20+ only · Soi 6, Pattaya"
    },
    ko: {
      menuBtn: "메뉴", menuTitle: "드링크 메뉴", menuNote: "가격 단위: 바트(THB)", jobBtn: "สมัครงานร่วมทีมกับเรา",
      introLine: "소이 6 · 파타야 · 20+", enter: "파티 시작", skip: "건너뛰기", sound: "사운드",
      navBar: "바", navEvents: "이벤트", navGirls: "걸즈", navLive: "라이브", navFind: "오시는 길",
      live: "LIVE", support: "걸즈 응원하기", supportShort: "응원",
      openNow: "영업 중", closedNow: "영업 종료", opensAt: "오픈", closesAt: "까지", thaiTime: "태국 시간",
      tagline: "소이 6 *광란*은 여기서 시작.",
      heroSub: "큰 음악, 시원한 술, 미친 밤, 그리고 소이 6에서 가장 화끈한 걸즈. 들어와서 즐기세요.",
      ctaGirls: "걸즈 보기", ctaEvents: "다음 파티",
      next: "다음 파티",
      barKicker: "바", barTitle: "핫한 걸즈. *시끄러운* 밤.",
      barLines: ["위키드 걸즈는 파티를 사랑해요. 마시고, 춤추고, 크게 웃고, 수줍음 따위는 없어요.",
                 "그린 네온, 묵직한 베이스, 시원한 술과 테이블 위 샷. 소이 6에서 가장 핫한 크루와 함께 밤을 미치게 만드세요."],
      pack: "파티 스타터 팩",
      legendBtn: "레전드처럼 파티하기", packSub: "걸즈와 나눠 마실 랙, 타워, 샷. 무기를 골라요.", newbieWhen: "매주 화요일 · 19:30", packHot: "인기 최고", packTop: "레전드", packHow: "이용 방법",
      steps: [["자리에 앉기", "걸즈가 먼저 인사하러 와요."], ["한 잔 주문", "그녀 것도 한 잔."], ["걸즈와 함께 마시기", "건배, 샷, 게임, 웃음."], ["위키드하게", "모두 취하고, 모두 행복해요."]],
      hours: "영업시간", age: "20세 이상", idTxt: "신분증 지참", everyday: "매일",
      eventsKicker: "이벤트", eventsTitle: "파티 *나이트*.", eventsSub: "생일 파티, 미친 밤, 스페셜 파티. 플라이어를 누르면 크게 보여요.",
      birthday: " 생일 파티", tonight: "오늘 밤", tomorrow: "내일", inDays: "{n}일 후", noEvents: "새 파티가 곧 열려요. 팔로우하고 먼저 알아보세요.",
      girlsKicker: "걸즈", girlsTitle: "*위키드* 크루.", girlsSub: "진짜 걸즈, 진짜 사진, 소이 6에서. 사진을 누르면 크게 보여요.",
      liveKicker: "라이브", liveTitle: "*라이브*로 보기.", liveSub: "바에서 파티를 생중계해요. 보고, 채팅으로 인사하고, 걸즈에게 사랑을 보내주세요.",
      liveCard: "유튜브 위키드 라이브", liveCta: "라이브 보기",
      supportCard: "걸즈 응원하기", supportTxt: "집에서도 걸즈에게 팁을 보낼 수 있어요. 100% 걸즈에게.", supportCta: "팁 보내기",
      findKicker: "오시는 길", findTitle: "*소이 6*에서 만나요.", address: "주소", openMaps: "Google 지도에서 열기",
      follow: "광란 팔로우", tbc: "확인 중", footer: "적당히 마셔요 · 20세 이상 · 파타야 소이 6"
    },
    ja: {
      menuBtn: "メニュー", menuTitle: "ドリンクメニュー", menuNote: "価格はタイバーツ（THB）", jobBtn: "สมัครงานร่วมทีมกับเรา",
      introLine: "ソイ6 · パタヤ · 20+", enter: "パーティーへ", skip: "スキップ", sound: "サウンド",
      navBar: "バー", navEvents: "イベント", navGirls: "ガールズ", navLive: "ライブ", navFind: "アクセス",
      live: "LIVE", support: "ガールズを応援", supportShort: "応援",
      openNow: "営業中", closedNow: "営業終了", opensAt: "開店", closesAt: "まで", thaiTime: "タイ時間",
      tagline: "ソイ6の*マッドネス*はここから。",
      heroSub: "大音量の音楽、冷えたドリンク、クレイジーな夜、そしてソイ6でいちばんワイルドな女の子たち。入って、ウィキッドに楽しもう。",
      ctaGirls: "ガールズを見る", ctaEvents: "次のパーティー",
      next: "次のパーティー",
      barKicker: "バー", barTitle: "ホットな女の子。*爆音*の夜。",
      barLines: ["ウィキッドの女の子はパーティーが大好き。飲んで、踊って、大笑い。シャイな子なんていない。",
                 "グリーンのネオン、重低音、冷えたドリンク、テーブルにはショット。ソイ6でいちばんホットなクルーと、夜をクレイジーに。"],
      pack: "パーティー・スターターパック",
      legendBtn: "レジェンドみたいに騒ごう", packSub: "女の子とシェアするラック、タワー、ショット。武器を選んで。", newbieWhen: "毎週火曜 · 19:30", packHot: "一番人気", packTop: "レジェンド", packHow: "楽しみ方",
      steps: [["席に座る", "女の子があいさつに来るよ。"], ["ドリンクを頼む", "彼女の分もね。"], ["女の子と飲む", "乾杯、ショット、ゲーム、笑い。"], ["ウィキッドになる", "みんなほろ酔い、みんなハッピー。"]],
      hours: "営業時間", age: "20歳以上", idTxt: "身分証をお持ちください", everyday: "毎日",
      eventsKicker: "イベント", eventsTitle: "パーティー*ナイト*。", eventsSub: "バースデー、クレイジーな夜、スペシャルパーティー。フライヤーをタップで大きく表示。",
      birthday: "のバースデーパーティー", tonight: "今夜", tomorrow: "明日", inDays: "あと{n}日", noEvents: "新しいパーティーをまもなく発表。フォローして最初に知ろう。",
      girlsKicker: "ガールズ", girlsTitle: "*ウィキッド*クルー。", girlsSub: "本物の女の子、本物の写真、ソイ6で撮影。タップで大きく表示。",
      liveKicker: "ライブ", liveTitle: "*ライブ*で見る。", liveSub: "バーからパーティーを生配信。見て、チャットであいさつして、女の子たちを応援しよう。",
      liveCard: "YouTubeでウィキッドLIVE", liveCta: "ライブを見る",
      supportCard: "ガールズを応援", supportTxt: "家からでも女の子たちにチップを送れます。100%本人へ。", supportCta: "チップを送る",
      findKicker: "アクセス", findTitle: "*ソイ6*で会おう。", address: "住所", openMaps: "Googleマップで開く",
      follow: "マッドネスをフォロー", tbc: "確認中", footer: "お酒はほどほどに · 20歳以上 · パタヤ ソイ6"
    },
    zh: {
      menuBtn: "菜单", menuTitle: "酒水单", menuNote: "价格单位：泰铢（THB）", jobBtn: "สมัครงานร่วมทีมกับเรา",
      introLine: "Soi 6 · 芭提雅 · 20+", enter: "开始派对", skip: "跳过", sound: "声音",
      navBar: "酒吧", navEvents: "活动", navGirls: "美女", navLive: "直播", navFind: "位置",
      live: "直播", support: "支持美女们", supportShort: "支持",
      openNow: "营业中", closedNow: "已打烊", opensAt: "开门", closesAt: "营业至", thaiTime: "泰国时间",
      tagline: "Soi 6 的*疯狂*从这里开始。",
      heroSub: "大声的音乐、冰爽的饮品、疯狂的夜晚，还有 Soi 6 最狂野的美女。进来吧，一起嗨。",
      ctaGirls: "看看美女", ctaEvents: "下一场派对",
      next: "下一场派对",
      barKicker: "酒吧", barTitle: "火辣美女，*炸裂*之夜。",
      barLines: ["Wicked 的美女们超爱派对。喝酒、跳舞、放声大笑，这里没人害羞。",
                 "绿色霓虹、重低音、冰爽饮品，桌上摆满 shot。和 Soi 6 最火辣的一群人一起，让夜晚疯起来。"],
      pack: "派对入门套餐",
      legendBtn: "像传奇一样狂欢", packSub: "和美女分享的酒架、酒塔和shot。选你的武器。", newbieWhen: "每周二 · 19:30", packHot: "最受欢迎", packTop: "传奇", packHow: "玩法",
      steps: [["找个座位", "美女会过来打招呼。"], ["点一杯", "也给她来一杯。"], ["和美女一起喝", "干杯、shot、游戏、欢笑。"], ["一起疯", "大家都微醺，大家都开心。"]],
      hours: "营业时间", age: "仅限 20 岁以上", idTxt: "请携带身份证件", everyday: "每天",
      eventsKicker: "活动", eventsTitle: "派对*之夜*。", eventsSub: "生日派对、疯狂之夜和特别派对。点击海报查看大图。",
      birthday: "的生日派对", tonight: "今晚", tomorrow: "明天", inDays: "{n} 天后", noEvents: "新派对即将公布。关注我们第一时间知道。",
      girlsKicker: "美女", girlsTitle: "*Wicked* 美女团。", girlsSub: "真实的美女，真实的照片，就在 Soi 6。点击照片查看大图。",
      liveKicker: "直播", liveTitle: "看我们*直播*。", liveSub: "派对从酒吧现场直播。来看，在聊天里打招呼，给美女们一点爱。",
      liveCard: "YouTube 上的 Wicked 直播", liveCta: "看直播",
      supportCard: "支持美女们", supportTxt: "在家也能给美女们打赏小费。100% 归她们。", supportCta: "打赏小费",
      findKicker: "位置", findTitle: "*Soi 6* 见。", address: "地址", openMaps: "在 Google 地图中打开",
      follow: "关注我们", tbc: "待确认", footer: "理性饮酒 · 仅限 20 岁以上 · 芭提雅 Soi 6"
    },
    th: {
      menuBtn: "เมนู", menuTitle: "เมนูเครื่องดื่ม", menuNote: "ราคาเป็นบาท (THB)", jobBtn: "สมัครงานร่วมทีมกับเรา",
      introLine: "ซอย 6 · พัทยา · 20+", enter: "ไปปาร์ตี้กัน", skip: "ข้าม", sound: "เสียง",
      navBar: "บาร์", navEvents: "อีเวนต์", navGirls: "สาวๆ", navLive: "ไลฟ์", navFind: "แผนที่",
      live: "LIVE", support: "สนับสนุนสาวๆ", supportShort: "สนับสนุน",
      openNow: "เปิดอยู่", closedNow: "ปิดแล้ว", opensAt: "เปิด", closesAt: "ถึง", thaiTime: "เวลาไทย",
      tagline: "ความ*มันส์*ของซอย 6 เริ่มที่นี่",
      heroSub: "เพลงดัง เครื่องดื่มเย็นๆ คืนสุดเหวี่ยง และสาวๆ ที่แซ่บที่สุดในซอย 6 เข้ามาแล้วมันส์ไปด้วยกัน",
      ctaGirls: "ดูสาวๆ", ctaEvents: "ปาร์ตี้ถัดไป",
      next: "ปาร์ตี้ถัดไป",
      barKicker: "บาร์", barTitle: "สาวแซ่บ คืน*มันส์*",
      barLines: ["สาวๆ Wicked รักปาร์ตี้ ดื่ม เต้น หัวเราะดังๆ ไม่มีใครเขินอายที่นี่",
                 "นีออนสีเขียว เบสหนักๆ เครื่องดื่มเย็นเจี๊ยบ ช็อตเต็มโต๊ะ มาสนุกกับแก๊งที่แซ่บที่สุดในซอย 6 แล้วปล่อยให้คืนนี้บ้าไปเลย"],
      pack: "ชุดเริ่มปาร์ตี้",
      legendBtn: "ปาร์ตี้ให้สุดแบบตำนาน", packSub: "แร็ค ทาวเวอร์ และช็อต แชร์กับสาวๆ เลือกอาวุธของคุณ", newbieWhen: "ทุกวันอังคาร · 19:30", packHot: "ขายดีสุด", packTop: "ตำนาน", packHow: "วิธีเล่น",
      steps: [["หาที่นั่ง", "สาวๆ จะมาทักเอง"], ["สั่งเครื่องดื่ม", "แล้วเลี้ยงเธอด้วยสักแก้ว"], ["ดื่มกับสาวๆ", "ชนแก้ว ช็อต เกม เสียงหัวเราะ"], ["มาให้สุด", "ทุกคนกรึ่มๆ ทุกคนแฮปปี้"]],
      hours: "เวลาเปิด", age: "20 ปีขึ้นไป", idTxt: "กรุณาพกบัตรประชาชน", everyday: "ทุกวัน",
      eventsKicker: "อีเวนต์", eventsTitle: "ปาร์ตี้*ไนท์*", eventsSub: "ปาร์ตี้วันเกิด คืนสุดมันส์ และปาร์ตี้พิเศษ แตะใบปลิวเพื่อดูภาพใหญ่",
      birthday: " ปาร์ตี้วันเกิด", tonight: "คืนนี้", tomorrow: "พรุ่งนี้", inDays: "อีก {n} วัน", noEvents: "ปาร์ตี้ใหม่เร็วๆ นี้ ติดตามเราเพื่อรู้ก่อนใคร",
      girlsKicker: "สาวๆ", girlsTitle: "แก๊ง*วิคเค็ด*", girlsSub: "สาวจริง รูปจริง ที่ซอย 6 แตะรูปเพื่อดูภาพใหญ่",
      liveKicker: "ไลฟ์", liveTitle: "ดู*ไลฟ์*สด", liveSub: "ไลฟ์สดปาร์ตี้จากในบาร์ เข้ามาดู ทักทายในแชท และส่งกำลังใจให้สาวๆ",
      liveCard: "Wicked ไลฟ์บน YouTube", liveCta: "ดูไลฟ์",
      supportCard: "สนับสนุนสาวๆ", supportTxt: "ส่งทิปให้สาวๆ ได้แม้อยู่บ้าน 100% ถึงมือเธอ", supportCta: "ส่งทิป",
      findKicker: "แผนที่", findTitle: "เจอกันที่*ซอย 6*", address: "ที่อยู่", openMaps: "เปิดใน Google Maps",
      follow: "ติดตามความมันส์", tbc: "รอยืนยัน", footer: "ดื่มอย่างรับผิดชอบ · 20 ปีขึ้นไป · ซอย 6 พัทยา"
    }
  }
};
