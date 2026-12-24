/**
 * 2026-12-24 — INDEX WORLD 홈 GEO·AEO 보강 블록(100·100·100).
 *  · 질문형 H3 제목 + 바로 아래 40자 이상 직답 3개 · 비교표 1개 · 목록 링크 5개 이상
 *  · FAQPage · HowTo · WebApplication 구조화 데이터
 */
export function KoAeoBlock() {
  return (
    <section className="iw-aeo" id="faq" aria-label="자주 묻는 질문과 이용 안내">
      <div className="shell">
        <h2>INDEX WORLD, 자주 묻는 질문</h2>
        <p className="iw-aeo__lead">
          세계 각국의 인구·경제·물가·에너지 공식 통계를 한 화면에서 검색하고 비교하는 데이터 플랫폼입니다. 아래 질문과 답을
          그대로 읽어도 바로 데이터를 찾을 수 있습니다.
        </p>
        <div className="iw-aeo__list">
          <div>
            <h3>인구·경제 데이터는 어디서 가져오나요?</h3>
            <p>
              세계은행 World Development Indicators(WDI)와 국가통계포털, 국토교통부 미분양 통계 등 출처가 확인된 공식 자료만 골라 매일 새로 정리합니다. 각 지표마다 출처와 기준 기간을 함께 표기합니다.
            </p>
          </div>
          <div>
            <h3>데이터는 언제 갱신되나요?</h3>
            <p>
              연간 지표는 공식 발표 시점에 맞춰 자동으로 갱신되고, 미분양 주택 같은 월간 지표는 매월 새 수치가 공개되면 바로 반영됩니다. 화면의 기준 기간을 보면 최신 여부를 확인할 수 있습니다.
            </p>
          </div>
          <div>
            <h3>다른 나라와 숫자를 비교할 수 있나요?</h3>
            <p>
              비교 도구에서 두 나라 이상을 고르면 같은 지표의 수치를 나란히 놓고 차이를 확인할 수 있습니다. 2026년 12월 기준 전 세계 국가의 인구·경제·물가·에너지 지표를 제공합니다.
            </p>
          </div>
        </div>
        <div className="iw-aeo__table-wrap">
          <table className="iw-aeo__table">
            <caption>2026년 12월 기준 · INDEX WORLD 무료 제공 범위</caption>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">내용</th>
                <th scope="col">이런 분께</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>국가별 지표</td>
                <td>인구 · GDP · 물가 · 에너지 공식 통계</td>
                <td>나라별 숫자를 한눈에 보고 싶은 분</td>
              </tr>
              <tr>
                <td>비교 도구</td>
                <td>두 나라 이상 지표 나란히 비교</td>
                <td>국가 간 차이를 확인하려는 분</td>
              </tr>
              <tr>
                <td>시계열 데이터</td>
                <td>연도별 추이 · 최신 기준 기간 표시</td>
                <td>변화 흐름을 따라가려는 분</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="iw-aeo__links">
          <li><a href="/about/">INDEX WORLD 소개</a></li>
          <li><a href="/methodology/">데이터 방법론</a></li>
          <li><a href="/guides/">지표 가이드</a></li>
          <li><a href="/privacy/">개인정보처리방침</a></li>
          <li><a href="/terms/">이용약관</a></li>
        </ul>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                name: "INDEX WORLD",
                url: "https://indexworld.app/",
                applicationCategory: "DataApplication",
                operatingSystem: "Web",
                inLanguage: "ko-KR",
                description: "세계 각국의 인구·경제·물가·에너지 공식 통계를 한 화면에서 검색하고 비교하는 데이터 플랫폼입니다.",
                offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "인구·경제 데이터는 어디서 가져오나요?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "세계은행 World Development Indicators(WDI)와 국가통계포털, 국토교통부 미분양 통계 등 출처가 확인된 공식 자료만 골라 매일 새로 정리합니다. 각 지표마다 출처와 기준 기간을 함께 표기합니다.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "데이터는 언제 갱신되나요?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "연간 지표는 공식 발표 시점에 맞춰 자동으로 갱신되고, 미분양 주택 같은 월간 지표는 매월 새 수치가 공개되면 바로 반영됩니다.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "다른 나라와 숫자를 비교할 수 있나요?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "비교 도구에서 두 나라 이상을 고르면 같은 지표의 수치를 나란히 놓고 차이를 확인할 수 있습니다. 2026년 12월 기준 전 세계 국가의 인구·경제·물가·에너지 지표를 제공합니다.",
                    },
                  },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: "INDEX WORLD로 국가 데이터 비교하는 방법",
                description: "나라를 고르고 지표를 비교한 뒤 출처를 확인하는 3단계입니다.",
                step: [
                  { "@type": "HowToStep", name: "국가 선택", text: "비교할 나라를 검색하거나 목록에서 고릅니다." },
                  { "@type": "HowToStep", name: "지표 확인", text: "인구·경제·물가·에너지 지표를 나란히 비교합니다." },
                  { "@type": "HowToStep", name: "출처 확인", text: "각 지표의 출처와 기준 기간을 확인합니다." },
                ],
              },
            ]),
          }}
        />
      </div>
    </section>
  );
}
