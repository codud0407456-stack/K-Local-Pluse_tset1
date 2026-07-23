// K-Local Pulse Mock Data with Visitor Credentials Flags

const MOCK_EVENTS = [
  {
    id: 1,
    city: "seoul",
    category: "popup",
    category_names: {
      ko: "팝업스토어", en: "Popup Store", ja: "ポップアップストア", zh: "快闪店", es: "Tienda Pop-up", vi: "Cửa hàng Pop-up"
    },
    title_ko: "성수 라면 도서관 팝업",
    title: {
      en: "Seongsu Ramen Library Popup",
      ja: "聖水ラーメン図書館ポップアップ",
      zh: "圣水拉面图书馆快闪店",
      es: "Pop-up Biblioteca de Ramen Seongsu",
      vi: "Cửa hàng Pop-up Thư viện Ramen Seongsu"
    },
    location_ko: "서울시 성동구 성수이로 20길 12 (성수역 3번 출구 도보 5분)",
    location: {
      en: "12, Seongsui-ro 20-gil, Seongdong-gu (Near Seongsu Stn)",
      ja: "城東区聖水二路20街12 (聖水駅付近)",
      zh: "城东区圣水二路20街12 (圣水站附近)",
      es: "12, Seongsui-ro 20-gil, Seongdong-gu (Cerca de Seongsu Stn)",
      vi: "12, Seongsui-ro 20-gil, Seongdong-gu (Gần ga Seongsu)"
    },
    coords: { lat: 37.5443, lng: 127.0567 }, // Subway Cluster: Seongsu
    nearest_subway: "Seongsu Station (Line 2)",
    description_ko: "한국인들이 가장 사랑하는 한정판 라면들과 커스텀 라면 조리기를 체험해볼 수 있는 특별 팝업스토어입니다. 현장에서 즉석 라면을 끓여 드세요.",
    description: {
      en: "Experience limited-edition Korean ramens and custom cookers. Make your own ramen recipe and cook it on the spot.",
      ja: "韓国人に最も愛されている限定版ラーメンとカスタム調理器を体験。自分だけのレシピを作り、その場で調理します。",
      zh: "体验韩国人最爱的限量版拉面和定制烹饪器。制作您自己的拉面食谱并当场烹饪。",
      es: "Experimenta los ramens coreanos de edición limitada y cocinas personalizadas. Haz tu propia receta y cocínala.",
      vi: "Trải nghiệm các loại ramen phiên bản giới hạn của Hàn Quốc và máy nấu tự chọn. Tự làm công thức riêng và nấu ngay."
    },
    flags: {
      requires_kphone: false,
      tax_free_supported: true,
      email_waitlist_supported: true
    },
    dates: "2026.07.01 ~ 2026.07.25",
    closing_hour: 20,
    likes: 1420,
    gradient: "linear-gradient(135deg, #FF3E6C 0%, #FF8E53 100%)",
    icon: "fa-bowl-food"
  },
  {
    id: 2,
    city: "seoul",
    category: "idol_cafe",
    category_names: {
      ko: "아이돌 카페", en: "Idol Cafe", ja: "アイドルカフェ", zh: "偶像咖啡馆", es: "Café de Ídolos", vi: "Quán cà phê Thần tượng"
    },
    title_ko: "홍대 K-Pop 스타 생일 기념 카페",
    title: {
      en: "Hongdae K-Pop Star Birthday Cafe",
      ja: "弘大K-POPスターセンイルカフェ",
      zh: "弘大 K-Pop 明星生日咖啡馆",
      es: "Café de Cumpleaños de Estrella K-Pop en Hongdae",
      vi: "Quán cà phê sinh nhật sao K-Pop Hongdae"
    },
    location_ko: "서울시 마포구 와우산로 29길 15 (홍대입구역 8번 출구)",
    location: {
      en: "15, Wausan-ro 29-gil, Mapo-gu (Near Hongik Univ. Stn)",
      ja: "麻浦区臥牛山路29街15 (弘大入口駅付近)",
      zh: "麻浦区卧牛山路29街15 (弘大入口站附近)",
      es: "15, Wausan-ro 29-gil, Mapo-gu (Cerca de Hongik Univ. Stn)",
      vi: "15, Wausan-ro 29-gil, Mapo-gu (Gần Ga ĐH Hongik)"
    },
    coords: { lat: 37.5562, lng: 126.9255 }, // Subway Cluster: Hongdae
    nearest_subway: "Hongik Univ. Station (Line 2)",
    description_ko: "전 세계 팬들이 모이는 특별한 생일 이벤트 카페입니다. 컵홀더, 한정판 포토카드 등 특별 굿즈를 제공합니다. 웨이팅은 현장에서 이메일로 등록 가능합니다.",
    description: {
      en: "A special birthday event cafe where global fans gather. Special goods like cup holders and photocards are provided.",
      ja: "世界中のファンが集まる特別な誕生日イベントカフェ。カップホルダーやフォトカードなどの特典が提供されます。",
      zh: "全球粉丝聚集的特别生日活动咖啡馆。提供杯套和限量照片卡等特别周边。",
      es: "Un café especial de evento de cumpleaños donde se reúnen fans globales. Se proporcionan productos especiales.",
      vi: "Quán cà phê sự kiện sinh nhật đặc biệt nơi fan toàn cầu tụ hội. Cung cấp quà tặng đặc biệt như bọc ly và photocard."
    },
    flags: {
      requires_kphone: false, // Email waitlist supported!
      tax_free_supported: false,
      email_waitlist_supported: true
    },
    dates: "2026.07.11 ~ 2026.07.15",
    closing_hour: 21,
    likes: 3850,
    gradient: "linear-gradient(135deg, #A78BFA 0%, #F472B6 100%)", // Purple/Pink Pastel
    icon: "fa-music"
  },
  {
    id: 3,
    city: "seoul",
    category: "beauty",
    category_names: {
      ko: "K-뷰티", en: "K-Beauty", ja: "K-ビューティー", zh: "K-Beauty美妆", es: "K-Belleza", vi: "Làm đẹp K-Beauty"
    },
    title_ko: "강남 글로벌 뷰티 플래그십 스토어 오픈",
    title: {
      en: "Gangnam Global Beauty Flagship Open",
      ja: "江南グローバルビューティーフラッグシップオープン",
      zh: "江南全球美妆旗舰店开业",
      es: "Apertura de Flagship Store de Belleza en Gangnam",
      vi: "Khai trương cửa hàng flagship làm đẹp toàn cầu Gangnam"
    },
    location_ko: "서울시 강남구 강남대로 426 (강남역 11번 출구)",
    location: {
      en: "426, Gangnam-daero, Gangnam-gu (Near Gangnam Stn)",
      ja: "江南区江南大路426 (江南駅付近)",
      zh: "江南区江南大道426 (江南站附近)",
      es: "426, Gangnam-daero, Gangnam-gu (Cerca de Gangnam Stn)",
      vi: "426, Gangnam-daero, Gangnam-gu (Gần ga Gangnam)"
    },
    coords: { lat: 37.5012, lng: 127.0264 }, // Subway Cluster: Gangnam
    nearest_subway: "Gangnam Station (Line 2)",
    description_ko: "최신 한국 뷰티 트렌드를 선도하는 스토어입니다. 퍼스널 컬러 진단은 한국 통신사 번호 인증(캐치테이블)을 통해서만 예약 가능하므로 외국인 방문객은 현장 상품 구매만 가능합니다.",
    description: {
      en: "Leading K-beauty store. Personal color analysis STRICTLY requires Korean phone number via CatchTable app. Walk-ins can only purchase products.",
      ja: "K-뷰티をリードするストア。パーソナルカラー診断は韓国の電話番号(CatchTable)必須。ウォークインは商品購入のみ。",
      zh: "引领K-beauty的商店。个人色彩诊断严格需要韩国手机号(CatchTable)。未预约者仅限购买商品。",
      es: "Tienda líder en K-beauty. El análisis de color personal requiere ESTRICTAMENTE número coreano (CatchTable).",
      vi: "Cửa hàng K-beauty hàng đầu. Phân tích màu sắc CẦN SỐ ĐIỆN THOẠI HÀN QUỐC (CatchTable). Khách vãng lai chỉ có thể mua hàng."
    },
    flags: {
      requires_kphone: true, // IMPORTANT FILTER TRIGGER
      tax_free_supported: true,
      email_waitlist_supported: false
    },
    dates: "2026.07.10 ~ 2026.08.30",
    closing_hour: 22,
    likes: 2150,
    gradient: "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)",
    icon: "fa-sparkles"
  },
  {
    id: 4,
    city: "seoul",
    category: "exhibition",
    category_names: {
      ko: "전시", en: "Exhibition", ja: "展示・美術館", zh: "展览", es: "Exposición", vi: "Triển lãm"
    },
    title_ko: "성수 한국 전통 한복 미디어 아트 전",
    title: {
      en: "Seongsu Hanbok Media Art Exhibition",
      ja: "聖水韓服メディアアート展",
      zh: "圣水韩服媒体艺术展",
      es: "Exposición de Arte Multimedia Hanbok en Seongsu",
      vi: "Triển lãm nghệ thuật truyền thông Hanbok Seongsu"
    },
    location_ko: "서울시 성동구 연무장길 15",
    location: {
      en: "15, Yeonmujang-gil, Seongdong-gu (Seongsu Area)",
      ja: "城東区演武場街15 (聖水エリア)",
      zh: "城东区演武场街15 (圣水区)",
      es: "15, Yeonmujang-gil, Seongdong-gu (Área de Seongsu)",
      vi: "15, Yeonmujang-gil, Seongdong-gu (Khu vực Seongsu)"
    },
    coords: { lat: 37.5420, lng: 127.0545 },
    nearest_subway: "Seongsu Station (Line 2)",
    description_ko: "전통 한복과 현대적 미디어 아트가 만난 특별 전시입니다. 핀테크(글로벌 결제)를 통해 즉시 입장권을 구매할 수 있습니다.",
    description: {
      en: "Special exhibition where traditional Hanbok meets modern media art. You can purchase tickets instantly via Fintech (Global Payment).",
      ja: "伝統韓服とメディアアートが出会う特別展示。グローバル決済(Fintech)でチケットを即時購入可能です。",
      zh: "传统韩服与现代媒体艺术的特别展览。可通过全球支付(Fintech)即时购买门票。",
      es: "Exposición especial que combina el Hanbok con arte multimedia. Compra boletos instantáneamente a través de Fintech.",
      vi: "Triển lãm đặc biệt kết hợp Hanbok truyền thống và nghệ thuật truyền thông. Mua vé ngay qua Fintech."
    },
    flags: {
      requires_kphone: false,
      tax_free_supported: false,
      email_waitlist_supported: false // Fintech pass handles it
    },
    dates: "2026.07.05 ~ 2026.07.30",
    closing_hour: 19,
    likes: 1120,
    icon: "fa-palette"
  },
  {
    id: 5,
    city: "busan",
    category: "popup",
    category_names: { ko: "팝업스토어", en: "Popup Store", ja: "ポップアップストア", zh: "快闪店", es: "Tienda Pop-up", vi: "Cửa hàng Pop-up" },
    title_ko: "해운대 해변 비치웨어 팝업",
    title: { en: "Haeundae Beachwear Popup", ja: "海雲台ビーチウェアポップアップ", zh: "海云台沙滩装快闪店", es: "Pop-up de Ropa de Playa Haeundae", vi: "Cửa hàng Pop-up đồ bơi Haeundae" },
    location_ko: "부산시 해운대구 해운대해변로 264",
    location: { en: "264, Haeundaehaebyeon-ro, Haeundae-gu", ja: "釜山海雲台区海雲台海辺路264", zh: "釜山海云台区海云台海边路264", es: "264, Haeundaehaebyeon-ro, Busan", vi: "264, Haeundaehaebyeon-ro, Busan" },
    coords: { lat: 35.1631, lng: 129.1636 },
    nearest_subway: "Haeundae Station (Busan Line 2)",
    description_ko: "여름 한정 부산 바다를 배경으로 열리는 비치웨어 및 서핑 굿즈 팝업스토어입니다.",
    description: { en: "Summer limited beachwear and surfing goods popup store against the backdrop of Busan sea.", ja: "釜山の海を背景に開かれる夏限定のビーチウェアとサーフィングッズのポップアップストア。", zh: "以釜山大海为背景的夏季限定沙滩装和冲浪用品快闪店。", es: "Tienda de ropa de playa y surf de verano.", vi: "Cửa hàng pop-up đồ bơi mùa hè ở biển Busan." },
    flags: { requires_kphone: false, tax_free_supported: true, in_app_waitlist: true },
    dates: "2026.07.15 ~ 2026.08.15", closing_hour: 22, likes: 2100,
    gradient: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)", icon: "fa-umbrella-beach"
  },
  {
    id: 6,
    city: "jeju",
    category: "beauty",
    category_names: { ko: "K-뷰티", en: "K-Beauty", ja: "K-ビューティー", zh: "K-Beauty美妆", es: "K-Belleza", vi: "Làm đẹp K-Beauty" },
    title_ko: "제주 녹차 스킨케어 체험관",
    title: { en: "Jeju Green Tea Skincare Experience", ja: "済州緑茶スキンケア体験館", zh: "济州绿茶护肤体验馆", es: "Experiencia Cuidado de Piel Té Verde Jeju", vi: "Trải nghiệm chăm sóc da trà xanh Jeju" },
    location_ko: "제주특별자치도 서귀포시 안덕면 신화역사로 15",
    location: { en: "15, Sinhwayeoksa-ro, Andeok-myeon, Seogwipo-si", ja: "西帰浦市安徳面神話歴史路15", zh: "西归浦市安德面神话历史路15", es: "15, Sinhwayeoksa-ro, Seogwipo", vi: "15, Sinhwayeoksa-ro, Seogwipo" },
    coords: { lat: 33.3059, lng: 126.3175 },
    nearest_subway: "No Subway (Bus or Taxi)",
    description_ko: "청정 제주의 녹차 성분을 활용한 뷰티 클래스. 사전 예약 필수.",
    description: { en: "Beauty class using Jeju green tea. Advance reservation strictly required via Korean phone.", ja: "済州の緑茶成分を活用したビューティークラス。事前予約必須。", zh: "利用济州绿茶成分的美妆课程。需提前预约。", es: "Clase de belleza con té verde de Jeju. Reserva previa requerida.", vi: "Lớp học làm đẹp với trà xanh Jeju. Bắt buộc đặt trước." },
    flags: { requires_kphone: true, tax_free_supported: false, in_app_waitlist: false },
    reservation_link: "https://example.com/jeju-booking",
    dates: "2026.01.01 ~ 2026.12.31", closing_hour: 18, likes: 3500,
    gradient: "linear-gradient(135deg, #a3e635 0%, #4d7c0f 100%)", icon: "fa-leaf"
  },
  {
    id: 7,
    city: "gyeongju",
    category: "exhibition",
    category_names: { ko: "전시", en: "Exhibition", ja: "展示・美術館", zh: "展览", es: "Exposición", vi: "Triển lãm" },
    title_ko: "경주 황리단길 미디어아트 특별전",
    title: { en: "Gyeongju Hwangridan-gil Media Art", ja: "慶州皇理団キルメディアアート展", zh: "庆州皇理团路媒体艺术特展", es: "Arte Multimedia Hwangridan-gil", vi: "Nghệ thuật truyền thông Hwangridan-gil" },
    location_ko: "경상북도 경주시 포석로 1080",
    location: { en: "1080, Poseok-ro, Gyeongju-si", ja: "慶尚北道慶州市鮑石路1080", zh: "庆尚北道庆州市鲍石路1080", es: "1080, Poseok-ro, Gyeongju", vi: "1080, Poseok-ro, Gyeongju" },
    coords: { lat: 35.8364, lng: 129.2085 },
    nearest_subway: "Gyeongju Station (KTX)",
    description_ko: "신라의 역사를 현대적인 미디어아트로 풀어낸 밤거리 야외 전시입니다.",
    description: { en: "Night outdoor exhibition interpreting Silla history with modern media art.", ja: "新羅の歴史を現代的なメディアアートで表現した夜の野外展示。", zh: "以现代媒体艺术诠释新罗历史的夜晚户外展览。", es: "Exposición al aire libre sobre la historia de Silla.", vi: "Triển lãm ngoài trời ban đêm về lịch sử Silla." },
    flags: { requires_kphone: false, tax_free_supported: false, in_app_waitlist: false },
    reservation_link: "https://example.com/gyeongju-tickets",
    dates: "2026.05.01 ~ 2026.10.31", closing_hour: 23, likes: 4200,
    gradient: "linear-gradient(135deg, #fbbf24 0%, #b45309 100%)", icon: "fa-gopuram"
  },
  {
    id: 8,
    city: "incheon",
    category: "idol_cafe",
    category_names: { ko: "아이돌 카페", en: "Idol Cafe", ja: "アイドルカフェ", zh: "偶像咖啡馆", es: "Café de Ídolos", vi: "Quán cà phê Thần tượng" },
    title_ko: "인천공항 K-Pop 팬 라운지",
    title: { en: "Incheon Airport K-Pop Fan Lounge", ja: "仁川空港K-POPファンラウンジ", zh: "仁川机场 K-Pop 粉丝休息室", es: "Lounge K-Pop Aeropuerto Incheon", vi: "Phòng chờ Fan K-Pop sân bay Incheon" },
    location_ko: "인천공항 제1여객터미널 지하 1층",
    location: { en: "Incheon Airport T1, B1", ja: "仁川空港第1ターミナル地下1階", zh: "仁川机场T1地下1层", es: "Aeropuerto Incheon T1 B1", vi: "Sân bay Incheon T1 B1" },
    coords: { lat: 37.4602, lng: 126.4407 },
    nearest_subway: "Incheon Int'l Airport T1 (AREX)",
    description_ko: "출국 전 마지막으로 즐기는 아이돌 팬덤 팝업 공간입니다. 여권 제시 시 특별 굿즈 증정.",
    description: { en: "Idol fandom popup space before departure. Special goods given with passport.", ja: "出国前の最後のアイドルポップアップ空間。パスポート提示で特別グッズ。", zh: "登机前的最后一个爱豆快闪空间。出示护照赠送特别周边。", es: "Espacio popup de fandom K-pop antes de salir.", vi: "Không gian pop-up K-Pop trước khi xuất cảnh." },
    flags: { requires_kphone: false, tax_free_supported: true, in_app_waitlist: true },
    dates: "2026.07.01 ~ 2026.08.31", closing_hour: 22, likes: 1800,
    gradient: "linear-gradient(135deg, #c084fc 0%, #7e22ce 100%)", icon: "fa-plane"
  },
  {
    id: 9,
    city: "jeonju",
    category: "popup",
    category_names: { ko: "팝업스토어", en: "Popup Store", ja: "ポップアップストア", zh: "快闪店", es: "Tienda Pop-up", vi: "Cửa hàng Pop-up" },
    title_ko: "전주 한옥마을 전통 디저트 팝업",
    title: { en: "Jeonju Hanok Village Dessert Popup", ja: "全州韓屋村 伝統デザートポップアップ", zh: "全州韩屋村传统甜点快闪店", es: "Pop-up Postres Tradicionales Jeonju", vi: "Pop-up tráng miệng truyền thống Jeonju" },
    location_ko: "전북특별자치도 전주시 완산구 태조로 29",
    location: { en: "29, Taejo-ro, Wansan-gu, Jeonju-si", ja: "全州市完山区太祖路29", zh: "全州市完山区太祖路29", es: "29, Taejo-ro, Jeonju", vi: "29, Taejo-ro, Jeonju" },
    coords: { lat: 35.8147, lng: 127.1526 },
    nearest_subway: "No Subway (Bus)",
    description_ko: "전통 약과와 크로플의 퓨전 디저트를 선보이는 특별 팝업스토어.",
    description: { en: "Special immersive exhibition with interactive media art.", ja: "特別な没入型メディアアート展示。", zh: "互动媒体艺术的特别沉浸式展览。", es: "Exposición inmersiva con arte interactivo.", vi: "Triển lãm nghệ thuật truyền thông nhập vai." },
    flags: { requires_kphone: false, tax_free_supported: false, in_app_waitlist: false },
    reservation_link: "https://example.com/exhibition-reserve",
    dates: "2026.07.05 ~ 2026.07.30", closing_hour: 19, likes: 1120,
    gradient: "linear-gradient(135deg, #f43f5e 0%, #be123c 100%)", icon: "fa-cookie-bite"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MOCK_EVENTS };
}
