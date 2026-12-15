/**
 * 첫 페인트 전에 저장된 테마를 복원하는 인라인 스크립트.
 *
 * 사이트 기본은 라이트다. OS의 다크 모드 설정은 보지 않는다 — 흰 카드 위에 흰 글씨가
 * 겹치는 사고를 피하려면, 사용자가 토글로 고른 경우에만 다크가 되어야 한다.
 */
export const THEME_STORAGE_KEY = "indexworld-theme";

export const THEME_SCRIPT = `(function(){try{var stored=localStorage.getItem('${THEME_STORAGE_KEY}');var dark=stored==='dark';var root=document.documentElement;root.dataset.theme=dark?'dark':'light';root.style.colorScheme=dark?'dark':'light';}catch(error){}})();`;
