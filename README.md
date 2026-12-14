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
│   └── main.js         # 모든 인터랙션 & API 연동
├── images/
│   ├── profile.svg     # 프로필 이미지
│   └── favicon.svg
├── screenshots/        # README용 스크린샷
└── README.md
```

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

---

## 기능 목록

### 인터랙션
- **햄버거 메뉴**: 768px 미만에서 버튼을 누르면 `classList.toggle('active')`로 메뉴가 열리고 닫힙니다. 메뉴 링크를 누르거나 `Esc` 키를 누르면 닫힙니다.
- **부드러운 스크롤**: 앵커 링크를 누르면 `event.preventDefault()`로 기본 이동을 막고 `scrollIntoView({ behavior: 'smooth' })`로 이동합니다.
- **스크롤 탑 버튼 / 네비게이션 배경 변경**: `scroll` 이벤트에서 위 기준값과 비교합니다. `requestAnimationFrame`으로 한 프레임에 한 번만 처리합니다.
- **다크 모드**: 토글 버튼을 누르면 `<html data-theme="dark">`가 바뀌고 설정이 `localStorage`에 저장됩니다. 새로고침해도 유지됩니다.
- **스크롤 애니메이션**: `IntersectionObserver`로 `.reveal` 요소가 화면에 들어오면 나타납니다.

### 폼 유효성 검사
- 이름(2자 이상), 이메일(형식 검사), 메시지(10자 이상)는 필수입니다.
- 에러 메시지는 각 입력칸 바로 아래에 표시됩니다.
- 입력칸을 벗어날 때 처음 검사하고, 그 뒤로는 `input` 이벤트마다 다시 검사합니다. 그래서 고치는 즉시 에러가 사라집니다.
- 제출할 때 `event.preventDefault()`로 새로고침을 막습니다. 에러가 있으면 첫 번째 에러 칸으로 포커스를 옮기고, 없으면 성공 메시지를 보여주고 폼을 비웁니다.

### GitHub API 연동
- `fetch` + `async/await`로 `https://api.github.com/users/HEUMJU/repos`를 호출합니다.
- `try/catch`로 에러를 처리하고 원인별로 다른 메시지를 보여줍니다.
  - **403 / 429 (레이트 리밋)**: "요청 한도를 초과했습니다"와 함께 다시 시도할 수 있는 시각을 표시합니다.
  - **404**: 사용자를 찾을 수 없음
  - **네트워크 오류**: 연결 확인 안내
- 포크한 저장소는 `filter`로 제외하고, `map`으로 필요한 값만 담은 객체로 바꾼 뒤 카드 HTML로 변환합니다.
- API 데이터는 `innerHTML`에 넣기 전에 이스케이프합니다. (XSS 방지)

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

```js
// 예시: Projects 상태는 setProjectState 를 통해서만 바뀌고, 바뀌면 항상 다시 렌더링된다.
const setProjectState = (nextState) => {
  Object.assign(projectState, nextState);
  renderProjects();
};
```

---

## 과제 목표 정리

**1. 시맨틱 태그를 쓰는 이유와 구조 설계 기준**
태그 이름 자체가 역할을 설명하기 때문에 스크린 리더, 검색 엔진, 다른 개발자가 구조를 바로 이해할 수 있습니다.
설계 기준은 이렇습니다. 사이트 공통 영역은 `header`(로고와 `nav`)와 `footer`로 두었습니다.
고유 콘텐츠는 `main` 하나에 담고, 메뉴로 이동할 수 있는 단위마다 `section`을 만들었습니다.
프로젝트 카드는 따로 떼어내도 의미가 통하는 독립 콘텐츠라서 `article`로 만들었습니다.

**2. Flexbox와 Grid**
Flexbox는 **1차원**(한 줄) 배치에 맞습니다. 그래서 "로고는 왼쪽, 메뉴는 오른쪽"처럼 한 축으로 정렬하는 네비게이션에 썼습니다.
Grid는 **2차원**(행과 열) 배치에 맞습니다. Projects 카드에는 `repeat(auto-fit, minmax(260px, 1fr))`을 써서 미디어 쿼리 없이도 화면 너비에 따라 열 개수가 바뀝니다.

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
카드와 필터 버튼처럼 나중에 생기는 요소에는 부모 요소에 리스너를 한 번만 다는 **이벤트 위임**을 썼습니다.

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
