# HEUMJU 포트폴리오 웹사이트

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오입니다.
GitHub API로 저장소 목록을 불러와 Projects 섹션에 동적으로 렌더링하고,
모든 기능을 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름으로 구현했습니다.

- **배포 URL**: https://heumju.github.io/codyssey-portfolio/
- **저장소 URL**: https://github.com/HEUMJU/codyssey-portfolio

---

## 스크린샷

| 데스크톱 (라이트) | 데스크톱 (다크) |
| --- | --- |
| ![데스크톱 라이트 모드](screenshots/desktop-light.png) | ![데스크톱 다크 모드](screenshots/desktop-dark.png) |

| 모바일 (라이트) | 모바일 (다크) | 모바일 햄버거 메뉴 |
| --- | --- | --- |
| ![모바일 라이트 모드](screenshots/mobile-light.png) | ![모바일 다크 모드](screenshots/mobile-dark.png) | ![모바일 햄버거 메뉴 열림](screenshots/mobile-menu.png) |

| 로딩 상태 | 에러 상태 | 빈 상태 |
| --- | --- | --- |
| ![로딩 상태](screenshots/state-loading.png) | ![에러 상태](screenshots/state-error.png) | ![빈 상태](screenshots/state-empty.png) |

---

## 사용 기술

| 구분 | 내용 |
| --- | --- |
| 마크업 | HTML5 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, keyframes) |
| 스크립트 | JavaScript ES6+ (const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter/forEach, fetch, async/await) |
| 브라우저 API | `localStorage`, `sessionStorage`, `IntersectionObserver`, `matchMedia` |
| 외부 API | GitHub REST API `GET /users/{username}/repos` |
| 허용된 리소스 | Google Fonts (Noto Sans KR), Font Awesome 아이콘 |
| 배포 | GitHub Pages |

React, Vue, jQuery, Bootstrap, Tailwind 같은 라이브러리나 프레임워크는 **사용하지 않았습니다.**

---

## 폴더 구조

```
codyssey-portfolio/
├── index.html          # 메인 페이지 (시맨틱 마크업)
├── css/
│   └── style.css       # 모든 스타일 (모바일 퍼스트)
├── js/
│   ├── config.js       # GitHub 아이디, 스크롤 기준값 등 설정
│   ├── templates.js    # 데이터 → HTML 문자열 변환 (카드, 상태 화면)
│   └── main.js         # 상태 관리, 이벤트 처리, API 호출, 렌더링
├── images/
│   ├── profile.svg     # 프로필 이미지
│   └── favicon.svg
├── screenshots/        # README용 스크린샷
└── README.md
```

| 파일 | 한 줄 역할 |
| --- | --- |
| `index.html` | **무엇이** 있는가 (구조) |
| `css/style.css` | **어떻게** 보이는가 (모양) |
| `js/config.js` | **어떤 값으로** 동작하는가 (설정) |
| `js/templates.js` | 데이터를 **어떤 HTML로** 그리는가 (템플릿) |
| `js/main.js` | **언제, 무엇을** 바꾸는가 (이벤트, 상태, 렌더링) |

JS 파일은 모두 `defer`로 연결하고 `config.js → templates.js → main.js` 순서로 실행됩니다. `defer` 스크립트는 HTML에 적힌 순서대로 실행되므로, `main.js`는 앞의 두 파일에 정의된 값을 그대로 쓸 수 있습니다.

---

## 실행 방법

1. 저장소를 클론합니다.
   ```bash
   git clone https://github.com/HEUMJU/codyssey-portfolio.git
   ```
2. VS Code에서 폴더를 열고, `index.html`을 우클릭한 뒤 **Open with Live Server**를 누릅니다.
3. 본인 계정으로 바꾸려면 `js/config.js`의 `githubUsername`만 수정하면 됩니다.

### 상태 화면 바로 확인하기 (동료평가용)

API 상태별 UI를 직접 만들어 보지 않아도 확인할 수 있도록, URL 쿼리로 데모 모드를 넣었습니다.

| URL | 보이는 화면 |
| --- | --- |
| `?demo=loading` | 로딩 스피너 + "로딩 중..." |
| `?demo=error` | "프로젝트를 불러올 수 없습니다" + 다시 시도 버튼 |
| `?demo=empty` | "표시할 프로젝트가 없습니다" |

예: https://heumju.github.io/codyssey-portfolio/?demo=error

---

## 기준값 (과제 요구사항 명시)

모든 값은 `js/config.js`에서 바꿀 수 있습니다.

| 항목 | 값 | 동작 |
| --- | --- | --- |
| 네비게이션 배경 변경 | **60px** | 60px 이상 스크롤하면 헤더에 `.scrolled` 클래스가 붙어 배경색과 그림자가 생깁니다. |
| 스크롤 탑 버튼 | **300px** | 300px 이상 스크롤하면 오른쪽 아래에 "맨 위로" 버튼이 나타납니다. |
| 스크롤 애니메이션 threshold | **0.2** | 요소가 화면에 20% 이상 보이면 `.show` 클래스가 붙어 나타납니다. |
| 반응형 브레이크포인트 | **768px / 1024px** | 768px 이상은 태블릿, 1024px 이상은 데스크톱 레이아웃입니다. 기본 스타일은 모바일 기준입니다. |
| API 캐시 | **10분** | 레이트 리밋(시간당 60회)을 아끼기 위해 응답을 `sessionStorage`에 10분 동안 저장합니다. |

### 브레이크포인트별 동작 차이

| 영역 | 모바일 (기본, ~767px) | 태블릿 (768px~) | 데스크톱 (1024px~) |
| --- | --- | --- | --- |
| 네비게이션 | 햄버거 버튼, 펼치는 세로 메뉴 | 햄버거 숨김, 가로 메뉴 | 가로 메뉴 |
| Hero 제목 | 2.25rem | 3rem | 3.75rem |
| About | 이미지 위, 글 아래 (세로) | 이미지 왼쪽, 글 오른쪽 (가로) | 가로, 간격 더 넓게 |
| Skills (Grid) | 2열 | 3열 | 6열 (한 줄) |
| Projects (Grid `auto-fit`) | 1열 | 2열 (약 876px부터 3열) | 3열 |
| Footer | 저작권, 아이콘 세로 정렬 | 양 끝 가로 정렬 | 양 끝 가로 정렬 |
| 섹션 위아래 여백 | 4rem | 4rem | 6rem |

Projects 열 개수는 미디어 쿼리가 아니라 `minmax(260px, 1fr)`이 남은 너비를 보고 **자동으로** 정합니다.

### CSS 변수 사용 예시

색상, 폰트, 간격은 `:root`에 한 번만 정의하고 모든 곳에서 `var()`로 꺼내 씁니다.
다크 모드는 **변수 값만** 다시 정의하기 때문에, 각 요소의 스타일 규칙을 하나도 고치지 않아도 전체 색이 바뀝니다.

```css
:root               { --color-primary: #4f46e5; --space-md: 1rem; }
[data-theme="dark"] { --color-primary: #818cf8; }   /* 값만 교체 */

.btn--primary {
  background-color: var(--color-primary);   /* 테마에 따라 자동으로 바뀜 */
  padding: var(--space-md);
}
```

미디어 쿼리 안에서도 변수만 바꿔서 화면 크기별 글자 크기를 조절합니다. (`@media (min-width: 768px) { :root { --fs-hero: 3rem; } }`)

---

## 기능 목록

### 인터랙션
- **햄버거 메뉴**: 768px 미만에서 버튼을 누르면 `classList.toggle('active')`로 메뉴가 열립니다. 닫히는 조건은 아래 다섯 가지입니다.

  | # | 닫힘 조건 | 구현 |
  | --- | --- | --- |
  | 1 | 햄버거(X) 버튼을 다시 클릭 | `classList.toggle('active')` |
  | 2 | 메뉴 안의 링크 클릭 (섹션 이동 후) | 링크 `click` → `closeMenu()` |
  | 3 | `Esc` 키 | `keydown` → `closeMenu()` |
  | 4 | 메뉴와 버튼 **바깥** 아무 곳이나 클릭 | `document`의 `click` → `contains()`로 바깥인지 확인 |
  | 5 | 화면이 768px 이상으로 커짐 (기기 회전 등) | `matchMedia('(min-width: 768px)')`의 `change` |

  열고 닫을 때마다 버튼의 `aria-expanded`, `aria-label`도 함께 바뀌어 스크린 리더가 상태를 읽을 수 있습니다.
- **부드러운 스크롤**: 앵커 링크를 누르면 `event.preventDefault()`로 기본 이동을 막고 `scrollIntoView({ behavior: 'smooth' })`로 이동합니다.
- **스크롤 탑 버튼 / 네비게이션 배경 변경**: `scroll` 이벤트에서 위 기준값과 비교합니다. `requestAnimationFrame`으로 한 프레임에 한 번만 처리합니다.
- **다크 모드**: 토글 버튼을 누르면 `<html data-theme="dark">`가 바뀌고 설정이 `localStorage`에 저장됩니다. 새로고침해도 유지됩니다.
  - **처음 방문할 때**: 저장된 값이 없으면 `prefers-color-scheme`으로 OS 테마를 따라갑니다.
  - **사이트를 연 채로 OS 테마를 바꿀 때**: `matchMedia(...).addEventListener('change')`로 감지해 새로고침 없이 바로 바뀝니다.
    단, 사용자가 버튼으로 직접 고른 적이 있으면 그 선택을 우선합니다.

  | 저장된 설정 (`localStorage.theme`) | 처음 적용되는 테마 | OS 테마가 바뀌면 |
  | --- | --- | --- |
  | 없음 | OS 설정 | 따라서 바뀜 |
  | `light` / `dark` | 저장된 값 | 무시 (사용자 선택 유지) |
- **스크롤 애니메이션**: `IntersectionObserver`로 `.reveal` 요소가 화면에 들어오면 나타납니다.

### 폼 유효성 검사
- 이름(2자 이상), 이메일(형식 검사), 메시지(10자 이상)는 필수입니다.
- 에러 메시지는 각 입력칸 바로 아래에 표시됩니다.
- 입력칸을 벗어날 때 처음 검사하고, 그 뒤로는 `input` 이벤트마다 다시 검사합니다. 그래서 고치는 즉시 에러가 사라집니다.
- 제출할 때 `event.preventDefault()`로 새로고침을 막습니다. 에러가 있으면 첫 번째 에러 칸으로 포커스를 옮기고, 없으면 성공 메시지를 보여주고 폼을 비웁니다.

| 필드 | 조건 | 표시되는 오류 메시지 |
| --- | --- | --- |
| 이름 | 비어 있음 | 이름을 입력해주세요. |
| 이름 | 1자 | 이름은 2자 이상 입력해주세요. |
| 이메일 | 비어 있음 | 이메일을 입력해주세요. |
| 이메일 | `@`나 도메인이 없음 (예: `bad-email`) | 올바른 이메일 형식이 아닙니다. (예: you@example.com) |
| 메시지 | 비어 있음 | 메시지를 입력해주세요. |
| 메시지 | 10자 미만 | 메시지는 10자 이상 입력해주세요. |
| (모두 통과) | 제출 | `{이름}님, 메시지가 전송되었습니다. 감사합니다! 🎉` |

오류가 있는 칸은 빨간 테두리, 통과한 칸은 초록 테두리로 표시됩니다.

![폼 오류 메시지 예시: 이메일 형식 오류와 메시지 길이 오류](screenshots/form-errors.png)

### GitHub API 연동
- `fetch` + `async/await`로 `https://api.github.com/users/HEUMJU/repos`를 호출합니다.
- 포크한 저장소는 `filter`로 제외하고, `map`으로 필요한 값만 담은 객체로 바꾼 뒤 카드 HTML로 변환합니다.
- API 데이터는 `innerHTML`에 넣기 전에 이스케이프합니다. (XSS 방지)

#### 상태 전환 조건

| 현재 상태 | 조건 | 다음 상태 | 화면 |
| --- | --- | --- | --- |
| `idle` | 페이지 로드 | `loading` | 스피너 + "로딩 중..." |
| `loading` | 10분 이내 캐시가 있음 | `success` | 카드 목록 (API 호출 생략) |
| `loading` | `response.ok`이고 저장소가 1개 이상 | `success` | 언어 필터 + 카드 목록 |
| `loading` | `response.ok`인데 저장소가 0개 (포크 제외 후) | `success` (`repos: []`) | "표시할 프로젝트가 없습니다" |
| `loading` | `response.ok`가 아님 (403, 404, 500 등) | `error` | 에러 메시지 + 다시 시도 버튼 |
| `loading` | 네트워크 끊김 (`fetch`가 `TypeError`를 던짐) | `error` | 에러 메시지 + 다시 시도 버튼 |
| `error` | "다시 시도" 클릭 | `loading` | 스피너 (처음부터 다시 요청) |
| `success` | 필터 버튼 클릭 | `success` (`filter` 변경) | 해당 언어 카드만 표시 |

#### 오류 종류별 메시지

`try` 안에서 `response.ok`가 아니면 `throw new Error(메시지)`를 하고, `catch`에서 그 메시지로 `error` 상태를 만듭니다.

| 원인 | 판단 기준 | 표시되는 메시지 |
| --- | --- | --- |
| 레이트 리밋 초과 | 상태 코드 `403` 또는 `429` | GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해주세요. (HH:MM 이후 가능) |
| 사용자 없음 | 상태 코드 `404` | GitHub 사용자 'HEUMJU'를 찾을 수 없습니다. |
| 서버 오류 등 | 그 밖의 실패 코드 | 서버가 오류를 반환했습니다. (HTTP 코드) |
| 네트워크 끊김 | `catch`로 받은 에러가 `TypeError` | 네트워크 연결을 확인해주세요. |

모든 경우에 맨 위에는 **"프로젝트를 불러올 수 없습니다."** 가 표시됩니다.
"HH:MM 이후 가능" 시각은 응답 헤더 `x-ratelimit-reset`으로 계산합니다.

#### 책임 분리: 데이터 가공 / HTML 생성 / 렌더링

| 단계 | 담당 | 파일 |
| --- | --- | --- |
| API 응답 → 화면에 필요한 값만 담은 객체 | `fetchRepos()` 안의 `filter` + `map` | `main.js` |
| 객체 하나 → 카드 HTML 문자열 | `createProjectCard(repo)` | `templates.js` |
| 상태 → 어떤 템플릿을 넣을지 결정해 DOM에 반영 | `renderProjects()` | `main.js` |

`templates.js`의 함수들은 값을 받아 문자열만 돌려주고 DOM이나 상태를 건드리지 않습니다. 그래서 카드 모양을 바꿀 때는 이 파일만 보면 됩니다.

### 보너스
- [x] **언어별 프로젝트 필터링** (`array.filter()`)
- [x] **Hero 타이핑 효과**
- [x] **시스템 다크 모드 감지** (`prefers-color-scheme`): 저장된 설정이 없으면 OS 설정을 따릅니다.
- [ ] 폼 실제 전송 (Formspree/EmailJS): 구현하지 않음. 현재는 검증을 통과하면 화면에 성공 메시지만 보여줍니다.

---

## 상태 → 렌더링 흐름

React의 `setState → 리렌더링`을 직접 구현했습니다. 상태는 객체 하나에 모으고, 상태가 바뀐 뒤에는 항상 `render` 함수가 화면을 다시 그립니다.

| # | 사용자 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 테마 버튼 `click` | `themeState.theme = 'dark' \| 'light'` (+ localStorage 저장) | `renderTheme()` → `data-theme` 속성과 아이콘 변경 → CSS 변수가 바뀌어 전체 색상 변경 |
| 2 | 페이지 로드 / 다시 시도 `click` | `projectState.status = 'loading' → 'success' \| 'error'` | `renderProjects()` → 스피너 / 카드 목록 / 에러 메시지 / 빈 상태 |
| 3 | 폼 `input` / `focusout` / `submit` | `formState.values`, `errors`, `touched` 변경 | `renderForm()` → 에러 메시지 표시/숨김, 입력칸 테두리 색, 성공 메시지 |
| 4 | 필터 버튼 `click` | `projectState.filter = 'Python'` 등 | `renderProjects()` → 해당 언어 카드만 표시, 버튼 활성화 표시 |

```mermaid
flowchart LR
    E["사용자 이벤트<br/>click · input · submit · scroll"] --> H["이벤트 핸들러<br/>(addEventListener)"]
    H -->|"상태만 변경"| S[("상태 객체<br/>themeState · projectState · formState")]
    S --> R["render 함수<br/>renderTheme · renderProjects · renderForm"]
    R -->|"innerHTML · textContent · classList"| D["화면 (DOM)"]
    D -. "다음 이벤트" .-> E
```

**상태 객체 구조**

```text
themeState    { theme: "light" | "dark" }
projectState  { status: "idle" | "loading" | "success" | "error",
                repos: [{ name, description, url, language, stars, forks, updatedAt }],
                filter: "All" | "Python" | ...,
                errorMessage: "" }
formState     { values:  { name, email, message },
                errors:  { name, email, message },   // "" 이면 통과
                touched: { name, email, message },   // 검사를 시작한 칸
                successMessage: "" }
```

**예시 ① 다크 모드: 상태와 렌더 함수의 연결** (`main.js`, 설명을 위해 일부 생략)

```js
themeToggle.addEventListener("click", () => {                 // 1. 이벤트
  setTheme(themeState.theme === "dark" ? "light" : "dark");
});

const setTheme = (nextTheme) => {
  themeState.theme = nextTheme;                                // 2. 상태 변경
  localStorage.setItem(THEME_KEY, nextTheme);                  //    (상태 저장)
  renderTheme();                                               // 3. 렌더링 호출
};

const renderTheme = () => {
  const { theme } = themeState;                                // 상태를 읽어서
  root.setAttribute("data-theme", theme);                      // 4. DOM 업데이트
};
```

**예시 ② Projects: 상태를 바꾸는 통로를 하나로**

```js
// Projects 상태는 setProjectState 를 통해서만 바뀌고, 바뀌면 항상 다시 렌더링된다.
const setProjectState = (nextState) => {
  Object.assign(projectState, nextState);
  renderProjects();
};

setProjectState({ status: "loading" });            // → 스피너
setProjectState({ status: "success", repos });     // → 카드 목록
setProjectState({ filter: "Python" });             // → Python 카드만
```

---

## 과제 목표 정리

**1. 시맨틱 태그를 쓰는 이유와 구조 설계 기준**
태그 이름 자체가 역할을 설명하기 때문에 스크린 리더, 검색 엔진, 다른 개발자가 구조를 바로 이해할 수 있습니다.
설계 기준은 이렇습니다. 사이트 공통 영역은 `header`(로고와 `nav`)와 `footer`로 두었습니다.
고유 콘텐츠는 `main` 하나에 담고, 메뉴로 이동할 수 있는 단위마다 `section`을 만들었습니다.
프로젝트 카드는 `article`로 만들었습니다.

- **`section`과 `article`의 차이**: `section`은 페이지 안에서 주제별로 묶은 **일부분**입니다. `article`은 페이지에서 떼어내 다른 곳에 옮겨도 그 자체로 뜻이 통하는 **독립된 콘텐츠**입니다.
- **카드가 `article`인 이유**: 카드 하나에 제목(`h3`), 설명, 언어·별·날짜 정보, 원본 링크가 모두 들어 있습니다. 그래서 다른 페이지에 그대로 옮겨도 "하나의 프로젝트 소개"로 읽힙니다.
  같은 형식이 반복되는 독립 항목(블로그 글, 상품 카드 등)이 `article`의 대표적인 쓰임입니다.
- 반대로 Skills의 기술 항목은 이름 하나뿐이라 혼자서는 의미가 부족하므로 `article`이 아닌 목록(`ul > li`)으로 만들었습니다.

**2. Flexbox와 Grid**
Flexbox는 **1차원**(한 줄) 배치에 맞습니다. 한 방향으로 늘어선 요소의 정렬과 간격을 다룰 때 씁니다.
Grid는 **2차원**(행과 열) 배치에 맞습니다. 칸을 먼저 나누고 그 안에 요소를 채울 때 씁니다.

| 적용 위치 | 선택 | 이유 |
| --- | --- | --- |
| 네비게이션 `.nav` | Flex | `justify-content: space-between`으로 로고는 왼쪽, 메뉴와 버튼은 오른쪽. 가로 한 줄 정렬이 전부라 Flex가 맞습니다. |
| 네비 메뉴 `.nav__menu` | Flex | 모바일은 `column`(세로), 태블릿 이상은 `row`(가로). `flex-direction` 하나로 방향만 바꿉니다. |
| Hero 버튼 `.hero__cta` | Flex + `wrap` | 버튼 두 개를 가로로 놓고, 좁으면 다음 줄로 넘깁니다. |
| About `.about` | Flex | 모바일은 이미지 위·글 아래, 768px부터 이미지 왼쪽·글 오른쪽. |
| 카드 내부 `.project-card` | Flex `column` | 설명에 `flex: 1`을 줘서 설명 길이가 달라도 "GitHub에서 보기" 링크가 카드 아래쪽에 맞춰집니다. |
| Footer `.footer__inner` | Flex | 저작권은 왼쪽, 소셜 아이콘은 오른쪽. |
| Skills `.skills` | Grid | 2열 → 3열 → 6열로 칸 수를 정확히 정하고, 모든 칸의 너비를 똑같이 맞춰야 해서 Grid를 썼습니다. |
| Projects `.projects` | Grid | `repeat(auto-fit, minmax(260px, 1fr))`. 카드가 260px보다 좁아지지 않는 선에서 들어갈 수 있는 만큼 열을 자동으로 만듭니다. 행과 열이 모두 맞춰져서 카드 높이가 줄마다 같습니다. |

간단히 정리하면, **"한 줄에서 어떻게 정렬할까"는 Flex, "몇 칸짜리 표처럼 나눌까"는 Grid**를 기준으로 골랐습니다.

**3. 모바일 퍼스트를 선택한 이유**
가장 큰 이유는 **성능**입니다. 성능이 가장 약한 기기(모바일)가 가장 적은 일을 하도록 만들기 위해서입니다.

- **모바일은 기본 스타일만 적용합니다.** `@media (min-width: …)` 블록은 화면이 넓을 때만 적용됩니다.
  그래서 CPU와 네트워크가 약한 모바일은 데스크톱 규칙을 계산하거나 덮어쓸 필요가 없습니다.
  반대로 데스크톱을 먼저 만들면(`max-width`), 모바일이 데스크톱 규칙을 먼저 적용한 뒤 다시 덮어써야 해서 불필요한 스타일 계산이 생깁니다.
- **무거운 효과는 큰 화면에만 더합니다.** 넓은 여백, 6열 그리드처럼 레이아웃 계산이 많은 규칙은 768px·1024px 미디어 쿼리 안에만 있습니다.
- **콘텐츠 우선순위를 정하기 쉽습니다.** 좁은 화면에서 꼭 필요한 것부터 배치하고, 화면이 넓어질수록 기능을 하나씩 더하는(점진적 향상) 구조가 되어 CSS가 단순해집니다.
- **실제 사용 환경과도 맞습니다.** 포트폴리오 링크는 메신저나 SNS에서 휴대폰으로 열어보는 경우가 많기 때문에, 그 환경을 기준으로 잡았습니다.

**4. querySelector → addEventListener 흐름**
`querySelector`로 요소를 찾고 `addEventListener('click', handler)`로 이벤트가 일어났을 때 실행할 함수를 연결합니다.
나중에 생기는 요소에는 부모 요소에 리스너를 한 번만 다는 **이벤트 위임**을 썼습니다.

**이벤트 위임이 필요한 이유**: `renderProjects()`는 상태가 바뀔 때마다 `innerHTML`로 내용을 통째로 다시 만듭니다.
그러면 기존 버튼은 사라지고 새 버튼이 생기므로, 버튼에 직접 단 리스너도 함께 사라집니다.
그래서 **다시 그려지지 않는 부모**에 리스너를 한 번만 달고, `event.target.closest()`로 실제로 클릭된 버튼을 찾습니다.

| 리스너를 단 부모 (그대로 유지) | 실제로 클릭되는 요소 (매번 새로 생김) | 찾는 방법 | 동작 |
| --- | --- | --- | --- |
| `#projects-container` | 에러 화면의 "다시 시도" 버튼 | `closest('[data-action="retry"]')` | `fetchRepos()` 재호출 |
| `#project-filters` | 언어 필터 버튼 (All, Python, …) | `closest('[data-filter]')` | `setProjectState({ filter })` |
| `#contact-form` | 이름·이메일·메시지 입력칸 3개 | `event.target.name` | `input`·`focusout` 하나로 세 칸 모두 처리 |

입력칸은 다시 만들어지지 않지만, 같은 일을 하는 리스너를 세 번 달 필요가 없어서 폼에도 위임을 썼습니다.

**5. 화살표 함수, 구조분해 할당, map/filter**
- **화살표 함수**는 콜백을 짧게 쓸 수 있게 해줍니다.
- **구조분해 할당**(`({ name, language }) => ...`)은 API 객체에서 필요한 값만 바로 꺼낼 수 있어 코드가 짧고 명확해집니다.
- **map**은 데이터 배열을 HTML 배열로 바꾸고, **filter**는 조건에 맞는 항목만 남깁니다.

**6. fetch + async/await와 상태 UI**
`await fetch()`를 하기 전에 상태를 `loading`으로 바꿔 스피너를 보여줍니다.
`response.ok`가 아니면 직접 에러를 던지고, `catch`에서 상태를 `error`로 바꿔 메시지와 재시도 버튼을 보여줍니다.
성공하면 `success`로 바꾸고, 저장소가 0개면 빈 상태를, 아니면 카드를 렌더링합니다.

**7. 이벤트 → 상태 → DOM**
위 "상태 → 렌더링 흐름" 표의 4가지 흐름 모두 같은 구조입니다.
이벤트 핸들러는 **상태만** 바꾸고, DOM을 바꾸는 일은 **render 함수만** 합니다.
이렇게 나누면 화면은 언제나 상태를 그대로 보여주게 되고, 이것이 React가 자동으로 해주는 일입니다.

---

## 코드 규칙 체크

- [x] `var`를 쓰지 않고 `const`, `let`만 사용
- [x] HTML에 `onclick` 같은 인라인 이벤트 대신 `addEventListener` 사용
- [x] 인라인 스타일(`style="..."`) 사용하지 않음
- [x] `<script defer>`로 JS 연결
- [x] 모든 이미지에 의미 있는 `alt` 속성
- [x] 모든 폼 요소에 `<label for>`와 `id` 연결
- [x] `click`, `submit`, `scroll`, `input` 이벤트 처리
