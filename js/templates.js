/**
 * templates.js
 * "데이터 → HTML 문자열" 변환만 담당하는 순수 함수 모음.
 * - DOM을 직접 건드리지 않고, 상태도 바꾸지 않는다.
 * - main.js의 render 함수가 이 함수들의 결과를 innerHTML에 넣는다.
 *   (React의 "컴포넌트 = props를 받아 화면을 돌려주는 함수"와 같은 역할)
 */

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

// 언어 필터 버튼 하나
const createFilterButton = (language, isActive) => `
  <button type="button" class="filter-btn ${isActive ? "active" : ""}"
          data-filter="${escapeHTML(language)}" aria-pressed="${isActive}">
    ${escapeHTML(language)}
  </button>
`;
