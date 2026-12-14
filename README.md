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
