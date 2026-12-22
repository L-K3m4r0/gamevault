// Açıklama (Nedir / Neden): API temel adresi ve localStorage anahtarları merkezi sabitler olarak tanımlandı.
const API_URL = "https://atp11-gamevault.web.app/api";
const TOKEN_KEY = "gv_token";
const USER_KEY = "gv_user";

// Açıklama (Nedir / Ne yapar / Neden): Swagger/API'den alınan 30 kayıtlık tam katalog; API erişilemezse (ör. file:// ile açıldığında) katalog boş kalmasın, filtreleme ve arama her zaman çalışsın diye yedek veri olarak eklendi.
const FALLBACK_CATALOG = [
  { id: 1, title: "Minecraft", type: "Oyun", genre: "Sandbox", release_year: 2011, description: "Bloklarla hayal ettiğin dünyayı inşa et ve hayatta kal." },
  { id: 2, title: "Valorant", type: "Oyun", genre: "Taktiksel FPS", release_year: 2020, description: "5v5 karakter tabanlı rekabetçi nişancı oyunu." },
  { id: 3, title: "Rocket League", type: "Oyun", genre: "Spor / Yarış", release_year: 2015, description: "Roket motorlu arabalarla oynanan tempolu futbol oyunu." },
  { id: 4, title: "Stardew Valley", type: "Oyun", genre: "Simülasyon / RPG", release_year: 2016, description: "Kendi çiftliğini kurup kasaba hayatına katıldığın piksel oyun." },
  { id: 5, title: "Forza Horizon 5", type: "Oyun", genre: "Yarış", release_year: 2021, description: "Meksika haritasında geçen açık dünya otomobil yarışı." },
  { id: 6, title: "Hollow Knight", type: "Oyun", genre: "Macera / Platform", release_year: 2017, description: "Yeraltı krallığı Hallownest içinde geçen keşif ve platform oyunu." },
  { id: 7, title: "EA Sports FC 24", type: "Oyun", genre: "Spor", release_year: 2023, description: "Gerçekçi takımlar ve kariyer moduyla futbol simülasyonu." },
  { id: 8, title: "Portal 2", type: "Oyun", genre: "Bulmaca / Bilim Kurgu", release_year: 2011, description: "Portal silahıyla fizik tabanlı zeka bulmacaları çözme oyunu." },
  { id: 9, title: "Terraria", type: "Oyun", genre: "Macera / Sandbox", release_year: 2011, description: "2 boyutlu dünyada kazı, üretim ve keşif macerası." },
  { id: 10, title: "Celeste", type: "Oyun", genre: "Platform", release_year: 2018, description: "Zorlu dağ tırmanışını konu alan ödüllü platform oyunu." },
  { id: 11, title: "Hades", type: "Oyun", genre: "Aksiyon / Roguelike", release_year: 2020, description: "Mitolojik temalı hızlı tempolu aksiyon oyunu." },
  { id: 12, title: "Among Us", type: "Oyun", genre: "Parti / Strateji", release_year: 2018, description: "Uzay gemisinde takım çalışması ve sosyal çıkarım oyunu." },
  { id: 13, title: "League of Legends", type: "Oyun", genre: "MOBA", release_year: 2009, description: "5v5 strateji ve takım tabanlı çevrimiçi arena oyunu." },
  { id: 14, title: "Subnautica", type: "Oyun", genre: "Hayatta Kalma / Keşif", release_year: 2018, description: "Yabancı bir okyanus gezegeninde su altı keşif macerası." },
  { id: 15, title: "Arcane", type: "Dizi", genre: "Animasyon / Bilim Kurgu", release_year: 2021, description: "Piltover ve Zaun şehirleri arasındaki gerilimi anlatan ödüllü dizi." },
  { id: 16, title: "Stranger Things", type: "Dizi", genre: "Bilim Kurgu / Gizem", release_year: 2016, description: "1980lerde küçük bir kasabada yaşanan gizemli olaylar." },
  { id: 17, title: "Avatar: The Last Airbender", type: "Dizi", genre: "Animasyon / Macera", release_year: 2005, description: "Dört elementi yönetebilen Aang ve arkadaşlarının yolculuğu." },
  { id: 18, title: "Sherlock", type: "Dizi", genre: "Polisiye / Gizem", release_year: 2010, description: "Modern Londrada geçen zeka dolu dedektiflik hikayeleri." },
  { id: 19, title: "Wednesday", type: "Dizi", genre: "Gizem / Fantastik", release_year: 2022, description: "Nevermore Akademisinde gizemleri çözen Wednesday Addams." },
  { id: 20, title: "The Mandalorian", type: "Dizi", genre: "Bilim Kurgu / Macera", release_year: 2019, description: "Star Wars evreninde galaksinin dış sınırlarında bir macera." },
  { id: 21, title: "Cobra Kai", type: "Dizi", genre: "Aksiyon / Komedi", release_year: 2018, description: "Karate Kid hikayesinin yıllar sonraki devamı." },
  { id: 22, title: "Doctor Who", type: "Dizi", genre: "Bilim Kurgu", release_year: 2005, description: "TARDIS ile zaman ve uzayda yolculuk yapan Doktorun maceraları." },
  { id: 23, title: "Interstellar", type: "Film", genre: "Bilim Kurgu", release_year: 2014, description: "İnsanlığın geleceği için uzayın derinliklerine yapılan yolculuk." },
  { id: 24, title: "Inception", type: "Film", genre: "Bilim Kurgu / Gerilim", release_year: 2010, description: "Rüyaların içine girerek fikir yerleştirme operasyonu." },
  { id: 25, title: "Spider-Man: Into the Spider-Verse", type: "Film", genre: "Animasyon / Aksiyon", release_year: 2018, description: "Miles Morales ve paralel evrenlerdeki Örümcek Adamların hikayesi." },
  { id: 26, title: "The Dark Knight", type: "Film", genre: "Aksiyon / Süper Kahraman", release_year: 2008, description: "Batmanin Gotham şehrini korumak için verdiği mücadele." },
  { id: 27, title: "The Martian", type: "Film", genre: "Bilim Kurgu / Macera", release_year: 2015, description: "Marsta mahsur kalan bir astronotun bilimle hayatta kalma çabası." },
  { id: 28, title: "Spirited Away", type: "Film", genre: "Animasyon / Fantastik", release_year: 2001, description: "Büyülü bir ruhlar dünyasına adım atan Chihironun macerası." },
  { id: 29, title: "The Lord of the Rings: The Fellowship of the Ring", type: "Film", genre: "Fantastik / Macera", release_year: 2001, description: "Orta Dünyada Tek Yüzüğü yok etmek için başlayan büyük yolculuk." },
  { id: 30, title: "Ready Player One", type: "Film", genre: "Bilim Kurgu / Macera", release_year: 2018, description: "Sanal gerçeklik evreni OASIS içinde büyük hazine avı." },
];

// Açıklama (Nedir / Ne yapar): Katalog, kişisel liste, filtreler, oturum modu ve modal aksiyonunu tutan durum nesnesi.
const state = {
  games: [...FALLBACK_CATALOG],
  myList: [],
  selectedType: "Tümü",
  searchQuery: "",
  selectedStatus: "Tümü",
  authMode: "login",
  modalPrimaryAction: null,
};

// Açıklama (Neden kullandık): DOM elemanlarını tek seferde seçerek tekrar aramayı ve null hatalarını önler.
const els = {
  tabCatalogBtn: document.getElementById("tabCatalogBtn"),
  tabListBtn: document.getElementById("tabListBtn"),
  listCount: document.getElementById("listCount"),
  userBadge: document.getElementById("userBadge"),
  openAuthBtn: document.getElementById("openAuthBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  messageBox: document.getElementById("messageBox"),
  catalogSection: document.getElementById("catalogSection"),
  myListSection: document.getElementById("myListSection"),
  catalogGrid: document.getElementById("catalogGrid"),
  myListGrid: document.getElementById("myListGrid"),
  searchInput: document.getElementById("searchInput"),
  avgRating: document.getElementById("avgRating"),
  authModal: document.getElementById("authModal"),
  authLoginTab: document.getElementById("authLoginTab"),
  authRegisterTab: document.getElementById("authRegisterTab"),
  authForm: document.getElementById("authForm"),
  usernameGroup: document.getElementById("usernameGroup"),
  authUsername: document.getElementById("authUsername"),
  authEmail: document.getElementById("authEmail"),
  authPassword: document.getElementById("authPassword"),
  togglePasswordBtn: document.getElementById("togglePasswordBtn"),
  authSubmitBtn: document.getElementById("authSubmitBtn"),
  authCloseBtn: document.getElementById("authCloseBtn"),
  appModal: document.getElementById("appModal"),
  modalTitle: document.getElementById("modalTitle"),
  modalBody: document.getElementById("modalBody"),
  modalSecondaryBtn: document.getElementById("modalSecondaryBtn"),
  modalPrimaryBtn: document.getElementById("modalPrimaryBtn"),
};

// Açıklama (Ne yapar / Neden): Özel HTML karakterlerini kaçırarak XSS riskini engeller.
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Açıklama (Ne yapar / Neden): Arapça/Hintçe rakamları Latin rakamlara (0-9) çevirir; API ve sayısal puanlama uyumu için kullanılır.
function normalizeLatinDigits(input) {
  const arabicIndic = "٠١٢٣٤٥٦٧٨٩";
  const extendedArabicIndic = "۰۱۲۳۴۵۶۷۸۹";
  return String(input ?? "")
    .trim()
    .replace(/[٠-٩]/g, (ch) => String(arabicIndic.indexOf(ch)))
    .replace(/[۰-۹]/g, (ch) => String(extendedArabicIndic.indexOf(ch)));
}

// Açıklama (Ne yapar): Puanı normalize eder, sayıya çevirir ve 1-10 aralığında sınırlar.
function parseRatingInput(rawValue) {
  const normalized = normalizeLatinDigits(rawValue);
  if (normalized === "") return null;
  const num = Number(normalized);
  if (!Number.isFinite(num)) return null;
  return Math.min(10, Math.max(1, num));
}

// Açıklama (Ne yapar): Üst bildirim kutusunda Türkçe başarı veya hata mesajı gösterir.
function showMessage(text, isError = false) {
  if (!els.messageBox) return;
  els.messageBox.textContent = text;
  els.messageBox.className = isError ? "message-box error" : "message-box success";
  els.messageBox.hidden = false;
}

// Açıklama (Ne yapar): LocalStorage'dan JWT jetonunu okur.
function getToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

// Açıklama (Ne yapar / Neden): Kullanıcı verisini try/catch ile güvenli biçimde okur.
function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
}

// Açıklama (Ne yapar): Korumalı API çağrıları için Authorization başlığı üretir.
function authHeaders(includeJson = true) {
  const headers = {};
  if (includeJson) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

// Açıklama (Ne yapar): 409 çakışma, giriş uyarısı ve çıkış onayı için ortak modalı açar.
function openModal({ title, body, primaryText, secondaryText, onPrimary }) {
  els.modalTitle.textContent = title;
  els.modalBody.textContent = body;
  els.modalPrimaryBtn.textContent = primaryText || "Tamam";
  els.modalSecondaryBtn.textContent = secondaryText || "İptal";
  state.modalPrimaryAction = typeof onPrimary === "function" ? onPrimary : null;
  els.appModal.hidden = false;
}

// Açıklama (Ne yapar): Ortak modalı kapatır ve bekleyen aksiyonu sıfırlar.
function closeModal() {
  els.appModal.hidden = true;
  state.modalPrimaryAction = null;
}

// Açıklama (Ne yapar / Neden): Giriş yapılmadan Kişisel Listem'e veya Listeme Ekle'ye tıklandığında İptal ve Giriş Yap / Kayıt Ol düğmelerini içeren uyarı modalını açar.
function openAuthRequiredModal(messageText) {
  openModal({
    title: "Giriş Gerekli",
    body: messageText,
    primaryText: "Giriş Yap / Kayıt Ol",
    secondaryText: "İptal",
    onPrimary: () => {
      closeModal();
      setAuthMode("login");
      els.authModal.hidden = false;
    },
  });
}

// Açıklama (Ne yapar): Giriş Yap ve Kayıt Ol sekmeleri arasında geçiş yapar.
function setAuthMode(mode) {
  state.authMode = mode;
  const isRegister = mode === "register";
  els.authLoginTab.classList.toggle("active", !isRegister);
  els.authRegisterTab.classList.toggle("active", isRegister);
  els.usernameGroup.hidden = !isRegister;
  els.authSubmitBtn.textContent = isRegister ? "Kayıt Ol" : "Giriş Yap";
}

// Açıklama (Ne yapar / Neden): Giriş modalındaki şifre alanını göster/gizle (👁/🙈) düğmesine bağlar.
function bindPasswordToggle() {
  const input =
    els.authPassword ||
    document.querySelector('#authModal input[type="password"], #authModal input[type="text"][autocomplete*="password"]');
  const toggleBtn = els.togglePasswordBtn;
  if (!input || !toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggleBtn.setAttribute("aria-pressed", String(show));
    toggleBtn.textContent = show ? "🙈" : "👁";
  });
}

// Açıklama (Ne yapar / Neden): Katalog her zaman açıktır; Kişisel Listem sekmesi ise giriş yapılmamışsa İptal / Giriş Yap modalını açar.
function switchTab(tabName) {
  if (tabName === "list" && !getToken()) {
    openAuthRequiredModal("Kişisel listenizi görüntülemek ve düzenlemek için giriş yapmanız veya hesap oluşturmanız gerekiyor.");
    return;
  }

  const isCatalog = tabName === "catalog";
  els.catalogSection.hidden = !isCatalog;
  els.myListSection.hidden = isCatalog;
  els.tabCatalogBtn.classList.toggle("active", isCatalog);
  els.tabListBtn.classList.toggle("active", !isCatalog);
  if (!isCatalog && getToken()) {
    fetchMyList();
  }
}

// Açıklama (Ne yapar / Neden): Giriş isteğini try/catch ile sarar; ağ hatasında Uncaught promise hatasını önler.
async function loginUser(email, password) {
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showMessage(data.message || "E-posta veya şifre hatalı.", true);
      return null;
    }
    if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
    if (data.user) localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    els.authModal.hidden = true;
    syncSessionUI();
    await fetchMyList();
    showMessage("Başarıyla giriş yapıldı.", false);
    return data;
  } catch (err) {
    console.error("Login network error:", err);
    showMessage("Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.", true);
    return null;
  }
}

// Açıklama (Ne yapar / Neden): Kayıt isteğini try/catch ile korur ve 409 çakışmasını yönetir.
async function registerUser(username, email, password) {
  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 409) {
      showMessage(data.message || "Bu e-posta adresi zaten kayıtlı.", true);
      return null;
    }
    if (!res.ok) {
      showMessage(data.message || "Kayıt işlemi tamamlanamadı.", true);
      return null;
    }
    setAuthMode("login");
    showMessage("Kayıt başarılı. Şimdi giriş yapabilirsiniz.", false);
    return data;
  } catch (err) {
    console.error("Register network error:", err);
    showMessage("Kayıt sırasında ağ hatası oluştu. Lütfen daha sonra tekrar deneyin.", true);
    return null;
  }
}

// Açıklama (Ne yapar / Neden): Çıkış öncesi Türkçe onay modalı açar; onaylanırsa oturumu temizler ve Katalog sekmesine döner.
function handleLogoutClick() {
  openModal({
    title: "Çıkış Onayı",
    body: "Çıkış yapmak istediğinizden emin misiniz? Oturum jetonunuz bu cihazdan temizlenecek.",
    primaryText: "Evet, Çıkış Yap",
    secondaryText: "İptal",
    onPrimary: () => {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      state.myList = [];
      syncSessionUI();
      switchTab("catalog");
      renderCatalog();
      renderMyList();
      closeModal();
      showMessage("Oturumunuz güvenli şekilde kapatıldı.", false);
    },
  });
}

// Açıklama (Ne yapar): Oturum durumuna göre kullanıcı rozeti, Giriş Yap ve Çıkış düğmelerini günceller.
function syncSessionUI() {
  const token = getToken();
  const user = getUser();
  const loggedIn = Boolean(token);
  els.logoutBtn.hidden = !loggedIn;
  els.openAuthBtn.hidden = loggedIn;
  if (loggedIn) {
    const handle = user?.username ? `@${user.username}` : "@kullanici";
    els.userBadge.textContent = handle;
    els.userBadge.hidden = false;
  } else {
    els.userBadge.textContent = "";
    els.userBadge.hidden = true;
  }
}

// Açıklama (Ne yapar / Neden): API'den { count, data: [...] } biçimindeki kataloğu çeker; hata veya boş yanıtta 30 öğelik FALLBACK_CATALOG kullanır.
async function fetchGames() {
  els.catalogSection.hidden = false;
  try {
    const res = await fetch(`${API_URL}/games`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    const list = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.data)
      ? payload.data
      : payload.games || payload.items || [];
    state.games = list.length ? list : [...FALLBACK_CATALOG];
    renderCatalog();
  } catch (err) {
    console.error("Fetch games error (using fallback):", err);
    state.games = [...FALLBACK_CATALOG];
    renderCatalog();
  }
}

// Açıklama (Ne yapar): Kullanıcının kişisel listesini Bearer token ile GET /my-list üzerinden alır.
async function fetchMyList() {
  if (!getToken()) {
    state.myList = [];
    renderMyList();
    return;
  }
  try {
    const res = await fetch(`${API_URL}/my-list`, {
      headers: authHeaders(false),
    });
    if (res.status === 401) {
      showMessage("Oturum süreniz doldu. Lütfen tekrar giriş yapın.", true);
      return;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    state.myList = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.data)
      ? payload.data
      : payload.items || [];
    renderCatalog();
    renderMyList();
  } catch (err) {
    console.error("Fetch my-list error:", err);
    showMessage("Kişisel listeniz alınamadı.", true);
  }
}

// Açıklama (Ne yapar / Neden): Öğeyi POST /my-list ile ekler; giriş yoksa İptal / Giriş Yap modalını açar, 409 durumunda Türkçe modal gösterir.
async function addToMyList(gameId) {
  if (!getToken()) {
    openAuthRequiredModal("Bu öğeyi kişisel listenize eklemek için giriş yapmanız veya hesap oluşturmanız gerekiyor.");
    return;
  }
  try {
    const res = await fetch(`${API_URL}/my-list`, {
      method: "POST",
      headers: authHeaders(true),
      body: JSON.stringify({ game_id: Number(gameId), status: "istek" }),
    });
    const data = await res.json().catch(() => ({}));

    if (res.status === 409) {
      const serverNote = data?.message ? ` (${escapeHtml(data.message)})` : "";
      openModal({
        title: "Zaten Listede Mevcut",
        body: `Bu öğe zaten listenizde mevcut${serverNote}. Kaldırmak isterseniz Kişisel Listem bölümüne geçin.`,
        primaryText: "Kişisel Listem'e Git",
        secondaryText: "İptal / Kapat",
        onPrimary: () => {
          closeModal();
          switchTab("list");
        },
      });
      await fetchMyList();
      return;
    }

    if (res.status === 401) {
      showMessage("Yetkilendirme hatası (401). Lütfen tekrar giriş yapın.", true);
      return;
    }

    if (!res.ok) {
      showMessage(data.message || "Öğe listeye eklenemedi.", true);
      return;
    }

    await fetchMyList();
    showMessage("Öğe kişisel listenize eklendi.", false);
  } catch (err) {
    console.error("Add to my-list error:", err);
    showMessage("Ekleme sırasında bağlantı hatası oluştu.", true);
  }
}

// Açıklama (Ne yapar): Liste kaydını durum, normalize puan ve not ile PATCH /my-list/:id üzerinden günceller.
async function updateListItem(itemId, status, rawRating, note) {
  const rating = parseRatingInput(rawRating);
  try {
    const res = await fetch(`${API_URL}/my-list/${itemId}`, {
      method: "PATCH",
      headers: authHeaders(true),
      body: JSON.stringify({ status, rating, note }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showMessage(data.message || "Güncelleme başarısız oldu.", true);
      return;
    }
    await fetchMyList();
    showMessage("Kayıt güncellendi.", false);
  } catch (err) {
    console.error("Update list item error:", err);
    showMessage("Güncelleme sırasında bağlantı hatası oluştu.", true);
  }
}

// Açıklama (Ne yapar): Onay sonrası kaydı DELETE /my-list/:id ile siler.
async function deleteListItem(itemId) {
  if (!window.confirm("Bu öğeyi listenizden silmek istediğinize emin misiniz?")) return;
  try {
    const res = await fetch(`${API_URL}/my-list/${itemId}`, {
      method: "DELETE",
      headers: authHeaders(false),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      showMessage(data.message || "Silme işlemi başarısız oldu.", true);
      return;
    }
    await fetchMyList();
    showMessage("Öğe listeden silindi.", false);
  } catch (err) {
    console.error("Delete list item error:", err);
    showMessage("Silme sırasında bağlantı hatası oluştu.", true);
  }
}

// Açıklama (Ne yapar): Katalog kartlarını tür ve arama filtrelerine göre çizer (release_year ve year alanlarını destekler).
function renderCatalog() {
  const ownedIds = new Set(state.myList.map((item) => Number(item.game_id ?? item.gameId ?? item.id)));
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = state.games.filter((g) => {
    const matchesType = state.selectedType === "Tümü" || g.type === state.selectedType;
    const hay = `${g.title || ""} ${g.genre || ""} ${g.description || ""}`.toLowerCase();
    return matchesType && (!q || hay.includes(q));
  });

  if (!filtered.length) {
    els.catalogGrid.innerHTML = `<article class="card"><h3>Sonuç bulunamadı</h3><p>Filtre veya arama kriterini değiştirin.</p></article>`;
    return;
  }

  els.catalogGrid.innerHTML = filtered
    .map((g) => {
      const inList = ownedIds.has(Number(g.id));
      const year = g.release_year || g.year || "";
      return `
        <article class="card">
          <div class="meta">${escapeHtml(g.type || "Oyun")} · ${escapeHtml(year)}</div>
          <h3>${escapeHtml(g.title)}</h3>
          <div class="genre">${escapeHtml(g.genre || "")}</div>
          <p>${escapeHtml(g.description || "")}</p>
          <button
            class="btn ${inList ? "in-list" : "primary"}"
            data-add-id="${escapeHtml(g.id)}"
            type="button"
          >${inList ? "Listemde ✓" : "+ Listeme Ekle"}</button>
        </article>
      `;
    })
    .join("");
}

// Açıklama (Ne yapar): Kişisel liste kartlarını, sayaç rozetini ve ortalama puanı günceller.
function renderMyList() {
  els.listCount.textContent = String(state.myList.length);

  const rated = state.myList
    .map((item) => Number(item.rating))
    .filter((n) => Number.isFinite(n) && n > 0);
  const avg = rated.length ? (rated.reduce((a, b) => a + b, 0) / rated.length).toFixed(1) : "0.0";
  els.avgRating.textContent = avg;

  const visible = state.myList.filter(
    (item) => state.selectedStatus === "Tümü" || item.status === state.selectedStatus
  );

  els.myListGrid.innerHTML = visible
    .map((item) => {
      const id = item.id;
      const title = item.title || item.game_title || `Kayıt #${id}`;
      const status = item.status || "istek";
      const rating = item.rating ?? "";
      const note = item.note ?? "";
      return `
        <article class="card" data-item-id="${escapeHtml(id)}">
          <h3>${escapeHtml(title)}</h3>
          <select class="status-select">
            <option value="oynuyor" ${status === "oynuyor" ? "selected" : ""}>oynuyor</option>
            <option value="bitirdi" ${status === "bitirdi" ? "selected" : ""}>bitirdi</option>
            <option value="istek" ${status === "istek" ? "selected" : ""}>istek</option>
          </select>
          <input class="rating-input" type="text" inputmode="numeric" placeholder="Puan (1-10)" value="${escapeHtml(rating)}" />
          <input class="note-input" type="text" placeholder="Notunuz..." value="${escapeHtml(note)}" />
          <div class="card-actions">
            <button class="btn primary save-item-btn" type="button">Kaydet</button>
            <button class="btn danger delete-item-btn" type="button">Sil</button>
          </div>
        </article>
      `;
    })
    .join("");
}

// Açıklama (Ne yapar): Tüm UI olaylarını ve şifre göz düğmesini bağlar.
function bindEvents() {
  els.tabCatalogBtn.addEventListener("click", () => switchTab("catalog"));
  els.tabListBtn.addEventListener("click", () => switchTab("list"));
  els.openAuthBtn.addEventListener("click", () => {
    setAuthMode("login");
    els.authModal.hidden = false;
  });
  els.authCloseBtn.addEventListener("click", () => {
    els.authModal.hidden = true;
  });
  els.authLoginTab.addEventListener("click", () => setAuthMode("login"));
  els.authRegisterTab.addEventListener("click", () => setAuthMode("register"));
  els.logoutBtn.addEventListener("click", handleLogoutClick);

  els.authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = els.authEmail.value.trim();
    const password = els.authPassword.value;
    if (state.authMode === "register") {
      const username = els.authUsername.value.trim();
      await registerUser(username, email, password);
    } else {
      await loginUser(email, password);
    }
  });

  bindPasswordToggle();

  els.modalSecondaryBtn.addEventListener("click", closeModal);
  els.modalPrimaryBtn.addEventListener("click", () => {
    if (state.modalPrimaryAction) state.modalPrimaryAction();
    else closeModal();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.querySelectorAll("#catalogSection .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#catalogSection .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedType = btn.dataset.type;
      renderCatalog();
    });
  });

  document.querySelectorAll("#statusFilters .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#statusFilters .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedStatus = btn.dataset.status;
      renderMyList();
    });
  });

  els.catalogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-id]");
    if (btn) addToMyList(btn.dataset.addId);
  });

  els.myListGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-item-id]");
    if (!card) return;
    const id = card.dataset.itemId;

    if (e.target.closest(".save-item-btn")) {
      const status = card.querySelector(".status-select").value;
      const rating = card.querySelector(".rating-input").value;
      const note = card.querySelector(".note-input").value;
      updateListItem(id, status, rating, note);
    } else if (e.target.closest(".delete-item-btn")) {
      deleteListItem(id);
    }
  });
}

// Açıklama (Ne yapar): Uygulamayı başlatır; kataloğu hemen gösterir, API'den günceller ve oturum varsa listeyi yükler.
async function init() {
  syncSessionUI();
  bindEvents();
  renderCatalog();
  await fetchGames();
  if (getToken()) await fetchMyList();
}

init();
