/**
 * INDEX WORLD — 카테고리(디렉토리) 페이지 GEO·AEO 보강 블록 문구 (2026-12-24 1차).
 *
 *  · 카테고리 안 대표 글의 실제 자주 묻는 질문을 그대로 보여 주고,
 *    글 목록 비교표 · 안쪽 링크 · FAQPage/HowTo/Organization/Service 구조화 데이터를 붙인다.
 *  · 문장은 이 데이터 모듈에만 둔다(15개 로케일 UI 문구 게이트 — components 에는 한국어 리터럴을 넣지 않는다).
 */
export const BLOG_CATEGORY_COPY = {
  sectionLabel: (name: string) => `${name} 자주 묻는 질문과 글 목록`,
  titleSuffix: "자주 묻는 질문",
  lead: (name: string, featuredTitle: string) =>
    `${name} 카테고리에서 가장 많이 읽는 「${featuredTitle}」의 질문과 답을 모았어요. 아래 표에서 글 목록과 읽는 시간을 한눈에 볼 수 있습니다.`,
  tableCaption: (name: string) => `${name} 글 한눈에 보기 · 2026년 12월 기준`,
  colTitle: "글 제목",
  colMinutes: "읽는 시간",
  colReviewed: "최근 개정",
  minuteUnit: "분",
  allGuides: "블로그 전체 글 보기",
  categoryLink: (name: string) => `${name} 해설`,
  copyright: "© 2026 INDEX WORLD · 비자이토(BIZAITO). 모든 권리는 보호됩니다.",
  orgName: "INDEX WORLD",
  serviceName: "INDEX WORLD 거시 지표 해설",
  serviceType: "경제 지표 정의·구조 해설",
  serviceDescription: "지수·환율·금리·성장·물가 같은 거시 지표의 정의와 구조를 출처·기준시점과 함께 설명하는 무료 해설입니다.",
  howToDescription: (name: string) => `${name} 지표를 정의·기준시점·실제 값 순서로 확인하는 3단계입니다.`,
  howToName: (name: string) => `${name} 지표 읽는 순서`,
  howToSteps: [
    { name: "정의 확인", text: "지표가 무엇을 재는 값인지 카테고리 글에서 정의부터 확인합니다." },
    { name: "기준시점·발표처 확인", text: "값이 언제, 어디서 발표된 것인지와 기준시점을 함께 확인합니다." },
    { name: "실제 값 비교", text: "INDEX WORLD 지표 페이지에서 실제 값과 추이를 비교합니다." },
  ],
  /** 카테고리 글 FAQ 가 3개 미만일 때 카테고리 자체 소개 말로 채우는 질문·답 (가짜 수치 없음). */
  fallback: {
    q1: (name: string) => `${name} 카테고리는 무엇을 다루나요?`,
    a1: (description: string, intro0: string, lead: string) => `${description} ${intro0 || lead}`,
    q2: (name: string) => `${name} 글은 어떤 순서로 읽으면 되나요?`,
    a2: (intro1: string, lead: string, title: string) =>
      `${intro1 || lead} 대표 글 「${title}」에서 정의와 예시를 순서대로 확인하면 됩니다.`,
    q3: (name: string) => `${name}에서 먼저 볼 글은 무엇인가요?`,
    a3: (title: string, description: string) => `가장 최근에 개정한 「${title}」을 먼저 보세요. ${description}`,
  },
} as const;
