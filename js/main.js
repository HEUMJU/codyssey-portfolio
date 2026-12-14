/**
 * main.js
 * 모든 기능은 같은 패턴을 따른다.
 *   사용자 이벤트 → 상태(state) 변경 → render 함수가 DOM 업데이트
 * (React의 setState → 리렌더링 흐름을 손으로 구현한 것)
 */

/* =========================================================
   0. DOM 요소 선택
   ========================================================= */
const root = document.documentElement;
const header = document.querySelector("#header");
const navMenu = document.querySelector("#nav-menu");
const hamburger = document.querySelector("#hamburger");
const themeToggle = document.querySelector("#theme-toggle");
const scrollTopBtn = document.querySelector("#scroll-top");
const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
const revealElements = document.querySelectorAll(".reveal");
const typingText = document.querySelector("#typing-text");
const projectsContainer = document.querySelector("#projects-container");
const filtersContainer = document.querySelector("#project-filters");
const contactForm = document.querySelector("#contact-form");
const formSuccess = document.querySelector("#form-success");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   1. 다크 모드  [상태 → 렌더링 흐름 ①]
   클릭 → themeState.theme 변경 → data-theme 속성/아이콘 변경
   ========================================================= */
const THEME_KEY = "theme";
const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

// 저장된 설정이 있으면 그 값을, 없으면 시스템 설정(prefers-color-scheme)을 따른다.
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return systemDarkQuery.matches ? "dark" : "light";
};

const themeState = { theme: getInitialTheme() };

const renderTheme = () => {
  const { theme } = themeState;
  const isDark = theme === "dark";

  root.setAttribute("data-theme", theme);
  themeToggle.innerHTML = isDark
    ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
    : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
};

const setTheme = (nextTheme, { save = true } = {}) => {
  themeState.theme = nextTheme;
  if (save) localStorage.setItem(THEME_KEY, nextTheme);
  renderTheme();
};

themeToggle.addEventListener("click", () => {
  setTheme(themeState.theme === "dark" ? "light" : "dark");
});

// 사용자가 직접 고른 적이 없다면 OS 테마 변경을 실시간으로 따라간다.
systemDarkQuery.addEventListener("change", (event) => {
  if (localStorage.getItem(THEME_KEY)) return;
  setTheme(event.matches ? "dark" : "light", { save: false });
});

renderTheme();

/* =========================================================
   2. 햄버거 메뉴 & 부드러운 스크롤
   ========================================================= */
const closeMenu = () => {
  navMenu.classList.remove("active");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
  hamburger.setAttribute("aria-label", "메뉴 열기");
};

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  const isOpen = hamburger.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", String(isOpen));
  hamburger.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// 페이지 내 앵커 링크 → 해당 섹션으로 부드럽게 이동
anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault(); // 기본 "점프" 이동을 막고
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" }); // 직접 스크롤
    history.pushState(null, "", targetId); // 주소창 해시는 유지
    closeMenu();
  });
});

/* =========================================================
   3. 스크롤 이벤트: 네비게이션 배경 / 맨 위로 버튼
   ========================================================= */
const { navScrollThreshold, scrollTopThreshold } = CONFIG;
let isTicking = false;

const renderOnScroll = () => {
  const { scrollY } = window;
  header.classList.toggle("scrolled", scrollY >= navScrollThreshold);
  scrollTopBtn.classList.toggle("visible", scrollY >= scrollTopThreshold);
  isTicking = false;
};

// scroll 이벤트는 매우 자주 발생하므로 프레임당 한 번만 처리
window.addEventListener("scroll", () => {
  if (isTicking) return;
  isTicking = true;
  window.requestAnimationFrame(renderOnScroll);
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
});

renderOnScroll();

/* =========================================================
   4. 스크롤 애니메이션 (Intersection Observer)
   ========================================================= */
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("show");
        observer.unobserve(target); // 한 번 나타나면 더 이상 관찰하지 않음
      });
    },
    { threshold: CONFIG.revealThreshold }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("show"));
}

/* =========================================================
   5. Hero 타이핑 효과 (보너스)
   ========================================================= */
const startTyping = (phrases) => {
  if (prefersReducedMotion) {
    typingText.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];
    charIndex += isDeleting ? -1 : 1;
    typingText.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? 40 : 90;
    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1800; // 다 쓴 뒤 잠깐 멈춤
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };

  tick();
};

startTyping(CONFIG.typingPhrases);

/* =========================================================
   6. Projects: GitHub API 연동  [상태 → 렌더링 흐름 ②, ④]
   API 호출 → status(loading/success/error) 변경 → 섹션 렌더링
   필터 클릭 → filter 변경 → 카드 목록 렌더링
   ========================================================= */
const { githubUsername, cacheDuration } = CONFIG;
const API_URL = `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`;
const CACHE_KEY = `github-repos-${githubUsername}`;
const ALL = "All";

const projectState = {
  status: "idle", // idle | loading | success | error
  repos: [],
  filter: ALL,
  errorMessage: "",
};

// 상태를 바꾸는 유일한 통로: 바꾸고 나면 항상 다시 그린다.
const setProjectState = (nextState) => {
  Object.assign(projectState, nextState);
  renderProjects();
};

// API 데이터는 외부 입력이므로 innerHTML에 넣기 전에 이스케이프한다. (XSS 방지)
const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString("ko-KR", { year: "numeric", month: "short", day: "numeric" });

// 저장소 객체 하나 → 카드 HTML 문자열 (구조분해 할당 + 템플릿 리터럴)
const createProjectCard = ({ name, description, url, language, stars, forks, updatedAt }) => `
  <article class="project-card">
    <h3 class="project-card__title">${escapeHTML(name)}</h3>
    <p class="project-card__desc">${escapeHTML(description ?? "설명이 등록되지 않은 저장소입니다.")}</p>
    <ul class="project-card__meta">
      <li><i class="fa-solid fa-code" aria-hidden="true"></i> ${escapeHTML(language ?? "기타")}</li>
      <li><i class="fa-regular fa-star" aria-hidden="true"></i> ${stars}</li>
      <li><i class="fa-solid fa-code-fork" aria-hidden="true"></i> ${forks}</li>
      <li><i class="fa-regular fa-clock" aria-hidden="true"></i> ${formatDate(updatedAt)}</li>
    </ul>
    <a href="${escapeHTML(url)}" class="project-card__link" target="_blank" rel="noopener noreferrer">
      GitHub에서 보기 <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
    </a>
  </article>
`;

const loadingTemplate = () => `
  <div class="status status--loading" role="status">
    <div class="spinner" aria-hidden="true"></div>
    <p>로딩 중...</p>
  </div>
`;

const errorTemplate = (message) => `
  <div class="status status--error" role="alert">
    <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
    <p><strong>프로젝트를 불러올 수 없습니다.</strong></p>
    <p>${escapeHTML(message)}</p>
    <button type="button" class="btn btn--primary" data-action="retry">다시 시도</button>
  </div>
`;

const emptyTemplate = () => `
  <div class="status status--empty">
    <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
    <p>표시할 프로젝트가 없습니다.</p>
  </div>
`;

const renderFilters = () => {
  const { status, repos, filter } = projectState;

  if (status !== "success" || repos.length === 0) {
    filtersContainer.innerHTML = "";
    return;
  }

  // 저장소에 쓰인 언어 목록 (중복 제거, 언어 없는 저장소 제외)
  const languages = [ALL, ...new Set(repos.map(({ language }) => language).filter(Boolean))];

  filtersContainer.innerHTML = languages
    .map(
      (language) => `
        <button type="button" class="filter-btn ${language === filter ? "active" : ""}"
                data-filter="${escapeHTML(language)}" aria-pressed="${language === filter}">
          ${escapeHTML(language)}
        </button>`
    )
    .join("");
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;

  renderFilters();

  if (status === "loading") {
    projectsContainer.innerHTML = loadingTemplate();
    return;
  }

  if (status === "error") {
    projectsContainer.innerHTML = errorTemplate(errorMessage);
    return;
  }

  if (status === "success") {
    const visibleRepos = filter === ALL ? repos : repos.filter(({ language }) => language === filter);

    projectsContainer.innerHTML =
      visibleRepos.length === 0 ? emptyTemplate() : visibleRepos.map(createProjectCard).join("");
  }
};

// sessionStorage 캐시: 새로고침할 때마다 API를 호출해 레이트 리밋(시간당 60회)에 걸리지 않도록
const readCache = () => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (!cached) return null;
    const { savedAt, repos } = cached;
    return Date.now() - savedAt < cacheDuration ? repos : null;
  } catch {
    return null;
  }
};

const writeCache = (repos) => {
  sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }));
};

// 응답 상태 코드 → 사용자에게 보여줄 메시지
const getErrorMessage = (response) => {
  const { status, headers } = response;

  if (status === 403 || status === 429) {
    const resetAt = Number(headers.get("x-ratelimit-reset")) * 1000;
    const resetText = resetAt
      ? ` (${new Date(resetAt).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })} 이후 가능)`
      : "";
    return `GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해주세요.${resetText}`;
  }
  if (status === 404) return `GitHub 사용자 '${githubUsername}'를 찾을 수 없습니다.`;
  return `서버가 오류를 반환했습니다. (HTTP ${status})`;
};

// 데모용: ?demo=loading | error | empty 로 각 상태 화면을 바로 확인할 수 있다.
const demoState = new URLSearchParams(window.location.search).get("demo");

const fetchRepos = async () => {
  setProjectState({ status: "loading", errorMessage: "" });

  if (demoState === "loading") return;
  if (demoState === "error") {
    setProjectState({ status: "error", errorMessage: "데모용 에러 상태입니다." });
    return;
  }
  if (demoState === "empty") {
    setProjectState({ status: "success", repos: [], filter: ALL });
    return;
  }

  const cachedRepos = readCache();
  if (cachedRepos) {
    setProjectState({ status: "success", repos: cachedRepos, filter: ALL });
    return;
  }

  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (!response.ok) throw new Error(getErrorMessage(response));

    const data = await response.json();

    // 포크한 저장소는 제외하고, 화면에 필요한 값만 꺼내서 새 객체로 변환
    const repos = data
      .filter(({ fork }) => !fork)
      .map(({ name, description, html_url, language, stargazers_count, forks_count, updated_at }) => ({
        name,
        description,
        url: html_url,
        language,
        stars: stargazers_count,
        forks: forks_count,
        updatedAt: updated_at,
      }));

    writeCache(repos);
    setProjectState({ status: "success", repos, filter: ALL });
  } catch (error) {
    const message =
      error instanceof TypeError ? "네트워크 연결을 확인해주세요." : error.message;
    setProjectState({ status: "error", errorMessage: message });
  }
};

// 이벤트 위임: 동적으로 생성되는 버튼에도 리스너가 동작하도록 부모에 한 번만 연결
projectsContainer.addEventListener("click", (event) => {
  if (event.target.closest('[data-action="retry"]')) fetchRepos();
});

filtersContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  setProjectState({ filter: button.dataset.filter });
});

fetchRepos();

/* =========================================================
   7. Contact 폼 유효성 검사  [상태 → 렌더링 흐름 ③]
   입력 → formState(values/errors) 변경 → 에러 메시지 표시/숨김
   ========================================================= */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  name: (value) => {
    if (!value.trim()) return "이름을 입력해주세요.";
    if (value.trim().length < 2) return "이름은 2자 이상 입력해주세요.";
    return "";
  },
  email: (value) => {
    if (!value.trim()) return "이메일을 입력해주세요.";
    if (!EMAIL_REGEX.test(value.trim())) return "올바른 이메일 형식이 아닙니다. (예: you@example.com)";
    return "";
  },
  message: (value) => {
    if (!value.trim()) return "메시지를 입력해주세요.";
    if (value.trim().length < 10) return "메시지는 10자 이상 입력해주세요.";
    return "";
  },
};

const FIELDS = Object.keys(validators);

const createInitialFormState = () => ({
  values: { name: "", email: "", message: "" },
  errors: { name: "", email: "", message: "" },
  touched: { name: false, email: false, message: false }, // 한 번이라도 검사한 필드
  successMessage: "",
});

let formState = createInitialFormState();

const renderField = (field) => {
  const input = contactForm.querySelector(`#${field}`);
  const errorEl = contactForm.querySelector(`#${field}-error`);
  const error = formState.errors[field];
  const isTouched = formState.touched[field];

  errorEl.textContent = isTouched ? error : "";
  input.classList.toggle("invalid", isTouched && Boolean(error));
  input.classList.toggle("valid", isTouched && !error);
  input.setAttribute("aria-invalid", String(isTouched && Boolean(error)));
};

const renderForm = () => {
  FIELDS.forEach(renderField);
  formSuccess.textContent = formState.successMessage;
};

const validateField = (field) => {
  formState.errors[field] = validators[field](formState.values[field]);
};

// input 이벤트: 값 상태 갱신, 이미 검사한 필드는 입력할 때마다 다시 검사
contactForm.addEventListener("input", (event) => {
  const { name: field, value } = event.target;
  if (!FIELDS.includes(field)) return;

  formState.values[field] = value;
  formState.successMessage = "";
  if (formState.touched[field]) validateField(field);
  renderForm();
});

// 입력칸을 벗어날 때 처음으로 검사 (타이핑 도중에 에러가 뜨지 않도록)
contactForm.addEventListener("focusout", (event) => {
  const { name: field } = event.target;
  if (!FIELDS.includes(field) || !formState.values[field]) return;

  formState.touched[field] = true;
  validateField(field);
  renderForm();
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출 동작) 방지

  FIELDS.forEach((field) => {
    formState.touched[field] = true;
    validateField(field);
  });

  const firstInvalidField = FIELDS.find((field) => formState.errors[field]);

  if (firstInvalidField) {
    renderForm();
    contactForm.querySelector(`#${firstInvalidField}`).focus();
    return;
  }

  const { name } = formState.values;
  contactForm.reset();
  formState = createInitialFormState();
  formState.successMessage = `${name.trim()}님, 메시지가 전송되었습니다. 감사합니다! 🎉`;
  renderForm();
});

/* =========================================================
   8. Footer
   ========================================================= */
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#github-link").href = `https://github.com/${githubUsername}`;
