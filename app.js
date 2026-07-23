// Global State
const state = {
  language: "en",
  city: "seoul",
  region: "seoul_center", // Simulated GPS location
  category: "all",
  sortBy: "popular", // popular, imminent, distance
  searchQuery: "",
  hasPassport: false,
  hasKoreanPhone: false,
  noKPhoneOnly: false,
  isKoreanOriginalVisible: false, // Detail modal toggle
  waitlistedEvents: new Map() // Track per-event waitlist status { id -> { turn: number } }
};

// UI Translations
const UI_TRANSLATIONS = {
  ko: {
    lblCredentialsTitle: "방문자 자격 증명",
    lblHasPassport: "여권 소지",
    lblHasKPhone: "한국 전화번호 소지",
    gpsText: "현재 위치 (가상): ",
    lblTravelTime: "예상 이동 시간",
    lblDistance: "가까운 지하철역",
    lblGoogleMap: "Google 지도 열기",
    lblNoKPhoneOnly: "[선택] 한국 번호 없이 가능한 곳만",
    lblTranslationTitle: "상세 정보 (번역)",
    lblModalDateTitle: "진행 기간",
    lblModalLocTitle: "상세 주소",
    lblTipsTitle: "외국인 방문객 팁",
    btnToggleKoView: "한국어 원문 보기",
    lblFintechCTA: "핀테크 패스 예약/결제",
    searchPlaceholder: "이벤트를 검색해보세요...",
    badgeTax: "여권 면세 혜택",
    badgeWaitlist: "앱 내 웨이팅 가능",
    badgeNoKPhone: "한국 번호 불필요",
    badgeReqKPhone: "한국 번호 필수!",
    btnRoute: "경로 확인",
    btnDetail: "상세 보기"
  },
  en: {
    lblCredentialsTitle: "Visitor Credentials",
    lblHasPassport: "Has Passport",
    lblHasKPhone: "Korean Phone No.",
    gpsText: "Current (Simulated): ",
    lblTravelTime: "Est. Travel Time",
    lblDistance: "Nearest Subway",
    lblGoogleMap: "Open Google Maps",
    lblNoKPhoneOnly: "[Check] No K-Phone Needed",
    lblTranslationTitle: "Information & Translation",
    lblModalDateTitle: "Date / Duration",
    lblModalLocTitle: "Exact Address",
    lblTipsTitle: "Foreign Tourist Key Tips",
    btnToggleKoView: "Show Korean Original",
    lblFintechCTA: "Fintech Pass Registration",
    searchPlaceholder: "Search events...",
    badgeTax: "Passport Tax-Free",
    badgeWaitlist: "In-App Waitlist",
    badgeNoKPhone: "No K-Phone Needed",
    badgeReqKPhone: "K-Phone Required!",
    btnRoute: "View Route",
    btnDetail: "View Details"
  },
  ja: {
    lblCredentialsTitle: "訪問者の資格",
    lblHasPassport: "パスポート所持",
    lblHasKPhone: "韓国の電話番号",
    gpsText: "現在位置 (仮想): ",
    lblTravelTime: "予想移動時間",
    lblDistance: "最寄り駅",
    lblGoogleMap: "Googleマップを開く",
    lblNoKPhoneOnly: "韓国番号不要のみ",
    lblTranslationTitle: "詳細と翻訳",
    lblModalDateTitle: "期間",
    lblModalLocTitle: "住所",
    lblTipsTitle: "外国人向けのヒント",
    btnToggleKoView: "韓国語原文を表示",
    lblFintechCTA: "Fintech決済・予約",
    searchPlaceholder: "イベントを検索...",
    badgeTax: "免税対象",
    badgeEmail: "メール待機可能",
    badgeNoKPhone: "韓国番号不要",
    badgeReqKPhone: "韓国番号必須！",
    btnRoute: "経路",
    btnDetail: "詳細"
  },
  zh: {
    lblCredentialsTitle: "访客凭证",
    lblHasPassport: "护照",
    lblHasKPhone: "韩国手机号",
    gpsText: "当前位置 (虚拟): ",
    lblTravelTime: "预计时间",
    lblDistance: "最近的地铁站",
    lblGoogleMap: "打开谷歌地图",
    lblNoKPhoneOnly: "仅限无需韩国手机号",
    lblTranslationTitle: "信息与翻译",
    lblModalDateTitle: "日期/持续时间",
    lblModalLocTitle: "详细地址",
    lblTipsTitle: "外国游客提示",
    btnToggleKoView: "显示韩文原文",
    lblFintechCTA: "Fintech 通行证预约",
    searchPlaceholder: "搜索活动...",
    badgeTax: "护照退税",
    badgeEmail: "邮箱排队",
    badgeNoKPhone: "无需韩国手机号",
    badgeReqKPhone: "必须有韩国手机号！",
    btnRoute: "路线",
    btnDetail: "详情"
  },
  es: {
    lblCredentialsTitle: "Credenciales",
    lblHasPassport: "Pasaporte",
    lblHasKPhone: "Teléfono Coreano",
    gpsText: "Actual (Simulado): ",
    lblTravelTime: "Tiempo Estimado",
    lblDistance: "Metro más cercano",
    lblGoogleMap: "Abrir Google Maps",
    lblNoKPhoneOnly: "Sin número coreano",
    lblTranslationTitle: "Información y Traducción",
    lblModalDateTitle: "Fecha",
    lblModalLocTitle: "Dirección",
    lblTipsTitle: "Consejos para Turistas",
    btnToggleKoView: "Mostrar Original Coreano",
    lblFintechCTA: "Registro Fintech",
    searchPlaceholder: "Buscar eventos...",
    badgeTax: "Libre de Impuestos",
    badgeEmail: "Lista por Email",
    badgeNoKPhone: "Sin Teléfono Coreano",
    badgeReqKPhone: "¡Teléfono Coreano Requerido!",
    btnRoute: "Ruta",
    btnDetail: "Detalles"
  },
  vi: {
    lblCredentialsTitle: "Thông tin du khách",
    lblHasPassport: "Có Hộ chiếu",
    lblHasKPhone: "SĐT Hàn Quốc",
    gpsText: "Hiện tại (Mô phỏng): ",
    lblTravelTime: "TG Di chuyển",
    lblDistance: "Ga tàu điện gần nhất",
    lblGoogleMap: "Mở Google Maps",
    lblNoKPhoneOnly: "Không cần SĐT Hàn",
    lblTranslationTitle: "Thông tin & Dịch",
    lblModalDateTitle: "Thời gian",
    lblModalLocTitle: "Địa chỉ",
    lblTipsTitle: "Mẹo cho khách nước ngoài",
    btnToggleKoView: "Hiện bản gốc tiếng Hàn",
    lblFintechCTA: "Đăng ký Fintech Pass",
    searchPlaceholder: "Tìm kiếm sự kiện...",
    badgeTax: "Miễn thuế Hộ chiếu",
    badgeEmail: "Chờ bằng Email",
    badgeNoKPhone: "Không cần SĐT Hàn",
    badgeReqKPhone: "Bắt buộc có SĐT Hàn!",
    btnRoute: "Chỉ đường",
    btnDetail: "Chi tiết"
  }
};

const CATEGORIES = [
  { id: "all", name_ko: "전체", name_en: "All" },
  { id: "popup", name_ko: "팝업스토어", name_en: "Popup Store" },
  { id: "idol_cafe", name_ko: "아이돌 카페", name_en: "Idol Cafe" },
  { id: "beauty", name_ko: "K-뷰티", name_en: "K-Beauty" },
  { id: "exhibition", name_ko: "전시", name_en: "Exhibition" }
];

const CITIES = [
  { id: "seoul", name_ko: "서울", name_en: "Seoul", lat: 37.5665, lng: 126.9780 },
  { id: "busan", name_ko: "부산", name_en: "Busan", lat: 35.1796, lng: 129.0756 },
  { id: "jeju", name_ko: "제주", name_en: "Jeju", lat: 33.4996, lng: 126.5312 },
  { id: "gyeongju", name_ko: "경주", name_en: "Gyeongju", lat: 35.8562, lng: 129.2247 },
  { id: "incheon", name_ko: "인천", name_en: "Incheon", lat: 37.4563, lng: 126.7052 },
  { id: "jeonju", name_ko: "전주", name_en: "Jeonju", lat: 35.8242, lng: 127.1480 }
];

const SUB_REGIONS = {
  seoul: [
    { id: "seoul_center", name_ko: "기본: 서울 중심", name_en: "Default: Seoul Center", lat: 37.5665, lng: 126.9780 },
    { id: "seongsu", name_ko: "시뮬레이션: 성수역", name_en: "Simulated: Seongsu", lat: 37.5443, lng: 127.0567 },
    { id: "hongdae", name_ko: "시뮬레이션: 홍대입구", name_en: "Simulated: Hongdae", lat: 37.5562, lng: 126.9255 }
  ],
  busan: [
    { id: "busan_center", name_ko: "기본: 부산 중심", name_en: "Default: Busan Center", lat: 35.1796, lng: 129.0756 },
    { id: "seomyeon", name_ko: "시뮬레이션: 서면", name_en: "Simulated: Seomyeon", lat: 35.1577, lng: 129.0591 },
    { id: "haeundae", name_ko: "시뮬레이션: 해운대", name_en: "Simulated: Haeundae", lat: 35.1631, lng: 129.1636 }
  ],
  jeju: [{ id: "jeju_center", name_ko: "기본: 제주 중심", name_en: "Default: Jeju Center", lat: 33.4996, lng: 126.5312 }],
  gyeongju: [{ id: "gyeongju_center", name_ko: "기본: 경주 중심", name_en: "Default: Gyeongju Center", lat: 35.8562, lng: 129.2247 }],
  incheon: [{ id: "incheon_center", name_ko: "기본: 인천 중심", name_en: "Default: Incheon Center", lat: 37.4563, lng: 126.7052 }],
  jeonju: [{ id: "jeonju_center", name_ko: "기본: 전주 중심", name_en: "Default: Jeonju Center", lat: 35.8242, lng: 127.1480 }]
};

let activeEventId = null;

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  initDOM();
  updateUiTexts();
  renderEvents();
});

function initDOM() {
  // Navigation & Region
  document.getElementById("btnGpsToggle").addEventListener("click", toggleGps);
  document.getElementById("langSelect").addEventListener("change", (e) => {
    state.language = e.target.value;
    updateUiTexts();
    renderEvents();
    if(activeEventId) showDetailModal(MOCK_EVENTS.find(ev => ev.id === activeEventId));
  });

  // Search & Credentials
  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value.toLowerCase();
    renderEvents();
  });
  document.getElementById("chkPassport").addEventListener("change", (e) => {
    state.hasPassport = e.target.checked;
    renderEvents();
  });
  document.getElementById("chkKPhone").addEventListener("change", (e) => {
    state.hasKoreanPhone = e.target.checked;
    renderEvents();
  });
  document.getElementById("noKPhoneToggleInput").addEventListener("change", (e) => {
    state.noKPhoneOnly = e.target.checked;
    renderEvents();
  });
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderEvents();
  });

  // Modal actions
  document.getElementById("btnModalClose").addEventListener("click", () => {
    document.getElementById("detailModalOverlay").classList.remove("active");
    activeEventId = null;
  });
  
  // City Selector
  document.getElementById("btnCitySelector").addEventListener("click", () => {
    renderCityGrid();
    document.getElementById("cityModalOverlay").classList.add("active");
  });
  document.getElementById("btnCityModalClose").addEventListener("click", () => {
    document.getElementById("cityModalOverlay").classList.remove("active");
  });

  // Waitlist Registration Simulation
  document.getElementById("btnWaitlistCTA").addEventListener("click", (e) => {
    if (!activeEventId) return;
    const btn = e.currentTarget;
    if (state.waitlistedEvents.has(activeEventId)) return; // already registered
    
    const initialTurn = 12;
    state.waitlistedEvents.set(activeEventId, { turn: initialTurn });

    // UI Update
    btn.classList.add("registered");
    btn.innerHTML = `<i class="fa-solid fa-check"></i> <span>Waitlist Confirmed (Turn #${initialTurn})</span>`;
    
    // First Toast
    showToast("Waitlist Joined!", `You are #${initialTurn} in line. We'll notify you when it's almost your turn.`, "fa-ticket");

    const simEventId = activeEventId;

    // Simulate turn approaching after 5 seconds
    setTimeout(() => {
      const newTurn = 2;
      if (state.waitlistedEvents.has(simEventId)) {
        state.waitlistedEvents.set(simEventId, { turn: newTurn });
        // If modal is still open for this event, update the button immediately
        if (activeEventId === simEventId) {
          const waitBtn = document.getElementById("btnWaitlistCTA");
          waitBtn.innerHTML = `<i class="fa-solid fa-check"></i> <span>Waitlist Confirmed (Turn #${newTurn})</span>`;
        }
      }
      showToast("Turn Approaching! 🔔", `You are now #${newTurn} in line. Please head back to the venue.`, "fa-bell");
    }, 5000);
  });

  document.getElementById("btnToggleKoView").addEventListener("click", () => {
    state.isKoreanOriginalVisible = !state.isKoreanOriginalVisible;
    const btn = document.getElementById("btnToggleKoView");
    const descKo = document.getElementById("modalDescriptionKo");
    if(state.isKoreanOriginalVisible) {
      btn.classList.add("active");
      descKo.style.display = "block";
    } else {
      btn.classList.remove("active");
      descKo.style.display = "none";
    }
  });

  document.getElementById("btnFintechCTA").addEventListener("click", () => {
    alert("Fintech Payment Simulation: Success!");
  });

  // Nav Panel close (Now a modal)
  document.getElementById("btnNavModalClose").addEventListener("click", () => {
    document.getElementById("navModalOverlay").classList.remove("active");
  });

  // B2B Actions
  document.getElementById("btnB2bOpen").addEventListener("click", () => {
    document.getElementById("b2bDrawer").classList.add("active");
  });
  document.getElementById("btnB2bClose").addEventListener("click", () => {
    document.getElementById("b2bDrawer").classList.remove("active");
  });
  document.getElementById("b2bForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newTitle = document.getElementById("b2bTitle").value;
    const newCat = document.getElementById("b2bCategory").value;
    const reqKPhone = document.getElementById("b2bReqKPhone").checked;
    const taxFree = document.getElementById("b2bTaxFree").checked;

    const newEvent = {
      id: Date.now(),
      category: newCat,
      category_names: { ko: "새 이벤트", en: "New Event", ja: "新着", zh: "新事件", es: "Nuevo", vi: "Mới" },
      title_ko: newTitle,
      title: { en: newTitle, ja: newTitle, zh: newTitle, es: newTitle, vi: newTitle },
      location_ko: "서울시 성동구 성수동 1가 (임시)",
      location: { en: "Seongsu-dong, Seongdong-gu", ja: "聖水洞", zh: "圣水洞", es: "Seongsu-dong", vi: "Seongsu-dong" },
      coords: { lat: 37.5450, lng: 127.0500 }, // Seongsu rough
      nearest_subway: "Seongsu Stn",
      description_ko: "브랜드 매니저가 방금 등록한 플래시 팝업입니다.",
      description: { en: "Flash popup just registered.", ja: "新着", zh: "新", es: "Nuevo", vi: "Mới" },
      flags: { requires_kphone: reqKPhone, tax_free_supported: taxFree, email_waitlist_supported: !reqKPhone },
      dates: "Today ~ 3 Days", closing_hour: 22, likes: 0,
      gradient: "linear-gradient(135deg, #00bfff 0%, #ff3860 100%)", icon: "fa-bolt"
    };

    MOCK_EVENTS.unshift(newEvent);
    document.getElementById("b2bDrawer").classList.remove("active");
    e.target.reset();
    initCategories();
    renderEvents();
  });

  initRegions();
  initCategories();
}

function updateUiTexts() {
  const t = UI_TRANSLATIONS[state.language];
  document.getElementById("lblCredentialsTitle").innerText = t.lblCredentialsTitle;
  document.getElementById("lblHasPassport").innerText = t.lblHasPassport;
  document.getElementById("lblHasKPhone").innerText = t.lblHasKPhone;
  document.getElementById("lblTravelTime").innerText = t.lblTravelTime;
  document.getElementById("lblDistance").innerText = t.lblDistance;
  document.getElementById("lblGoogleMap").innerText = t.lblGoogleMap;
  document.getElementById("lblNoKPhoneOnly").innerText = t.lblNoKPhoneOnly;
  document.getElementById("lblTranslationTitle").innerText = t.lblTranslationTitle;
  document.getElementById("lblModalDateTitle").innerText = t.lblModalDateTitle;
  document.getElementById("lblModalLocTitle").innerText = t.lblModalLocTitle;
  document.getElementById("lblTipsTitle").innerText = t.lblTipsTitle;
  document.getElementById("btnToggleKoView").innerText = t.btnToggleKoView;
  document.getElementById("lblFintechCTA").innerText = t.lblFintechCTA;
  document.getElementById("searchInput").placeholder = t.searchPlaceholder;

  updateGpsText();
  initRegions();
  initCategories();
}

function updateGpsText() {
  const t = UI_TRANSLATIONS[state.language];
  const regions = SUB_REGIONS[state.city];
  const isGpsActive = state.region !== regions[0].id;
  const regionObj = regions.find(r => r.id === state.region);
  const rName = state.language === "ko" ? regionObj.name_ko : regionObj.name_en;
  
  document.getElementById("gpsText").innerText = t.gpsText + (isGpsActive ? "ON" : "OFF");
  document.getElementById("gpsCoordsText").innerText = rName;
  document.getElementById("gpsGpsToggle")?.classList.toggle("active", isGpsActive);
  
  const cityObj = CITIES.find(c => c.id === state.city);
  document.getElementById("currentCityLabel").innerText = `${cityObj.name_ko} / ${cityObj.name_en}`;
}

function toggleGps() {
  const regions = SUB_REGIONS[state.city];
  const currIdx = regions.findIndex(r => r.id === state.region);
  const nextIdx = (currIdx + 1) % regions.length;
  state.region = regions[nextIdx].id;
  updateGpsText();
  initRegions();
  renderEvents();
}

function initRegions() {
  const container = document.getElementById("regionPillsContainer");
  container.innerHTML = "";
  const regions = SUB_REGIONS[state.city];
  regions.forEach(reg => {
    const btn = document.createElement("button");
    btn.className = `pill-region ${state.region === reg.id ? "active" : ""}`;
    btn.innerText = state.language === "ko" ? reg.name_ko : reg.name_en;
    btn.addEventListener("click", () => {
      state.region = reg.id;
      updateGpsText();
      initRegions();
      renderEvents();
    });
    container.appendChild(btn);
  });
}

function renderCityGrid() {
  const container = document.getElementById("cityGridContainer");
  container.innerHTML = "";
  CITIES.forEach(city => {
    const btn = document.createElement("button");
    btn.className = `btn-city-select-grid ${state.city === city.id ? "active" : ""}`;
    btn.innerText = `${city.name_ko} (${city.name_en})`;
    btn.addEventListener("click", () => {
      state.city = city.id;
      state.region = SUB_REGIONS[city.id][0].id; // reset to default
      updateGpsText();
      initRegions();
      renderEvents();
      document.getElementById("cityModalOverlay").classList.remove("active");
    });
    container.appendChild(btn);
  });
}

function initCategories() {
  const container = document.getElementById("categoryTabsContainer");
  container.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `tab-category ${state.category === cat.id ? "active" : ""}`;
    
    const labelSpan = document.createElement("span");
    labelSpan.innerText = state.language === "ko" ? cat.name_ko : (cat.name_en || cat.name_ko);
    btn.appendChild(labelSpan);

    const countBadge = document.createElement("span");
    countBadge.className = "category-badge";
    countBadge.innerText = MOCK_EVENTS.filter(e => cat.id === "all" || e.category === cat.id).length;
    btn.appendChild(countBadge);

    btn.addEventListener("click", () => {
      state.category = cat.id;
      initCategories();
      renderEvents();
    });
    container.appendChild(btn);
  });
}

// Haversine distance calc
function getDistanceKM(lat1, lon1, lat2, lon2) {
  const R = 6371; 
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
}

function filterEvents() {
  let filtered = MOCK_EVENTS.filter(ev => {
    // 1. Category
    if (state.category !== "all" && ev.category !== state.category) return false;
    
    // 2. Search
    if (state.searchQuery) {
      const q = state.searchQuery;
      const titleKo = ev.title_ko.toLowerCase();
      const titleLocal = (ev.title[state.language] || "").toLowerCase();
      if (!titleKo.includes(q) && !titleLocal.includes(q)) return false;
    }

    // 3. Credentials & Toggles
    if (state.noKPhoneOnly && ev.flags.requires_kphone) {
      return false; // Hide if user requested only no-kphone needed
    }
    
    // 4. City filtering
    if (ev.city !== state.city) {
      return false;
    }

    return true;
  });

  // Calculate distance for sorting
  const currReg = SUB_REGIONS[state.city].find(r => r.id === state.region);
  filtered = filtered.map(ev => ({
    ...ev,
    distKm: getDistanceKM(currReg.lat, currReg.lng, ev.coords.lat, ev.coords.lng)
  }));

  // 4. Sort
  if (state.sortBy === "popular") {
    filtered.sort((a,b) => b.likes - a.likes);
  } else if (state.sortBy === "distance") {
    filtered.sort((a,b) => a.distKm - b.distKm);
  } else if (state.sortBy === "imminent") {
    filtered.sort((a,b) => a.closing_hour - b.closing_hour);
  }

  return filtered;
}

function getTipHTML(flags, t) {
  let html = '';
  if (flags.tax_free_supported) {
    // If user has passport, make it green, else gray it out a bit
    const opacity = state.hasPassport ? "1" : "0.5";
    html += `<span class="tip-pill tax" style="opacity: ${opacity};"><i class="fa-solid fa-plane-departure"></i> ${t.badgeTax}</span>`;
  }
  if (!flags.requires_kphone) {
    html += `<span class="tip-pill nokphone"><i class="fa-solid fa-mobile-screen"></i> ${t.badgeNoKPhone}</span>`;
  } else {
    // Warning tip
    const col = state.hasKoreanPhone ? "#4ade80" : "#ef4444";
    html += `<span class="tip-pill" style="border:1px solid ${col}; color:${col};"><i class="fa-solid fa-triangle-exclamation"></i> ${t.badgeReqKPhone}</span>`;
  }
  if (flags.in_app_waitlist || flags.email_waitlist_supported) {
    html += `<span class="tip-pill email"><i class="fa-solid fa-ticket"></i> ${t.badgeWaitlist || "In-App Waitlist"}</span>`;
  }
  return html;
}

function renderEvents() {
  const container = document.getElementById("eventsGrid");
  container.innerHTML = "";
  const filtered = filterEvents();
  const t = UI_TRANSLATIONS[state.language];

  if (filtered.length === 0) {
    container.innerHTML = `<div style="text-align:center; width:100%; color:var(--text-gray); padding: 2rem;">No events match your criteria.</div>`;
    return;
  }

  filtered.forEach(ev => {
    // Check if user is blocked by credentials
    const isBlocked = ev.flags.requires_kphone && !state.hasKoreanPhone;

    const card = document.createElement("div");
    card.className = `event-card ${isBlocked ? "disabled" : ""}`;
    
    let blockedHTML = "";
    if (isBlocked) {
      blockedHTML = `<div class="disabled-overlay"><i class="fa-solid fa-lock"></i> K-Phone Req.</div>`;
    }

    const title = state.language === "ko" ? ev.title_ko : (ev.title[state.language] || ev.title.en);
    const catName = ev.category_names[state.language] || ev.category_names.en;
    const loc = state.language === "ko" ? ev.location_ko : (ev.location[state.language] || ev.location.en);
    const tipHTML = getTipHTML(ev.flags, t);

    card.innerHTML = `
      ${blockedHTML}
      <div class="card-image-placeholder" style="background: ${ev.gradient}">
        <span class="card-category-badge">${catName}</span>
        <div class="card-icon-container"><i class="fa-solid ${ev.icon}"></i></div>
        <span class="card-distance-badge"><i class="fa-solid fa-location-arrow"></i> ${ev.distKm.toFixed(1)} km</span>
      </div>
      <div class="card-content">
        <h3 class="card-title">${title}</h3>
        <div class="card-meta">
          <div class="meta-item"><i class="fa-regular fa-clock"></i> <span>~ ${ev.closing_hour}:00</span></div>
          <div class="meta-item"><i class="fa-solid fa-map-pin"></i> <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${loc}</span></div>
        </div>
        <div class="card-tips">${tipHTML}</div>
      </div>
      <div class="card-footer">
        <button class="btn-card btn-card-detail" data-id="${ev.id}"><i class="fa-solid fa-circle-info"></i> ${t.btnDetail}</button>
        <button class="btn-card btn-card-route" data-id="${ev.id}"><i class="fa-solid fa-diamond-turn-right"></i> ${t.btnRoute}</button>
      </div>
    `;

    container.appendChild(card);
  });

  // Attach events
  document.querySelectorAll(".btn-card-detail").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.target.closest("button").getAttribute("data-id");
      showDetailModal(MOCK_EVENTS.find(v => v.id == id));
    });
  });

  document.querySelectorAll(".btn-card-route").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.target.closest("button").getAttribute("data-id");
      showDirections(MOCK_EVENTS.find(v => v.id == id));
    });
  });
}

function showDetailModal(ev) {
  if(!ev) return;
  activeEventId = ev.id;
  const t = UI_TRANSLATIONS[state.language];
  const isKo = state.language === "ko";
  
  const title = isKo ? ev.title_ko : (ev.title[state.language] || ev.title.en);
  const desc = isKo ? ev.description_ko : (ev.description[state.language] || ev.description.en);
  const loc = isKo ? ev.location_ko : (ev.location[state.language] || ev.location.en);
  const cat = ev.category_names[state.language] || ev.category_names.en;

  document.getElementById("modalCategory").innerText = cat;
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalTitleKo").innerText = isKo ? "" : ev.title_ko;
  
  document.getElementById("modalDescription").innerText = desc;
  document.getElementById("modalDescriptionKo").innerText = ev.description_ko;
  
  document.getElementById("modalDates").innerText = ev.dates;
  document.getElementById("modalLocation").innerText = loc;

  document.getElementById("modalTipsList").innerHTML = getTipHTML(ev.flags, t);

  document.getElementById("modalHero").style.background = ev.gradient;

  const btnWaitlist = document.getElementById("btnWaitlistCTA");
  const btnReserve = document.getElementById("btnReserveCTA");

  if (ev.reservation_link) {
    btnReserve.style.display = "flex";
    btnReserve.href = ev.reservation_link;
    btnWaitlist.style.display = "none";
  } else if (ev.flags.in_app_waitlist || ev.flags.email_waitlist_supported) {
    btnReserve.style.display = "none";
    btnWaitlist.style.display = "flex";
    if (state.waitlistedEvents.has(ev.id)) {
      const waitData = state.waitlistedEvents.get(ev.id);
      btnWaitlist.className = "btn-modal-action btn-waitlist-cta registered";
      btnWaitlist.innerHTML = `<i class="fa-solid fa-check"></i> <span>Waitlist Confirmed (Turn #${waitData.turn})</span>`;
    } else {
      btnWaitlist.className = "btn-modal-action btn-waitlist-cta";
      btnWaitlist.innerHTML = `<i class="fa-solid fa-ticket"></i> <span id="lblWaitlistCTA">Join In-App Waitlist</span>`;
    }
  } else {
    btnReserve.style.display = "none";
    btnWaitlist.style.display = "none";
  }
  
  document.getElementById("detailModalOverlay").classList.add("active");
}

function showDirections(ev) {
  const panel = document.getElementById("navModalOverlay");
  panel.classList.add("active");

  // Update Summary
  document.getElementById("valTravelTime").innerText = "Approx. 12 mins";
  document.getElementById("valDistance").innerText = ev.nearest_subway;

  // External Map link (Using Google Maps search by coordinates)
  document.getElementById("linkGoogleMap").href = `https://www.google.com/maps/search/?api=1&query=${ev.coords.lat},${ev.coords.lng}`;

  // Draw SVG Cluster Map
  drawSVGMap(ev);
}

function drawSVGMap(targetEv) {
  const svgGroup = document.getElementById("mapElementsGroup");
  svgGroup.innerHTML = "";

  // Map coordinates to SVG ViewBox (0,0 to 800,400)
  // Let's pretend the subway station is at (200, 200)
  // The target event is at (600, 150)
  const stnX = 200, stnY = 200;
  const trgX = 600, trgY = 150;

  // Draw Route Line
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", `M ${stnX} ${stnY} Q ${stnX+200} ${stnY+100} ${trgX} ${trgY}`);
  path.setAttribute("class", "map-route-line");
  path.setAttribute("fill", "none");
  svgGroup.appendChild(path);

  // Draw Subway Station
  const stnCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  stnCircle.setAttribute("cx", stnX);
  stnCircle.setAttribute("cy", stnY);
  stnCircle.setAttribute("r", 15);
  stnCircle.setAttribute("class", "map-station");
  svgGroup.appendChild(stnCircle);

  // Station Label
  drawSVGLable(svgGroup, stnX, stnY + 30, targetEv.nearest_subway);

  // Draw Target Marker
  const trgCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  trgCircle.setAttribute("cx", trgX);
  trgCircle.setAttribute("cy", trgY);
  trgCircle.setAttribute("r", 12);
  trgCircle.setAttribute("class", "map-marker-pin");
  svgGroup.appendChild(trgCircle);

  // Target Label
  const tTitle = state.language === "ko" ? targetEv.title_ko : (targetEv.title[state.language] || targetEv.title.en);
  drawSVGLable(svgGroup, trgX, trgY - 20, tTitle);
}

function drawSVGLable(group, x, y, textStr) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", x);
  text.setAttribute("y", y);
  text.setAttribute("class", "map-label");
  text.setAttribute("text-anchor", "middle");
  text.textContent = textStr;
  
  // We don't have accurate bbox before render, so we cheat with rect size based on string length
  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", x - (textStr.length * 4) - 5);
  rect.setAttribute("y", y - 12);
  rect.setAttribute("width", textStr.length * 8 + 10);
  rect.setAttribute("height", 20);
  rect.setAttribute("rx", 4);
  rect.setAttribute("class", "map-label-bg");

  g.appendChild(rect);
  g.appendChild(text);
  group.appendChild(g);
}
