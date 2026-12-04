import { connectedIndicatorSeries } from "@/lib/data/catalog";
import { validatePublication } from "@/lib/data/publication";
import { explainers } from "@/lib/content/explainers";
import { displayUnit } from "@/lib/units";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const nf = (value: number, digits = 2) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: digits }).format(value);

export function ExplainerIndex() {
  return <section id="guides" className="section shell explainer-index" aria-labelledby="guides-heading">
    <div className="section-title">
      <div><p>INDICATOR EXPLAINERS · {explainers.length}</p><h2 id="guides-heading">지표를 읽는 방법</h2></div>
      <div className="section-title-side"><a href={`${basePath}/guides/`}>전체 해설 보기 →</a></div>
    </div>
    <p className="explainer-index-lead">숫자만으로는 알 수 없는 정의, 산출 방식, 다른 통계와의 차이를 지표마다 정리했습니다. 모든 해설은 아래 차트와 같은 검증 데이터에서 생성되며, 최신 값과 기준시점, 출처·라이선스를 함께 표시합니다.</p>
    <div className="explainer-index-grid">
      {explainers.map(item => {
        const points = connectedIndicatorSeries(item.indicatorId);
        validatePublication(points);
        const latest = points.at(-1)!;
        return <a key={item.slug} href={`${basePath}/korea/${item.slug}/`} className="explainer-index-card">
          <span>{item.eyebrow.replace("INDICATOR EXPLAINER · ", "")}</span>
          <strong>{item.title.ko}</strong>
          <p>{item.summary.ko}</p>
          <small>{latest.reference_period} · {nf(latest.value)} {displayUnit(latest.unit)}</small>
        </a>;
      })}
    </div>
  </section>;
}
