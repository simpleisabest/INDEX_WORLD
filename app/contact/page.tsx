import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { operator } from "@/lib/site";

export const metadata: Metadata = {
  title: "문의하기 | INDEX WORLD",
  description: "INDEX WORLD 데이터 오류 제보, 출처 정정, 광고·제휴, 권리 침해, 서비스 장애 문의 창구와 응답 기준을 안내합니다.",
  alternates: { canonical: "/contact/" },
};

const inquiryTypes = [
  ["데이터 오류·출처 정정", "수치가 원자료와 다르거나 기준시점·단위·출처 표기가 잘못된 경우", "지표 이름(ID), 기준시점, 화면에 표시된 값, 원출처에서 확인한 값과 링크"],
  ["광고·제휴", "광고 게재, 데이터 제휴, 인용·재배포 문의", "희망하는 매체·용도, 게재 기간, 참조할 페이지 주소"],
  ["권리 침해", "저작권·라이선스·상표권 등 권리 침해를 주장하는 경우", "권리 근거 자료, 문제가 된 페이지 주소, 연락 가능한 정보"],
  ["서비스 장애", "페이지가 열리지 않거나 차트·다운로드가 동작하지 않는 경우", "발생 시각, 사용 중인 브라우저와 기기, 오류 화면 캡처"],
] as const;

export default function Contact() {
  return <PolicyPage eyebrow="CONTACT · 문의" title="문의하기" summary="INDEX WORLD는 공식 출처의 데이터를 검증해 공개합니다. 데이터 오류 제보와 정정 요청을 가장 중요하게 처리하며, 어떤 문의든 확인 후 회신합니다." updated="2026-12-05">
    <section>
      <h2>이메일 문의</h2>
      <p>모든 문의는 <a href={`mailto:${operator.email}`}>{operator.email}</a> 또는 <a href="https://pf.kakao.com/_TxhpeX" target="_blank" rel="noopener noreferrer">카카오톡 채널</a>로 받습니다. 제목에 문의 유형을 적어 주시면 더 빠르게 담당을 확인할 수 있습니다. 예: <code>[데이터 오류] 아파트 매매가격지수 2026-09</code>.</p>
      <p>고객 문의는 이메일과 카카오톡 채널로만 운영합니다. 사업자 정보에 표기된 전화번호 {operator.phone}은(는) 법정 고지용이며, 문의 창구로 사용하지 않습니다.</p>
    </section>
    <section>
      <h2>문의 유형과 준비할 정보</h2>
      <table>
        <caption>문의 유형별 안내</caption>
        <thead><tr><th scope="col">유형</th><th scope="col">내용</th><th scope="col">함께 보내 주실 정보</th></tr></thead>
        <tbody>
          {inquiryTypes.map(([type, description, needs]) => <tr key={type}><th scope="row">{type}</th><td>{description}</td><td>{needs}</td></tr>)}
        </tbody>
      </table>
    </section>
    <section>
      <h2>응답 기준</h2>
      <p>영업일 기준 2~3일 이내에 접수 확인과 처리 방향을 회신합니다. 원자료 확인이 필요한 데이터 정정은 출처 기관의 공표 주기와 검증 절차에 따라 더 걸릴 수 있으며, 이 경우 진행 상황과 예상 일정을 먼저 알려 드립니다.</p>
      <p>정정이 확인되면 데이터 버전과 기준시점을 함께 갱신하고, 해당 지표를 사용하는 화면에 반영합니다. 정정 이력은 방법론 페이지와 데이터 파일의 버전 정보로 추적할 수 있습니다.</p>
    </section>
    <section>
      <h2>운영 주체</h2>
      <ul>
        <li>상호: {operator.company}</li>
        <li>대표: {operator.representative}</li>
        <li>사업자등록번호: {operator.businessNumber}</li>
        <li>통신판매업 신고번호: {operator.mailOrderNumber}</li>
        <li>이메일: <a href={`mailto:${operator.email}`}>{operator.email}</a> · 카카오톡 채널: <a href="https://pf.kakao.com/_TxhpeX" target="_blank" rel="noopener noreferrer">pf.kakao.com/_TxhpeX</a></li>
        <li>전화(법정 고지): {operator.phone}</li>
      </ul>
      <p>사업장 방문 상담은 운영하지 않습니다. 우편물이 필요한 경우 위 이메일로 먼저 연락해 주시면 수령 주소를 안내합니다.</p>
    </section>
    <section>
      <h2>English</h2>
      <p>For data corrections, licensing, advertising, or technical issues, email <a href={`mailto:${operator.email}`}>{operator.email}</a>. Include the indicator name, reference period, the value shown on the site, and the value in the original source. We reply within 2–3 business days.</p>
    </section>
  </PolicyPage>;
}
