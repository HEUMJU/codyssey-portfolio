/**
 * 사이트 설정값
 * - 본인 정보에 맞게 이 파일만 수정하면 된다.
 * - 아래 기준값(px, threshold)은 README에도 명시되어 있다.
 */
const CONFIG = {
  // GitHub 아이디 (https://api.github.com/users/{githubUsername}/repos)
  githubUsername: "HEUMJU",

  // 스크롤 기준값
  navScrollThreshold: 60, // 이 값(px) 이상 스크롤하면 네비게이션 배경색 변경
  scrollTopThreshold: 300, // 이 값(px) 이상 스크롤하면 "맨 위로" 버튼 표시

  // Intersection Observer 임계값: 요소가 20% 이상 보이면 애니메이션 실행
  revealThreshold: 0.2,

  // Hero 타이핑 효과 문구
  typingPhrases: [
    "코디세이에서 웹 개발을 배우고 있어요.",
    "이벤트 → 상태 → 렌더링을 이해하고 싶어요.",
    "순수 JavaScript로 이 페이지를 만들었어요.",
  ],

  // GitHub API 응답 캐시 시간 (레이트 리밋 보호용, 밀리초)
  cacheDuration: 10 * 60 * 1000,
};
