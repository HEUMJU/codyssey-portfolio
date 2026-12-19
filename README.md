# HEUMJU 포트폴리오 웹사이트

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오입니다.
모든 기능은 **이벤트 → 상태 변경 → render 함수 → 화면** 하나의 흐름으로 동작합니다.

| | |
| --- | --- |
| **배포 URL** | https://heumju.github.io/codyssey-portfolio/ |
| **저장소** | https://github.com/HEUMJU/codyssey-portfolio |
| **사용 기술** | HTML5 시맨틱 태그 · CSS3 (변수, Flexbox, Grid, 미디어 쿼리) · JavaScript ES6+ (fetch, async/await) · GitHub REST API · GitHub Pages |
| **허용 리소스만 사용** | Google Fonts (Noto Sans KR), Font Awesome. 프레임워크·UI 라이브러리 없음 |

## 목차

1. [실행 화면](#1-실행-화면)
2. [파일 구조와 실행 방법](#2-파일-구조와-실행-방법)
3. [반응형 (모바일 퍼스트)](#3-반응형-모바일-퍼스트)
4. [인터랙션](#4-인터랙션)
5. [다크 모드](#5-다크-모드)
6. [GitHub API 연동](#6-github-api-연동)
7. [폼 유효성 검사](#7-폼-유효성-검사)
8. [상태 → 렌더링 구조](#8-상태--렌더링-구조)
9. [핵심 개념 정리](#9-핵심-개념-정리)
10. [요구사항 체크리스트](#10-요구사항-체크리스트)
11. [학습 내용 정리](#11-평가-항목별-설명)

---

## 1. 실행 화면

### 데스크톱 · 모바일 · 다크 모드

| 데스크톱 라이트 | 데스크톱 다크 |
| --- | --- |
| ![데스크톱 라이트 모드 전체 화면](screenshots/desktop-light.png) | ![데스크톱 다크 모드 전체 화면](screenshots/desktop-dark.png) |

| 모바일 라이트 | 모바일 다크 | 모바일 햄버거 메뉴 |
| --- | --- | --- |
| ![모바일 라이트 모드 전체 화면](screenshots/mobile-light.png) | ![모바일 다크 모드 전체 화면](screenshots/mobile-dark.png) | ![모바일에서 햄버거 메뉴를 연 화면](screenshots/mobile-menu.png) |

### Projects 상태 4가지

| 로딩 `loading` | 성공 `success` |
| --- | --- |
| ![스피너와 로딩 중 문구](screenshots/state-loading.png) | ![언어 필터와 저장소 카드 목록](screenshots/state-success.png) |
| **에러 `error`** | **빈 상태 `success` + 0개** |
| ![에러 메시지와 다시 시도 버튼](screenshots/state-error.png) | ![표시할 프로젝트가 없습니다 문구](screenshots/state-empty.png) |

### 폼 검증

| 오류 표시 | 전송 성공 |
| --- | --- |
| ![이메일 형식 오류와 메시지 길이 오류](screenshots/form-errors.png) | ![전송 성공 메시지](screenshots/form-success.png) |

> **동료평가용 데모 모드**: 주소 뒤에 `?demo=loading`, `?demo=error`, `?demo=empty`를 붙이면 해당 상태 화면을 바로 볼 수 있습니다.
> 예: https://heumju.github.io/codyssey-portfolio/?demo=error

---

## 2. 파일 구조와 실행 방법

| 파일 | 역할 (한 줄) |
| --- | --- |
| `index.html` | **구조**: 시맨틱 태그로 섹션 6개(Hero, About, Skills, Projects, Contact, Footer)를 배치 |
| `css/style.css` | **모양**: CSS 변수, 라이트·다크 테마, 모바일 퍼스트 반응형 |
| `js/config.js` | **설정값**: GitHub 아이디, 스크롤 기준값, threshold, 타이핑 문구 |
| `js/templates.js` | **HTML 만들기**: 데이터 → HTML 문자열 (카드, 로딩·에러·빈 화면). DOM과 상태는 건드리지 않음 |
| `js/main.js` | **동작**: 상태 객체, 이벤트 연결, API 호출, render 함수 |
| `images/` | 프로필 이미지, 파비콘 |
| `screenshots/` | README용 실행 화면 |

- JS 파일 3개는 모두 `defer`로 연결했고, 적힌 순서대로 `config → templates → main` 순으로 실행됩니다.
- **실행 방법**: 저장소를 클론하고 VS Code에서 `index.html`을 **Open with Live Server**로 엽니다.
- **본인 계정으로 바꾸기**: `js/config.js`의 `githubUsername` 한 줄만 수정하면 됩니다.

---

## 3. 반응형 (모바일 퍼스트)

> **핵심**: 가장 느린 기기(모바일)가 가장 적은 일을 하도록, 기본 스타일은 모바일용으로 쓰고 큰 화면 규칙은 `@media (min-width)`로 **더하기만** 했습니다.
> 모바일은 덮어쓸 데스크톱 규칙이 없어 스타일 계산이 줄어들고, 6열 그리드처럼 레이아웃 계산이 많은 규칙은 큰 화면에서만 적용됩니다.

| 영역 | 모바일 (기본 ~767px) | 태블릿 (768px~) | 데스크톱 (1024px~) |
| --- | --- | --- | --- |
| 네비게이션 | 햄버거 + 세로 메뉴 | 가로 메뉴 | 가로 메뉴 |
| About | 이미지 위 / 글 아래 | 이미지 왼쪽 / 글 오른쪽 | 같음, 간격 확대 |
| Skills | 2열 | 3열 | 6열 |
| Projects | 1열 | 2열 (약 876px부터 3열) | 3열 |
| Footer | 세로 정렬 | 양 끝 정렬 | 양 끝 정렬 |
| Hero 제목 / 섹션 여백 | 2.25rem / 4rem | 3rem / 4rem | 3.75rem / 6rem |

---

## 4. 인터랙션

| 기능 | 이벤트 | 상태 / 클래스 변화 | 화면 변화 |
| --- | --- | --- | --- |
| 햄버거 메뉴 | 버튼 `click` | `.nav__menu`, 버튼에 `classList.toggle('active')` | 메뉴가 펼쳐지고 버튼이 X로 바뀜 |
| 메뉴 닫기 | 버튼 재클릭 · 링크 `click` · `Esc` · 바깥 `click` · 768px 이상으로 커짐 | `active` 제거 | 메뉴가 접힘 |
| 부드러운 스크롤 | 앵커 링크 `click` | `preventDefault()` 후 `scrollIntoView({ behavior: 'smooth' })` | 해당 섹션으로 이동 |
| 네비게이션 배경 | `scroll` | **60px 이상**이면 헤더에 `.scrolled` | 배경색과 그림자 생김 |
| 맨 위로 버튼 | `scroll` / `click` | **300px 이상**이면 `.visible` | 버튼 표시, 클릭하면 맨 위로 이동 |
| 스크롤 애니메이션 | `IntersectionObserver` | **20%(threshold 0.2)** 이상 보이면 `.show` | 아래에서 위로 나타남 (한 번만) |
| 타이핑 효과 | `setTimeout` | 글자 인덱스 증가·감소 | Hero 문구가 한 글자씩 써지고 지워짐 |

- 기준값 60px, 300px, 0.2는 모두 `js/config.js`에서 바꿀 수 있습니다.
- `scroll` 처리는 `requestAnimationFrame`으로 한 프레임에 한 번만 실행합니다.

---

## 5. 다크 모드

**우선순위: ① 사용자가 직접 고른 값(localStorage) → ② OS 설정(prefers-color-scheme) → ③ 라이트**

| `localStorage.theme` | 처음 열 때 | 사이트를 연 채로 OS 테마를 바꾸면 |
| --- | --- | --- |
| 없음 | OS 설정을 따름 | 즉시 따라서 바뀜 |
| `light` / `dark` | 저장된 값 | 무시 (사용자 선택 유지) |

토글 버튼을 누르면 `<html data-theme>`가 바뀌고, CSS는 **변수 값만** 교체하므로 요소별 규칙은 하나도 고치지 않습니다.

```css
:root               { --color-primary: #4f46e5; }
[data-theme="dark"] { --color-primary: #818cf8; }
.btn--primary       { background-color: var(--color-primary); }   /* 테마에 따라 자동 변경 */
```

---

## 6. GitHub API 연동

`fetch` + `async/await`로 `https://api.github.com/users/HEUMJU/repos`를 호출하고, 결과를 `try/catch`로 나눠 처리합니다.

```mermaid
flowchart LR
    A["fetchRepos()"] --> B["status: loading<br/>스피너"]
    B --> C{"응답"}
    C -->|"response.ok"| D{"저장소 개수"}
    D -->|"1개 이상"| E["success<br/>필터 + 카드"]
    D -->|"0개"| F["success<br/>빈 상태 문구"]
    C -->|"!response.ok<br/>403 · 404 · 500"| G["throw → catch<br/>status: error"]
    C -->|"네트워크 끊김<br/>TypeError"| G
    G -->|"다시 시도 click"| A
```

| 실패 원인 | 판단 기준 | 표시 메시지 (제목: "프로젝트를 불러올 수 없습니다.") |
| --- | --- | --- |
| 레이트 리밋 | `403` / `429` | 요청 한도(시간당 60회) 초과 + **다시 시도 가능한 시각** (`x-ratelimit-reset` 헤더) |
| 사용자 없음 | `404` | GitHub 사용자를 찾을 수 없습니다 |
| 서버 오류 | 그 밖의 실패 코드 | 서버가 오류를 반환했습니다 (HTTP 코드) |
| 네트워크 | `catch`한 에러가 `TypeError` | 네트워크 연결을 확인해주세요 |

**데이터 → 화면 3단계**

| 단계 | 코드 | 결과 |
| --- | --- | --- |
| ① 가공 | `data.filter(({ fork }) => !fork).map(({ name, html_url, ... }) => ({ ... }))` | 포크를 뺀, 필요한 값만 담은 배열 |
| ② 템플릿 | `createProjectCard(repo)` (templates.js) | `<article>` 카드 HTML 문자열 |
| ③ 렌더 | `renderProjects()` → `visibleRepos.map(createProjectCard).join("")` | `innerHTML`로 화면에 반영 |

- **언어 필터**: 저장소의 언어로 버튼을 만들고, 클릭하면 `repos.filter(({ language }) => language === filter)`만 보여줍니다.
- **레이트 리밋 보호**: 성공한 응답은 `sessionStorage`에 10분 동안 저장해 새로고침할 때 다시 호출하지 않습니다.
- **XSS 방지**: API 문자열은 `escapeHTML()`을 거친 뒤 `innerHTML`에 넣습니다.

---

## 7. 폼 유효성 검사

| 필드 | 규칙 | 오류 메시지 |
| --- | --- | --- |
| 이름 | 필수, 2자 이상 | 이름을 입력해주세요. / 이름은 2자 이상 입력해주세요. |
| 이메일 | 필수, `아이디@도메인.최상위도메인` 형식 | 이메일을 입력해주세요. / 올바른 이메일 형식이 아닙니다. (예: you@example.com) |
| 메시지 | 필수, 10자 이상 | 메시지를 입력해주세요. / 메시지는 10자 이상 입력해주세요. |

| 언제 | 무엇을 |
| --- | --- |
| 입력칸을 처음 벗어날 때 (`focusout`) | 그 칸 검사 시작 (타이핑 도중에는 에러를 띄우지 않음) |
| 이후 입력할 때마다 (`input`) | 즉시 다시 검사 → 고치면 에러가 바로 사라짐 |
| 제출 (`submit`) | `preventDefault()` → 세 칸 모두 검사 → 실패 시 첫 오류 칸으로 포커스, 성공 시 성공 메시지와 폼 초기화 |

오류 메시지는 각 입력칸 바로 아래에 표시되고, 테두리는 오류일 때 빨간색, 통과하면 초록색입니다.

---

## 8. 상태 → 렌더링 구조

```mermaid
flowchart LR
    E["이벤트<br/>click · input · submit"] --> S["상태 변경<br/>setTheme · setProjectState · formState"]
    S --> R["render 함수<br/>renderTheme · renderProjects · renderForm"]
    R --> D["DOM 업데이트<br/>innerHTML · textContent · classList"]
```

| # | 이벤트 | 상태 변경 | render 함수 | 화면 |
| --- | --- | --- | --- | --- |
| 1 | 테마 버튼 `click` | `themeState.theme` | `renderTheme()` | `data-theme`와 아이콘 변경 → 전체 색상 |
| 2 | 페이지 로드 · 다시 시도 | `projectState.status` | `renderProjects()` | 스피너 / 카드 / 에러 / 빈 상태 |
| 3 | 폼 `input` · `submit` | `formState.errors` | `renderForm()` | 오류 메시지 표시·숨김, 테두리 색 |
| 4 | 필터 버튼 `click` | `projectState.filter` | `renderProjects()` | 해당 언어 카드만 표시 |

**규칙 하나: 상태는 정해진 통로로만 바꾸고, 바꾸면 반드시 다시 그린다.**

```js
const setProjectState = (nextState) => {
  Object.assign(projectState, nextState);   // 상태 변경
  renderProjects();                         // 항상 다시 그림
};

setProjectState({ status: "loading" });          // → 스피너
setProjectState({ status: "success", repos });   // → 카드 목록
setProjectState({ filter: "Python" });           // → Python 카드만
```

이벤트 핸들러는 DOM을 직접 만지지 않고, 화면은 언제나 **현재 상태만 보고** 그려집니다.
그래서 "필터를 누른 뒤 다시 시도하면 화면이 어떻게 되지?" 같은 질문은 상태 객체만 보면 답할 수 있습니다.
React의 `setState → 리렌더링`이 하는 일을 손으로 구현한 것입니다.

---

## 9. 핵심 개념 정리

**시맨틱 태그**
태그 이름이 곧 역할이라 스크린 리더, 검색 엔진, 다른 개발자가 구조를 바로 읽을 수 있습니다.
공통 영역은 `header`(+`nav`)와 `footer`, 고유 콘텐츠는 `main` 하나에 담고, 메뉴로 이동하는 단위마다 `section`을 썼습니다.
프로젝트 카드는 떼어서 다른 곳에 옮겨도 뜻이 통하는 독립 콘텐츠(제목, 설명, 링크를 모두 가짐)이므로 `article`로 만들었습니다. 이름만 있는 Skills 항목은 `ul > li`입니다.

**Flexbox vs Grid**: 한 줄 정렬은 Flex, 행과 열로 칸 나누기는 Grid

| 선택 | 적용 위치 | 이유 |
| --- | --- | --- |
| Flex | 네비게이션, 메뉴, Hero 버튼, About, 카드 내부, Footer | 한 방향 정렬. `space-between`으로 로고 왼쪽·메뉴 오른쪽, `flex-direction`만 바꿔 세로↔가로 전환 |
| Grid | Skills, Projects | 칸 너비를 똑같이 맞춰야 함. Projects는 `repeat(auto-fit, minmax(260px, 1fr))`로 미디어 쿼리 없이 열 개수 자동 조절 |

**querySelector → addEventListener · 이벤트 위임**
`querySelector`로 요소를 찾고 `addEventListener`로 함수를 연결합니다. HTML에 `onclick`은 쓰지 않았습니다.
`innerHTML`로 다시 그려지는 버튼은 리스너도 함께 사라지므로, **그대로 남는 부모에 리스너를 한 번만 달고 `closest()`로 클릭된 버튼을 찾았습니다.**

| 부모 (유지됨) | 클릭 대상 (매번 새로 생김) | 동작 |
| --- | --- | --- |
| `#projects-container` | "다시 시도" 버튼 `[data-action="retry"]` | `fetchRepos()` |
| `#project-filters` | 언어 버튼 `[data-filter]` | `setProjectState({ filter })` |
| `#contact-form` | 입력칸 3개 (`event.target.name`으로 구분) | 리스너 하나로 세 칸 검사 |

**ES6+ 문법**

| 문법 | 사용 예 | 쓰는 이유 |
| --- | --- | --- |
| 화살표 함수 | `(repo) => ...` | 콜백을 짧게 |
| 구조분해 할당 | `({ name, language }) => ...`, `const { status } = projectState` | 필요한 값만 바로 꺼냄 |
| 템플릿 리터럴 | `` `<h3>${name}</h3>` `` | 데이터를 넣은 HTML 생성 |
| `map` / `filter` / `forEach` | 데이터 → 카드, 포크·언어 거르기, 요소 순회 | 반복문 없이 "무엇을 할지"만 표현 |
| `async` / `await` | `await fetch(...)`, `await response.json()` | 비동기 코드를 위에서 아래로 읽히게 |

---

## 10. 요구사항 체크리스트

| 구분 | 항목 | 확인 |
| --- | --- | --- |
| 구조 | `index.html`, `css/`, `js/`, `images/` 분리 · 외부 CSS/JS 연결 | ✅ |
| HTML | `header` `nav` `main` `section` `article` `footer` · 섹션 6개 · 앵커 링크 | ✅ |
| HTML | 모든 이미지 `alt` · 모든 폼 요소 `<label for>`–`id` 연결 | ✅ |
| CSS | `:root` 변수 · `[data-theme="dark"]` 변수 · 모바일 퍼스트 768/1024px | ✅ |
| CSS | 네비 Flex · 카드 Grid `auto-fit`+`minmax` · hover+transition · box-shadow | ✅ |
| JS | `defer` · `const`/`let`만 · `onclick` 없음 · 인라인 `style` 없음 | ✅ |
| JS | `querySelector(All)` · `textContent`/`innerHTML` · `classList` add/remove/toggle | ✅ |
| JS | `click` `submit` `scroll` `input` 이벤트 · `preventDefault()` | ✅ |
| 인터랙션 | 햄버거 · 부드러운 스크롤 · 맨 위로(300px) · 네비 배경(60px) · 다크 모드 · 스크롤 애니메이션(0.2) | ✅ |
| 폼 | 필수값 · 이메일 형식 · 필드 근처 오류 메시지 · 성공 메시지 | ✅ |
| API | `fetch`+`async/await`+`try/catch` · 로딩/성공/에러(+재시도)/빈 상태 · 403 처리 | ✅ |
| 상태 | 상태 → 렌더링 흐름 4가지 | ✅ |
| 보너스 | 언어 필터 · 타이핑 효과 · 시스템 다크 모드 감지 | ✅ |
| 보너스 | 폼 실제 전송 (Formspree/EmailJS) | ❌ 미구현 (화면에 성공 메시지만 표시) |
| 배포 | GitHub Pages · README (설명, 기술, URL, 스크린샷) | ✅ |

---

## 11. 평가 항목별 설명

> 동료평가 문항 순서대로, **어디서 확인하면 되는지**와 **왜 그렇게 만들었는지**를 정리했습니다.
> 코드 위치는 `파일명 L시작–끝` 형식입니다. (예: `main.js L54–62`)

---

### 항목 1. 기능 동작 확인

#### 1-1. 브라우저 창을 줄이면 레이아웃이 모바일에 맞게 바뀌는가?

**확인 방법**: 개발자 도구(F12) → 기기 툴바(Ctrl+Shift+M)로 폭을 375px → 768px → 1024px로 바꿔 봅니다.

| 폭 | 바뀌는 부분 |
| --- | --- |
| ~767px (기본) | 햄버거 버튼 표시, 메뉴는 세로로 펼침, About은 이미지 위·글 아래, Skills 2열, Projects 1열, Footer 세로 정렬 |
| 768px~ | 햄버거 숨김 + 가로 메뉴, About 가로 배치, Skills 3열, Footer 양 끝 정렬 |
| 1024px~ | Skills 6열, Hero 제목·섹션 여백 확대 |

- 구현 위치: `style.css L727–796` (`@media (min-width: 768px)`, `@media (min-width: 1024px)`)
- Projects는 미디어 쿼리 없이 `repeat(auto-fit, minmax(260px, 1fr))`로 공간에 맞게 열 개수가 자동으로 바뀝니다. (`style.css L475–477`)
- `index.html`의 `<meta name="viewport" content="width=device-width, initial-scale=1.0">`가 있어야 모바일 브라우저가 실제 기기 폭으로 미디어 쿼리를 계산합니다.

#### 1-2. 테마 토글 시 다크/라이트가 바뀌고, 새로고침 후에도 유지되는가?

**확인 방법**: 오른쪽 위 🌙 버튼 클릭 → 새로고침(F5) → 다크 모드가 그대로인지 확인. 개발자 도구 Application → Local Storage에 `theme: dark`가 저장된 것도 볼 수 있습니다.

| 단계 | 코드 | 위치 |
| --- | --- | --- |
| 클릭 | `themeToggle.addEventListener("click", ...)` | `main.js L60–62` |
| 상태 변경 + 저장 | `setTheme()` → `themeState.theme = nextTheme`, `localStorage.setItem("theme", ...)` | `main.js L54–58` |
| 화면 반영 | `renderTheme()` → `<html data-theme="dark">`, 아이콘 🌙↔☀️ 교체 | `main.js L43–52` |
| 새로고침 시 복원 | `getInitialTheme()`: ① localStorage 값 → ② OS 설정 → ③ light | `main.js L35–39` |

- CSS는 `[data-theme="dark"]`에서 **변수 값만** 바꾸기 때문에, 버튼·카드·폼 등 개별 규칙은 수정하지 않아도 전체 색이 한 번에 바뀝니다. (`style.css L54–69`)
- 사용자가 한 번도 직접 고르지 않았다면 OS 테마 변경을 실시간으로 따라갑니다. (`main.js L65–68`)

#### 1-3. 햄버거 메뉴, 스크롤 애니메이션, 맨 위로 가기 버튼이 정상 동작하는가?

| 기능 | 확인 방법 | 동작 원리 | 위치 |
| --- | --- | --- | --- |
| 햄버거 메뉴 | 모바일 폭에서 ☰ 클릭 | `.nav__menu`와 버튼에 `classList.toggle("active")` → 메뉴가 펼쳐지고 ☰가 ✕로 바뀜 | `main.js L82–87`, `style.css L246–249, 277–285` |
| 메뉴 닫기 | 링크 클릭 / Esc / 바깥 클릭 / 768px 이상으로 확대 | 4가지 조건 모두 `closeMenu()` 호출 | `main.js L75–118` |
| 부드러운 스크롤 | 메뉴 링크 클릭 | `preventDefault()` 후 `scrollIntoView({ behavior: "smooth" })` | `main.js L107–118` |
| 네비 배경 | 60px 이상 스크롤 | 헤더에 `.scrolled` 추가 → 배경·그림자 | `main.js L126–138` |
| 맨 위로 버튼 | 300px 이상 스크롤 → 버튼 클릭 | `.visible` 추가, 클릭 시 `scrollTo({ top: 0 })` | `main.js L129, 140–142` |
| 스크롤 애니메이션 | 아래로 스크롤 | `IntersectionObserver`가 요소가 20% 보이면 `.show` 추가 → 아래에서 위로 나타남. 한 번 나타나면 `unobserve()` | `main.js L149–163`, `style.css L701–710` |

- `scroll` 이벤트는 초당 수십 번 발생하므로 `requestAnimationFrame`으로 **한 프레임에 한 번만** 처리합니다. (`main.js L134–138`)
- OS에서 "동작 줄이기"를 켠 사용자에게는 애니메이션과 부드러운 스크롤을 끕니다. (`prefers-reduced-motion`)

#### 1-4. GitHub API 데이터가 표시되고, 로딩/에러/빈 상태가 구분되는가?

**확인 방법**: 주소 뒤에 쿼리를 붙이면 각 상태를 바로 볼 수 있습니다.

| 상태 | 확인 주소 | 화면 |
| --- | --- | --- |
| 성공 | `/` | 언어 필터 버튼 + 저장소 카드 |
| 로딩 | `?demo=loading` | 스피너 + "로딩 중..." |
| 에러 | `?demo=error` | 경고 아이콘 + 원인 메시지 + **다시 시도** 버튼 |
| 빈 상태 | `?demo=empty` | "표시할 프로젝트가 없습니다." |

- 네 가지 화면은 `projectState.status` 값 하나로 갈립니다. (`main.js L241–262`)
- 빈 상태는 별도 status가 아니라 **`success`인데 보여줄 카드가 0개**인 경우입니다. 필터 결과가 0개일 때도 같은 화면이 나옵니다.
- 에러는 원인별로 메시지를 다르게 보여줍니다: 403/429(요청 한도 초과 + 재시도 가능 시각), 404(사용자 없음), 그 밖의 HTTP 오류, 네트워크 끊김(`TypeError`). (`main.js L281–293, 341–345`)

#### 1-5. 필수값 누락·이메일 형식 오류 시 즉각적인 피드백이 표시되는가?

**확인 방법**: 이메일 칸에 `abc`를 입력하고 다른 칸을 클릭 → 즉시 오류 표시. 이어서 `abc@test.com`으로 고치면 입력하는 순간 오류가 사라지고 테두리가 초록색으로 바뀝니다. 빈 폼으로 "보내기"를 누르면 세 칸 모두 오류가 뜨고 첫 번째 오류 칸으로 포커스가 이동합니다.

| 시점 | 이벤트 | 동작 | 위치 |
| --- | --- | --- | --- |
| 칸을 처음 벗어날 때 | `focusout` | 그 칸을 `touched`로 표시하고 검사 | `main.js L429–436` |
| 그 뒤 입력할 때마다 | `input` | 이미 검사한 칸은 매 입력마다 재검사 → 고치면 바로 사라짐 | `main.js L418–426` |
| 제출 | `submit` | `preventDefault()` → 3칸 모두 검사 → 실패 시 첫 오류 칸 focus, 성공 시 성공 메시지 + 초기화 | `main.js L438–459` |

- 처음 입력할 때부터 오류를 띄우면 "한 글자 쳤는데 벌써 빨간색"이 되어 불편하므로, **칸을 벗어난 뒤부터** 실시간 검사합니다.
- 이메일 정규식: `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` → `아이디@도메인.최상위도메인(2자 이상)` 형식. (`main.js L365`)
- `<form novalidate>`로 브라우저 기본 말풍선을 끄고, 직접 만든 메시지를 입력칸 바로 아래에 표시합니다.

---

### 항목 2. 코드 구조와 기본 개념

#### 2-1. HTML, CSS, JavaScript 파일 분리 — 이유와 각 파일의 역할

| 파일 | 역할 | 담당하지 않는 것 |
| --- | --- | --- |
| `index.html` | **구조와 내용**: 어떤 섹션이 어떤 순서로 있는지 | 색·배치(CSS), 동작(JS) |
| `css/style.css` | **모양**: 색, 글꼴, 배치, 반응형, 테마 | 내용, 동작 |
| `js/config.js` | **설정값**: GitHub 아이디, 스크롤 기준값(60/300px), threshold(0.2), 타이핑 문구 | 로직 |
| `js/templates.js` | **데이터 → HTML 문자열** 변환 (카드, 로딩·에러·빈 화면) | DOM 조작, 상태 변경 |
| `js/main.js` | **동작**: 상태 객체, 이벤트 연결, API 호출, render 함수 | HTML 템플릿 문자열 |

**분리한 이유**

1. **관심사 분리**: 색을 바꾸려면 CSS만, 문구를 바꾸려면 HTML만 열면 됩니다. 수정 범위가 한 파일로 좁혀지니 다른 기능을 실수로 망가뜨릴 일이 줄어듭니다.
2. **재사용·캐싱**: 외부 파일은 브라우저가 캐시하므로 다시 방문할 때 HTML만 새로 받으면 됩니다. 여러 페이지가 같은 CSS를 공유할 수도 있습니다.
3. **협업**: 디자이너는 CSS, 개발자는 JS처럼 동시에 작업해도 충돌이 적습니다.
4. **JS를 다시 3개로 나눈 이유**: "무엇을 보여줄지(templates)"와 "언제 보여줄지(main)"를 나눈 것입니다. `templates.js`는 같은 데이터를 넣으면 항상 같은 HTML이 나오는 순수 함수라 따로 떼어 이해·테스트하기 쉽습니다. React에서 컴포넌트를 분리하는 것과 같은 발상입니다.

- 3개의 JS 파일은 모두 `defer`로 연결했습니다. HTML 파싱을 막지 않고, 파싱이 끝난 뒤 **적힌 순서대로**(`config → templates → main`) 실행되므로 `main.js`가 `CONFIG`와 템플릿 함수를 안전하게 쓸 수 있습니다.

#### 2-2. 시맨틱 태그 사용과 선택 기준

| 태그 | 사용 위치 | 선택 기준 |
| --- | --- | --- |
| `<header>` | 상단 고정 영역 | 사이트 전체에 반복되는 머리 영역 |
| `<nav>` | 메뉴 링크 묶음 | 페이지 안 다른 곳으로 **이동하는 주요 링크 모음**. `aria-label="주요 메뉴"`로 이름을 붙임 |
| `<main>` | Hero~Contact | 이 페이지만의 **고유 콘텐츠**. 페이지당 하나 |
| `<section>` | Hero, About, Skills, Projects, Contact | 제목(`h1`/`h2`)을 가진 **주제 단위**이자 메뉴로 이동하는 단위. `aria-labelledby`로 제목과 연결 |
| `<article>` | 프로젝트 카드 | 떼어서 다른 곳에 옮겨도 **그 자체로 뜻이 통하는** 독립 콘텐츠 (제목·설명·링크를 모두 가짐) |
| `<ul> / <li>` | 메뉴, Skills, 카드 메타정보 | 순서가 중요하지 않은 **목록** |
| `<form> / <label>` | Contact | 입력 양식. `label for` ↔ `input id` 연결 |
| `<footer>` | 하단 저작권·SNS | 사이트 전체에 반복되는 꼬리 영역 |
| `<button>` | 테마·햄버거·맨 위로·필터 | **페이지 안에서 동작**을 일으키면 `button`, **다른 곳으로 이동**하면 `a` |

**판단 순서**: "이 영역이 무슨 역할인가?"를 먼저 묻고, 맞는 시맨틱 태그가 없을 때만 `<div>`를 씁니다. (예: `.container`처럼 순전히 배치용 래퍼는 `div`)

**이점**: 스크린 리더가 "주요 메뉴 탐색 영역", "본문" 등으로 구조를 읽어 주고 랜드마크 단위로 건너뛸 수 있습니다. 검색 엔진도 중요 콘텐츠를 더 정확히 파악하고, 다른 개발자가 클래스명을 보지 않아도 구조를 이해할 수 있습니다.

#### 2-3. CSS 변수(`:root`)와 그 이점

`style.css L12–48`에 색상·글꼴·글자 크기·여백·둥근 모서리·전환 시간을 변수로 정의했습니다.

```css
:root {
  --color-primary: #4f46e5;
  --font-base: "Noto Sans KR", system-ui, sans-serif;
  --fs-hero: 2.25rem;
  --space-xl: 4rem;
  --radius: 12px;
}
```

| 이점 | 이 프로젝트에서의 예 |
| --- | --- |
| **① 한 곳만 고치면 전체 반영** | 대표 색을 바꾸려면 `--color-primary` 한 줄만 수정. 버튼·링크·로고 점·필터 버튼이 모두 따라 바뀜 |
| **② 다크 모드가 쉬워짐** | `[data-theme="dark"]`에서 변수 **값만** 재정의(`L54–69`). 요소별 다크 모드 규칙을 따로 만들 필요가 없음 |
| **③ 반응형이 간결해짐** | 미디어 쿼리 안에서 `--fs-hero`, `--space-xl` 값만 바꾸면(`L728–731, 780–783`) 그 변수를 쓰는 모든 요소가 함께 커짐 |
| **④ 디자인 일관성** | 여백을 `--space-sm/md/lg/xl` 4단계로 제한해 "15px, 17px" 같은 제각각 값이 생기지 않음 |
| **⑤ 이름으로 의도 전달** | `#dc2626`보다 `--color-error`가 무슨 색인지 바로 읽힘 |

> Sass 변수와 달리 CSS 변수는 **브라우저 실행 중에도 값이 바뀔 수 있어서**, `data-theme` 속성 하나만 바꿔도 즉시 다시 그려집니다. 다크 모드가 JS 한 줄(`root.setAttribute("data-theme", theme)`)로 끝나는 이유입니다.

#### 2-4. `onclick` 대신 `addEventListener`를 쓴 이유

```html
<!-- ❌ 인라인 방식 -->
<button onclick="toggleTheme()">🌙</button>
```
```js
// ✅ 이 프로젝트 방식 (main.js L60)
themeToggle.addEventListener("click", () => { ... });
```

| 비교 | `onclick` 인라인 속성 | `addEventListener` |
| --- | --- | --- |
| 코드 위치 | HTML 안에 JS가 섞임 | JS 파일에만 존재 → **역할 분리 유지** |
| 핸들러 개수 | 요소당 하나. 다시 지정하면 **이전 것을 덮어씀** | 같은 이벤트에 **여러 개** 등록 가능 |
| 함수 범위 | 호출할 함수가 **전역**에 있어야 함 | 지역 함수·화살표 함수 그대로 사용 |
| 제거 | 속성을 지워야 함 | `removeEventListener`로 정확히 제거 |
| 옵션 | 없음 | `{ once, passive, capture }` 지정 가능 |
| 보안 | CSP(콘텐츠 보안 정책)에서 인라인 스크립트가 차단될 수 있음 | 영향 없음 |
| 이벤트 위임 | 어려움 | 부모 하나에 등록해 자식 이벤트 처리 가능 |

**실제로 필요했던 상황 — 이벤트 위임**
Projects의 "다시 시도" 버튼과 언어 필터 버튼은 `innerHTML`로 **매번 새로 만들어집니다**. 버튼에 직접 리스너를 달면 다시 그릴 때마다 사라지므로, **그대로 남아 있는 부모**에 `addEventListener`를 한 번만 달고 `closest()`로 어떤 버튼이 눌렸는지 찾습니다. (`main.js L349–357`)

```js
filtersContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  setProjectState({ filter: button.dataset.filter });
});
```

폼도 마찬가지로 `#contact-form`에 `input` 리스너 하나만 달고 `event.target.name`으로 이름/이메일/메시지 칸을 구분합니다.

---

### 항목 3. 동작 흐름 설명

#### 3-1. "이벤트 → 상태 변경 → 화면 업데이트" 흐름 따라가기

모든 기능이 같은 패턴입니다. 세 가지 예시를 코드 순서대로 따라가 보겠습니다.

**예시 ① 다크 모드**

```
[이벤트]   테마 버튼 클릭                        main.js L60
   ↓
[상태 변경] setTheme("dark")                     main.js L54
           themeState.theme = "dark"
           localStorage.setItem("theme", "dark")
   ↓
[렌더링]   renderTheme()                         main.js L43
           <html data-theme="dark">, 아이콘 ☀️, aria-label 변경
   ↓
[화면]     CSS의 [data-theme="dark"] 변수 적용 → 페이지 전체 색 변경
```

**예시 ② API 호출**

```
[이벤트]   페이지 로드 또는 "다시 시도" 클릭        main.js L359 / L349
   ↓
[상태 변경] setProjectState({ status: "loading" })  → renderProjects() → 스피너
           await fetch(...)
           성공: setProjectState({ status: "success", repos })  → 카드 목록
           실패: setProjectState({ status: "error", errorMessage }) → 에러 화면
   ↓
[화면]     projectsContainer.innerHTML = 템플릿 결과
```

**예시 ③ 폼 유효성 검사**

```
[이벤트]   이메일 칸에서 focusout / input        main.js L429 / L418
   ↓
[상태 변경] formState.values.email = "abc"
           formState.touched.email = true
           formState.errors.email = validators.email("abc")
                                  = "올바른 이메일 형식이 아닙니다."
   ↓
[렌더링]   renderForm() → renderField("email")   main.js L396–411
           오류 문구 textContent, .invalid 클래스, aria-invalid="true"
   ↓
[화면]     입력칸 아래 빨간 오류 문구 + 빨간 테두리
```

**핵심 규칙**: 이벤트 핸들러는 DOM을 직접 바꾸지 않고 **상태만** 바꿉니다. 화면은 render 함수가 **현재 상태만 보고** 그립니다. 그래서 "지금 화면이 왜 이렇게 보이지?"라는 질문은 상태 객체를 `console.log` 해 보면 답할 수 있습니다.

#### 3-2. `async/await` + `try/catch`로 성공/실패 분기하기

`fetchRepos()` (`main.js L298–346`)의 흐름입니다.

```js
const fetchRepos = async () => {
  setProjectState({ status: "loading", errorMessage: "" });   // ① 먼저 로딩 화면

  // (데모 모드·sessionStorage 캐시가 있으면 여기서 바로 return)

  try {
    const response = await fetch(API_URL, { ... });            // ② 응답이 올 때까지 기다림

    if (!response.ok) throw new Error(getErrorMessage(response)); // ③ HTTP 오류는 직접 throw

    const data = await response.json();                         // ④ 본문을 JSON으로 변환
    const repos = data.filter(...).map(...);                    // ⑤ 필요한 값만 가공

    writeCache(repos);
    setProjectState({ status: "success", repos, filter: ALL }); // ⑥ 성공 화면
  } catch (error) {
    const message = error instanceof TypeError
      ? "네트워크 연결을 확인해주세요."                         // ⑦-a 네트워크 끊김
      : error.message;                                          // ⑦-b ③에서 던진 HTTP 오류
    setProjectState({ status: "error", errorMessage: message }); // ⑧ 에러 화면
  }
};
```

| 상황 | 흐름 | 결과 |
| --- | --- | --- |
| 정상 응답 (200) | ① → ② → ④ → ⑤ → ⑥ | 카드 목록 (0개면 빈 상태) |
| 403 / 404 / 500 | ① → ② → **③ throw** → ⑦-b → ⑧ | 원인별 에러 메시지 |
| 인터넷 끊김 | ① → **② fetch 자체가 reject** → ⑦-a → ⑧ | "네트워크 연결을 확인해주세요." |

**포인트**

- **`fetch`는 404나 500을 받아도 실패로 보지 않습니다.** 응답 자체는 도착했기 때문입니다. 그래서 `response.ok`(200~299인지)를 직접 확인하고 `throw`해야 `catch`로 넘어갑니다. 이 줄이 없으면 에러 응답 본문을 저장소 목록인 줄 알고 `.filter`를 호출하다 엉뚱한 곳에서 터집니다.
- `fetch`가 **reject되는 것은 네트워크 수준 실패뿐**이고, 이때 에러 종류가 `TypeError`라서 `instanceof`로 구분합니다.
- `async/await`를 쓰면 `.then().then().catch()` 체인 대신 **위에서 아래로 읽히는 코드**가 되고, 동기 코드와 같은 `try/catch`로 에러를 처리할 수 있습니다.
- 에러 화면의 "다시 시도" 버튼은 `fetchRepos()`를 다시 호출해 ①부터 흐름을 반복합니다.

#### 3-3. `map`, `filter`로 GitHub 데이터를 카드 UI로 바꾸는 과정

```
GitHub API 응답 (필드 80여 개 × 저장소 N개)
   │
   │ ① filter  — 포크한 저장소 제외                      main.js L328
   ▼
   │ ② map     — 화면에 필요한 7개 값만 새 객체로        main.js L329–337
   ▼
가공된 repos 배열 → projectState.repos에 저장
   │
   │ ③ filter  — 선택한 언어의 저장소만 (All이면 전체)    main.js L257
   ▼
   │ ④ map     — 객체 하나 → <article> HTML 문자열         main.js L260 + templates.js L24
   ▼
   │ ⑤ join("") — 문자열 배열을 하나로 합침
   ▼
projectsContainer.innerHTML = 결과                         → 화면에 카드 표시
```

**단계별 코드**

```js
// ① + ② 가공 (API 응답 직후)
const repos = data
  .filter(({ fork }) => !fork)
  .map(({ name, description, html_url, language, stargazers_count, forks_count, updated_at }) => ({
    name, description, url: html_url, language,
    stars: stargazers_count, forks: forks_count, updatedAt: updated_at,
  }));

// ③ + ④ + ⑤ 렌더링 (renderProjects)
const visibleRepos = filter === ALL ? repos : repos.filter(({ language }) => language === filter);
projectsContainer.innerHTML = visibleRepos.length === 0
  ? emptyTemplate()
  : visibleRepos.map(createProjectCard).join("");
```

| 메서드 | 하는 일 | 원본 배열 |
| --- | --- | --- |
| `filter` | 조건이 `true`인 요소만 남긴 **새 배열** | 변경 안 함 |
| `map` | 각 요소를 변환한 **같은 길이의 새 배열** | 변경 안 함 |
| `join("")` | 배열을 하나의 문자열로 | — |

**추가로 활용한 곳**

- 언어 필터 버튼 만들기: `repos.map(({ language }) => language).filter(Boolean)`로 언어만 뽑고 `null` 제거 → `new Set`으로 중복 제거 → 다시 `map`으로 버튼 HTML 생성 (`main.js L234–238`)
- ②에서 snake_case(`html_url`)를 camelCase(`url`)로 바꿔 두면 템플릿이 API 필드명에 의존하지 않습니다. API 응답 형식이 바뀌어도 ② 한 곳만 고치면 됩니다.
- `for` 반복문으로 빈 배열에 `push`하는 대신 메서드를 쓰면 "어떻게 반복할지"가 아니라 "무엇을 남기고 / 무엇으로 바꿀지"만 드러나 읽기 쉽습니다.
- API 문자열은 `escapeHTML()`을 거쳐 `innerHTML`에 넣습니다. 저장소 설명에 `<script>` 같은 문자열이 있어도 코드로 실행되지 않습니다. (XSS 방지, `templates.js L10–17`)

#### 3-4. Flexbox와 Grid — 어디에, 왜

**기준**: 한 방향(가로 또는 세로)으로 늘어놓기 → **Flex** / 행과 열로 칸 나누기 → **Grid**

| 방식 | 적용 위치 | 선택 이유 |
| --- | --- | --- |
| Flex | 네비게이션 `.nav` | 로고(왼쪽)·메뉴·버튼(오른쪽)을 한 줄에. `justify-content: space-between`, `align-items: center`로 세로 가운데 정렬까지 한 번에 |
| Flex | 모바일 메뉴 `.nav__menu` | 모바일 `column` → 768px 이상 `row`. `flex-direction` 한 줄로 세로↔가로 전환 |
| Flex | Hero, About, Footer | About은 모바일 세로(이미지 위) → 태블릿 가로(이미지 왼쪽). 두 덩어리를 한 방향으로 배치하는 문제 |
| Flex | 카드 내부, 버튼 그룹, 필터 버튼 | 아이콘+글자, 버튼들을 한 줄로 늘어놓고 `gap`으로 간격 |
| Grid | Skills `.skills` | 6개 항목을 **같은 너비의 칸**으로. 2열 → 3열 → 6열을 `grid-template-columns` 값만 바꿔 처리 |
| Grid | Projects `.projects` | `repeat(auto-fit, minmax(260px, 1fr))` — 카드 최소 260px을 지키면서 들어가는 만큼 열을 자동으로 만듦. **미디어 쿼리 없이** 1열 → 2열 → 3열 |

**왜 Projects를 Flex로 하지 않았나?**
Flex에서 `flex-wrap: wrap`으로 줄바꿈하면 마지막 줄 카드가 남은 공간을 다 차지해 **윗줄과 너비가 달라집니다**(예: 3+3+1이면 마지막 1개가 한 줄 전체). Grid는 열 너비가 정해져 있어 마지막 줄도 윗줄과 같은 칸에 맞춰집니다.

**왜 네비게이션을 Grid로 하지 않았나?**
요소 크기가 내용(로고 길이, 메뉴 개수)에 따라 달라지고 한 줄뿐이라 칸을 나눌 이유가 없습니다. Flex는 **내용 크기 기준**으로 배치하고 남은 공간을 나누는 데 강합니다.

---

### 항목 4. 설계 이유

#### 4-1. 상태(state) 객체를 따로 만든 이유 — 그냥 변수로 처리하면 안 되나?

이 프로젝트는 기능별로 상태 객체 3개를 둡니다.

```js
const themeState   = { theme: "light" };                                      // main.js L41
const projectState = { status: "idle", repos: [], filter: "All", errorMessage: "" }; // main.js L210
let   formState    = { values: {...}, errors: {...}, touched: {...}, successMessage: "" }; // main.js L387
```

**변수로 흩어 두면 생기는 문제**

```js
// ❌ 흩어진 변수
let isLoading = false;
let hasError = false;
let errorMessage = "";
let repos = [];
let currentFilter = "All";
```

| 문제 | 설명 |
| --- | --- |
| **불가능한 조합이 생김** | `isLoading = true`이면서 `hasError = true`인 상태가 코드상 가능합니다. 하나를 켤 때 다른 걸 끄는 걸 잊으면 스피너와 에러가 동시에 나오는 버그가 생깁니다. `status: "loading" \| "success" \| "error"` **하나의 값**으로 두면 동시에 두 상태일 수 없습니다. |
| **현재 상태를 한눈에 못 봄** | 디버깅할 때 변수 5개를 각각 찍어야 합니다. 객체면 `console.log(projectState)` 한 번으로 화면이 왜 그렇게 보이는지 알 수 있습니다. |
| **바꾸는 곳과 그리는 곳이 흩어짐** | 변수를 여기저기서 바꾸면 "바꾼 뒤 화면 갱신"을 빠뜨리기 쉽습니다. 이 프로젝트는 `setProjectState()`를 **유일한 변경 통로**로 두고, 그 안에서 항상 `renderProjects()`를 호출합니다. 상태를 바꾸면 화면이 반드시 따라옵니다. |
| **여러 값을 한 번에 바꾸기 어려움** | `setProjectState({ status: "success", repos, filter: ALL })`처럼 관련 값을 **한 번에** 바꾸고 **한 번만** 그립니다. 변수 3개를 따로 바꾸면 중간에 어중간한 화면이 그려질 수 있습니다. |
| **전역 이름 충돌** | `status`, `filter`, `errors` 같은 흔한 이름이 기능끼리 겹칠 수 있습니다. `projectState.status`, `formState.errors`처럼 소속이 이름에 드러납니다. |
| **초기화가 번거로움** | 폼 전송 후 `formState = createInitialFormState()` 한 줄로 전체를 처음 상태로 되돌립니다. 변수면 하나씩 다 지워야 합니다. |

**정리**: 상태 객체는 "화면이 의존하는 모든 데이터는 여기 있다"는 **단일 진실 공급원(Single Source of Truth)** 입니다. 화면은 이 객체만 보고 그려지므로, 같은 상태면 언제나 같은 화면이 나옵니다. React의 `useState` / `setState → 리렌더링`이 바로 이 구조이며, 이 프로젝트는 그것을 라이브러리 없이 손으로 구현한 것입니다.

> 참고: 폼은 이벤트가 `input` / `focusout` / `submit` 세 갈래라 `setProjectState` 같은 setter 대신 각 핸들러 끝에서 `renderForm()`을 직접 호출합니다. 규칙(상태를 바꾸면 반드시 다시 그린다)은 같습니다.

#### 4-2. 반응형을 "모바일 퍼스트"로 작성한 이유

**모바일 퍼스트란?** 미디어 쿼리 밖의 기본 스타일을 **가장 작은 화면** 기준으로 쓰고, 큰 화면 규칙을 `@media (min-width: ...)`로 **추가**하는 방식입니다.

```css
/* 기본 = 모바일 */
.skills { grid-template-columns: repeat(2, 1fr); }

/* 큰 화면에서 덧붙임 */
@media (min-width: 768px)  { .skills { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .skills { grid-template-columns: repeat(6, 1fr); } }
```

| 이유 | 설명 |
| --- | --- |
| **① 단순한 것에서 복잡한 것으로** | 모바일 레이아웃은 대부분 세로 한 줄이라 단순합니다. 단순한 기본 위에 "공간이 넓어지면 가로로, 열을 더"를 덧붙이는 것이, 복잡한 데스크톱 레이아웃을 모바일에서 하나씩 **되돌리는** 것보다 코드가 적고 실수가 적습니다. |
| **② 덮어쓰기가 적다** | 데스크톱 퍼스트(`max-width`)로 쓰면 모바일에서 `float`, 여러 열, 큰 여백을 일일이 취소해야 합니다. 모바일 퍼스트에선 모바일이 미디어 쿼리 규칙을 아예 적용받지 않으므로 **덮어쓸 규칙이 없습니다**. |
| **③ 핵심 콘텐츠부터 생각하게 됨** | 좁은 화면에서는 꼭 필요한 것만 남길 수밖에 없습니다. 무엇이 중요한지 먼저 정하고 큰 화면에서 꾸밈을 더하니 콘텐츠 우선순위가 분명해집니다. |
| **④ 실제 사용 환경** | 웹 방문의 상당수가 모바일에서 일어납니다. 가장 많은 사용자의 환경을 기본값으로 둔 것입니다. |
| **⑤ 미디어 쿼리를 지원하지 않거나 CSS가 일부만 적용돼도 안전** | 기본 스타일만으로도 세로 한 줄의 읽을 수 있는 화면이 됩니다. (점진적 향상, Progressive Enhancement) |

**이 프로젝트에서의 적용**

- 중단점: 기본(~767px) → `768px` 태블릿 → `1024px` 데스크톱 (`style.css L727, 779`)
- 모바일 기본: 햄버거 메뉴, 세로 배치, Skills 2열
- 768px에서 추가: 가로 메뉴(`flex-direction: row`), About 가로 배치, Skills 3열, Footer 양 끝 정렬
- 1024px에서 추가: Skills 6열, 큰 Hero 제목, 넓은 섹션 여백
- 글자 크기·여백은 CSS 변수(`--fs-hero`, `--space-xl`)를 미디어 쿼리 안에서 재정의해, 규칙 몇 줄로 전체 크기를 키웁니다.
