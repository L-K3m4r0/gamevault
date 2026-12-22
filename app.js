const API_BASE = "https://atp11-gamevault.web.app";
const TOKEN_KEY = "gv_token";

let state = {
  token: localStorage.getItem(TOKEN_KEY) || "",
  user: null,
  type: "",
  search: "",
  statusFilter: "",
  catalog: [],
  myList: []
};

const el = (id) => document.getElementById(id);

function showToast(text) {
  const div = document.createElement("div");
  div.className = "toast";
  div.textContent = text;
  el("toastContainer").appendChild(div);
  setTimeout(() => div.remove(), 3000);
}

function showMessage(text) {
  const box = el("messageBox");
  if (!text) {
    box.classList.add("hidden");
    box.textContent = "";
    return;
  }
  box.textContent = text;
  box.classList.remove("hidden");
}

function authHeaders(extra = {}) {
  const headers = { ...extra };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  return headers;
}

/* Modal & Gate Controls */
function openAuthModal({ showGate = false, gateText = "" } = {}) {
  const modal = el("authModal");
  const gate = el("authGateNotice");
  const formsWrapper = el("authFormsWrapper");

  if (showGate) {
    el("gateNoticeText").textContent =
      gateText || "Kişisel listenizi görüntülemek veya eklemek için önce giriş yapmalısınız.";
    gate.classList.remove("hidden");
    formsWrapper.classList.add("hidden");
  } else {
    gate.classList.add("hidden");
    formsWrapper.classList.remove("hidden");
  }

  modal.classList.remove("hidden");
}

function closeAuthModal() {
  el("authModal").classList.add("hidden");
}

function setAuthMode(mode) {
  const isLogin = mode === "login";
  el("showLoginTab").classList.toggle("active", isLogin);
  el("showRegisterTab").classList.toggle("active", !isLogin);
  el("loginForm").classList.toggle("hidden", !isLogin);
  el("registerForm").classList.toggle("hidden", isLogin);
}

function updateAuthUI() {
  const loggedIn = Boolean(state.user);
  el("userBadge").classList.toggle("hidden", !loggedIn);
  el("logoutBtn").classList.toggle("hidden", !loggedIn);
  el("openLoginBtn").classList.toggle("hidden", loggedIn);

  if (loggedIn) {
    el("userBadge").textContent = `@${state.user.username}`;
    closeAuthModal();
  }
}

/* Navigation */
function switchTab(tab) {
  const isCatalog = tab === "catalog";

  if (!isCatalog && !state.token) {
    openAuthModal({
      showGate: true,
      gateText: "Kişisel liste oluşturmak veya görüntülemek için önce giriş yapmalısınız."
    });
    return;
  }

  el("tabCatalogBtn").classList.toggle("active", isCatalog);
  el("tabMyListBtn").classList.toggle("active", !isCatalog);
  el("catalogSection").classList.toggle("hidden", !isCatalog);
  el("myListSection").classList.toggle("hidden", isCatalog);

  if (!isCatalog) {
    loadMyList();
  }
}

/* Catalog */
async function loadCatalog() {
  const params = new URLSearchParams();
  if (state.type) params.set("type", state.type);
  if (state.search.trim()) params.set("q", state.search.trim());

  const query = params.toString();
  const url = query ? `${API_BASE}/api/games?${query}` : `${API_BASE}/api/games`;

  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) {
    showMessage(data.error || "Katalog yüklenemedi.");
    return;
  }

  state.catalog = data.data || [];
  renderCatalog();
}

function renderCatalog() {
  const myGameIds = new Set(state.myList.map((item) => item.game_id));
  const grid = el("catalogGrid");
  grid.innerHTML = "";

  if (!state.catalog.length) {
    grid.innerHTML = `<p class="card-desc">Aramanıza uygun içerik bulunamadı.</p>`;
    return;
  }

  for (const item of state.catalog) {
    const inList = myGameIds.has(item.id);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-meta">${escapeHtml(item.type)} · ${item.release_year}</div>
      <h3 class="card-title">${escapeHtml(item.title)}</h3>
      <div class="card-genre">${escapeHtml(item.genre)}</div>
      <p class="card-desc">${escapeHtml(item.description)}</p>
      <button class="card-btn ${inList ? "in-list" : ""}" data-id="${item.id}" type="button">
        ${inList ? "Listemde ✓" : "+ Listeme Ekle"}
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => addToMyList(item.id));
    grid.appendChild(card);
  }
}

/* Personal List */
async function addToMyList(gameId) {
  if (!state.token) {
    openAuthModal({
      showGate: true,
      gateText: "Listeye eklemek için önce giriş yapmalısınız."
    });
    return;
  }

  const res = await fetch(`${API_BASE}/api/my-list`, {
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ game_id: Number(gameId), status: "istek" })
  });
  const data = await res.json();

  if (!res.ok) {
    if (res.status === 401) {
      logout(true);
      openAuthModal({ showGate: true, gateText: "Oturumunuz sona erdi. Lütfen tekrar giriş yapın." });
      return;
    }
    showToast(data.message || data.error || `Hata (${res.status})`);
    return;
  }

  showToast("Kişisel listenize eklendi.");
  await loadMyList();
}

async function loadMyList() {
  if (!state.token) {
    el("myListCount").textContent = "0";
    return;
  }

  const res = await fetch(`${API_BASE}/api/my-list`, { headers: authHeaders() });
  if (res.status === 401) {
    logout(true);
    return;
  }

  const data = await res.json();
  if (!res.ok) {
    showMessage(data.error || "Kişisel liste alınamadı.");
    return;
  }

  state.myList = data.data || [];
  el("myListCount").textContent = String(state.myList.length);
  renderStats();
  renderMyList();
  renderCatalog();
}

function renderStats() {
  const total = state.myList.length;
  const completed = state.myList.filter((i) => i.status === "bitirdi").length;
  const ratings = state.myList
    .map((i) => i.rating)
    .filter((r) => typeof r === "number" && !Number.isNaN(r));

  const avg = ratings.length
    ? (ratings.reduce((sum, val) => sum + val, 0) / ratings.length).toFixed(1)
    : "-";

  el("statTotal").textContent = String(total);
  el("statCompleted").textContent = String(completed);
  el("statAvg").textContent = avg;
}

function renderMyList() {
  const grid = el("myListGrid");
  grid.innerHTML = "";

  const catalogMap = new Map(state.catalog.map((g) => [g.id, g]));
  const filtered = state.statusFilter
    ? state.myList.filter((i) => i.status === state.statusFilter)
    : state.myList;

  if (!filtered.length) {
    grid.innerHTML = `<p class="card-desc">Bu filtrede kayıt bulunmuyor.</p>`;
    return;
  }

  for (const item of filtered) {
    const meta = catalogMap.get(item.game_id);
    const title = item.title || meta?.title || `İçerik #${item.game_id}`;
    const type = item.type || meta?.type || "";

    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div>
        <strong>${escapeHtml(title)}</strong>
        <div class="card-meta">${escapeHtml(type)}</div>
      </div>
      <select class="status-select" aria-label="Durum">
        <option value="istek" ${item.status === "istek" ? "selected" : ""}>istek</option>
        <option value="oynuyor" ${item.status === "oynuyor" ? "selected" : ""}>oynuyor</option>
        <option value="bitirdi" ${item.status === "bitirdi" ? "selected" : ""}>bitirdi</option>
      </select>
      <input
        class="rating-input"
        type="number"
        min="1"
        max="10"
        placeholder="Puan (1-10)"
        value="${item.rating ?? ""}"
      />
      <input
        class="note-input"
        type="text"
        placeholder="Notunuz..."
        value="${escapeHtml(item.note ?? "")}"
      />
      <div class="list-actions">
        <button class="btn-emerald save-btn" type="button">Kaydet</button>
        <button class="btn-danger del-btn" type="button">Sil</button>
      </div>
    `;

    row.querySelector(".save-btn").addEventListener("click", () => {
      const status = row.querySelector(".status-select").value;
      const rawRating = row.querySelector(".rating-input").value.trim();
      const rating = rawRating === "" ? null : Number(rawRating);
      const note = row.querySelector(".note-input").value.trim();
      updateListItem(item.id, { status, rating, note });
    });

    row.querySelector(".del-btn").addEventListener("click", () => deleteListItem(item.id));
    grid.appendChild(row);
  }
}

async function updateListItem(id, payload) {
  const res = await fetch(`${API_BASE}/api/my-list/${id}`, {
    method: "PATCH",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload)
  });
  const data = await res.json();

  if (!res.ok) {
    showToast(data.message || data.error || "Güncellenemedi.");
    return;
  }

  showToast("Kayıt güncellendi.");
  await loadMyList();
}

async function deleteListItem(id) {
  if (!confirm("Bu kaydı kişisel listenizden silmek istediğinize emin misiniz?")) return;

  const res = await fetch(`${API_BASE}/api/my-list/${id}`, {
    method: "DELETE",
    headers: authHeaders()
  });
  const data = await res.json();

  if (!res.ok) {
    showToast(data.message || data.error || "Silinemedi.");
    return;
  }

  showToast("Kayıt silindi.");
  await loadMyList();
}

/* Auth & Session */
async function restoreSession() {
  if (!state.token) return;

  const res = await fetch(`${API_BASE}/api/me`, { headers: authHeaders() });
  if (!res.ok) {
    logout(true);
    return;
  }

  const data = await res.json();
  state.user = data.user || data.data || data;
  showMessage("");
  updateAuthUI();
  await loadMyList();
}

function logout(silent = false) {
  localStorage.removeItem(TOKEN_KEY);
  state.token = "";
  state.user = null;
  state.myList = [];
  el("myListCount").textContent = "0";
  switchTab("catalog");
  updateAuthUI();
  renderCatalog();
  if (!silent) showToast("Çıkış yapıldı.");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/* Event Listeners */
el("tabCatalogBtn").addEventListener("click", () => switchTab("catalog"));
el("tabMyListBtn").addEventListener("click", () => switchTab("mylist"));
el("openLoginBtn").addEventListener("click", () => {
  setAuthMode("login");
  openAuthModal({ showGate: false });
});
el("logoutBtn").addEventListener("click", () => logout(false));

el("closeModalXBtn").addEventListener("click", closeAuthModal);
el("gateCancelBtn").addEventListener("click", closeAuthModal);
el("cancelLoginBtn").addEventListener("click", closeAuthModal);
el("cancelRegisterBtn").addEventListener("click", closeAuthModal);

el("authModal").addEventListener("click", (e) => {
  if (e.target === el("authModal")) closeAuthModal();
});

el("gateLoginBtn").addEventListener("click", () => {
  setAuthMode("login");
  el("authGateNotice").classList.add("hidden");
  el("authFormsWrapper").classList.remove("hidden");
});

el("showLoginTab").addEventListener("click", () => setAuthMode("login"));
el("showRegisterTab").addEventListener("click", () => setAuthMode("register"));

el("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("");

  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: el("loginEmail").value.trim(),
      password: el("loginPassword").value
    })
  });
  const data = await res.json();

  if (!res.ok) {
    showToast(data.message || data.error || "Giriş başarısız.");
    return;
  }

  state.token = data.token;
  state.user = data.user;
  localStorage.setItem(TOKEN_KEY, data.token);
  updateAuthUI();
  showToast("Giriş başarılı!");
  await loadMyList();
});

el("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("");

  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: el("regUsername").value.trim(),
      email: el("regEmail").value.trim(),
      password: el("regPassword").value
    })
  });
  const data = await res.json();

  if (!res.ok) {
    showToast(data.message || data.error || "Kayıt başarısız.");
    return;
  }

  showToast("Kayıt başarılı! Şimdi giriş yapabilirsiniz.");
  setAuthMode("login");
});

document.querySelectorAll("#typeFilters .filter-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#typeFilters .filter-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.type = btn.dataset.type || "";
    loadCatalog();
  });
});

document.querySelectorAll("#statusFilters .filter-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#statusFilters .filter-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.statusFilter = btn.dataset.status || "";
    renderMyList();
  });
});

el("searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  loadCatalog();
});

/* Init */
(async function init() {
  await loadCatalog();
  await restoreSession();
})();
