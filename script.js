/* ===== 사이트 데이터 =====
   TODO: url이 "#"인 항목은 실제 링크로 교체 필요 */
const SITES = [
  // 🤖 생성형 AI 서비스
  { category: "genai", icon: "💬", title: "ChatGPT", desc: "OpenAI의 대표적인 생성형 AI 챗봇", url: "https://chatgpt.com" },
  { category: "genai", icon: "🧠", title: "Claude", desc: "Anthropic의 대화형 AI 어시스턴트", url: "https://claude.ai" },
  { category: "genai", icon: "✨", title: "Gemini", desc: "Google의 멀티모달 생성형 AI", url: "https://gemini.google.com" },
  { category: "genai", icon: "🐉", title: "Qwen", desc: "Alibaba의 오픈소스 기반 AI 챗봇", url: "https://chat.qwen.ai" },
  { category: "genai", icon: "🔍", title: "퍼플렉시티", desc: "실시간 검색 기반 AI 답변 엔진", url: "https://www.perplexity.ai" },

  // 💻 실습 도구
  { category: "tools", icon: "📓", title: "Google Colab", desc: "브라우저에서 실행하는 파이썬 노트북 환경", url: "https://colab.research.google.com" },
  { category: "tools", icon: "🔀", title: "OpenRouter", desc: "다양한 AI 모델을 하나의 API로 사용", url: "https://openrouter.ai" },
  { category: "tools", icon: "🐙", title: "GitHub", desc: "코드 저장과 협업을 위한 필수 플랫폼", url: "https://github.com" },
  { category: "tools", icon: "🔑", title: "OpenAI API Keys", desc: "OpenAI API 키 발급 및 관리 페이지", url: "https://platform.openai.com/api-keys" },
  { category: "tools", icon: "🌊", title: "Streamlit Apps", desc: "파이썬으로 만드는 데이터 웹앱 프레임워크", url: "https://streamlit.io" },

  // 🎨 UX/UI 디자인
  { category: "design", icon: "🎨", title: "Figma", desc: "협업 기반 UI/UX 디자인 툴", url: "https://figma.com" },
  { category: "design", icon: "🏀", title: "Dribbble", desc: "디자인 작품 레퍼런스 갤러리", url: "https://dribbble.com" },
  { category: "design", icon: "🌈", title: "Coolors", desc: "색상 팔레트를 빠르게 생성하는 도구", url: "https://coolors.co" },
  { category: "design", icon: "🖼️", title: "Canva", desc: "템플릿 기반 쉬운 디자인 편집 툴", url: "https://canva.com" },
  { category: "design", icon: "📐", title: "Material Design", desc: "Google 공식 디자인 시스템 가이드", url: "https://m3.material.io" },

  // 📚 수업 자료
  { category: "class", icon: "📄", title: "수업용 교안", desc: "수업 슬라이드와 자료 모음", url: "https://note26.colabstart.workers.dev/" },
  { category: "class", icon: "🖼️", title: "학생작품 갤러리", desc: "수강생 프로젝트 결과물 전시", url: "https://class-project-gallery-2606.vercel.app/" },
  // TODO: 아래 3개 항목은 실제 링크로 교체 필요
  { category: "class", icon: "📖", title: "용어사전", desc: "AI 프로젝트 필수 용어 정리", url: "#" },
  { category: "class", icon: "👨‍💻", title: "수강생 깃허브", desc: "수강생별 저장소 링크 모음", url: "#" },
  { category: "class", icon: "🐛", title: "이슈로그", desc: "수업 중 발생한 오류와 해결 기록", url: "#" },

  // 📊 정보/유틸리티
  { category: "info", icon: "📰", title: "AI 뉴스", desc: "최신 AI 산업 동향 브리핑", url: "https://ai-new.up.railway.app/" },
  { category: "info", icon: "📈", title: "경제 뉴스", desc: "경제·비즈니스 핵심 뉴스 모음", url: "https://biz-news-2607.up.railway.app/" },
  { category: "info", icon: "▶️", title: "유튜브 인사이트", desc: "유튜브 콘텐츠 분석 인사이트", url: "https://yt-insight-100m-2608.vercel.app/" },
  { category: "info", icon: "🔗", title: "URL 줄이기", desc: "긴 링크를 짧게 만드는 유틸", url: "https://biz-link.click/" },
  { category: "info", icon: "💥", title: "코드붐", desc: "수업 연계 코드 학습 자료", url: "https://frontierall.github.io/CodeBom-2608/" },
];

/* ===== 사용자 추가 사이트 (localStorage 저장) ===== */
const STORAGE_KEY = "customSites";

function loadCustomSites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCustomSites(sites) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sites));
}

let customSites = loadCustomSites();

function allSites() {
  return [...SITES, ...customSites];
}

/* ===== 카드 렌더링 ===== */
const grid = document.getElementById("grid");
let currentCategory = "all";
let currentQuery = "";

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

function render() {
  let list = allSites();

  if (currentCategory !== "all") list = list.filter((s) => s.category === currentCategory);
  if (currentQuery) {
    const q = currentQuery.toLowerCase();
    list = list.filter((s) => s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    grid.innerHTML = '<p class="empty-msg">검색 결과가 없습니다. 다른 키워드로 검색해 보세요. 😢</p>';
    return;
  }

  grid.innerHTML = list
    .map((s) => {
      const pending = s.url === "#";
      const host = pending ? "링크 준비중" : new URL(s.url).hostname.replace(/^www\./, "");
      const delBtn = s.custom
        ? `<button class="card-delete" data-url="${escapeHtml(s.url)}" title="삭제" aria-label="${escapeHtml(s.title)} 삭제">✕</button>`
        : "";
      return `
        <div class="card-wrap">
          <a class="card${pending ? " is-pending" : ""}" href="${pending ? "javascript:void(0)" : escapeHtml(s.url)}"
             ${pending ? "" : 'target="_blank" rel="noopener noreferrer"'}>
            <div class="card-top">
              <span class="card-icon">${s.icon || "🔗"}</span>
              ${pending ? '<span class="badge-pending">링크 준비중</span>' : ""}
            </div>
            <h2 class="card-title">${escapeHtml(s.title)}</h2>
            <p class="card-desc">${escapeHtml(s.desc)}</p>
            <span class="card-host">${pending ? "🚧 " : "🔗 "}${escapeHtml(host)}</span>
          </a>
          ${delBtn}
        </div>`;
    })
    .join("");
}

/* ===== 탭 필터링 ===== */
const tabs = document.getElementById("tabs");

tabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (!tab) return;

  document.querySelectorAll(".tab").forEach((t) => {
    t.classList.toggle("is-active", t === tab);
    t.setAttribute("aria-selected", t === tab);
  });
  currentCategory = tab.dataset.category;
  render();
});

/* ===== 검색 ===== */
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  currentQuery = searchInput.value.trim();
  render();
});

/* ===== 사이트 추가 모달 ===== */
const modalOverlay = document.getElementById("modalOverlay");
const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const addForm = document.getElementById("addForm");
const siteTitle = document.getElementById("siteTitle");
const siteDesc = document.getElementById("siteDesc");
const siteUrl = document.getElementById("siteUrl");
const siteCategory = document.getElementById("siteCategory");
const formError = document.getElementById("formError");

function openModal() {
  modalOverlay.hidden = false;
  siteTitle.focus();
}

function closeModal() {
  modalOverlay.hidden = true;
  addForm.reset();
  formError.hidden = true;
}

addBtn.addEventListener("click", openModal);
cancelBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalOverlay.hidden) closeModal();
});

addForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const url = siteUrl.value.trim();
  const normalized = url.startsWith("http") ? url : `https://${url}`;

  // 중복 URL 확인
  if (allSites().some((s) => s.url === normalized)) {
    formError.hidden = false;
    return;
  }

  customSites.push({
    category: siteCategory.value,
    icon: "🔗",
    title: siteTitle.value.trim(),
    desc: siteDesc.value.trim() || "직접 추가한 사이트입니다.",
    url: normalized,
    custom: true,
  });
  saveCustomSites(customSites);
  closeModal();
  render();
});

/* ===== 사용자 사이트 삭제 ===== */
grid.addEventListener("click", (e) => {
  const delBtn = e.target.closest(".card-delete");
  if (!delBtn) return;
  e.preventDefault();

  const url = delBtn.dataset.url;
  if (!confirm("이 사이트를 목록에서 삭제할까요?")) return;

  customSites = customSites.filter((s) => s.url !== url);
  saveCustomSites(customSites);
  render();
});

/* ===== 다크모드 토글 ===== */
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// 저장된 테마 복원 (없으면 시스템 설정 따름)
const savedTheme = localStorage.getItem("theme");
const initialTheme = savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.dataset.theme = initialTheme;
themeToggle.textContent = initialTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
});

/* ===== 맨 위로 가기 ===== */
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("is-visible", window.scrollY > 300);
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===== 초기 렌더링 (기본: 전체) ===== */
render("all");

