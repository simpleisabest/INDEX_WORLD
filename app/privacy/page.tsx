import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { operator } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침 | INDEX WORLD",
  description: "INDEX WORLD가 처리하는 개인정보 항목, 목적, 보유기간과 Google AdSense 제3자 광고 쿠키, 맞춤광고 옵트아웃 방법, 개인정보 보호책임자를 안내합니다.",
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return <PolicyPage eyebrow="PRIVACY POLICY · 개인정보처리방침" title="개인정보처리방침" summary="INDEX WORLD(이하 “서비스”)는 회원가입 없이 이용할 수 있는 공개 데이터 탐색 서비스입니다. 이 방침은 서비스가 어떤 정보를 처리하고, 어떤 목적으로 얼마 동안 보관하며, 이용자가 어떤 권리를 어떻게 행사할 수 있는지 설명합니다." path="/privacy/">
    <section>
      <h2>1. 처리하는 개인정보 항목과 수집 방법</h2>
      <p>서비스는 이름, 주민등록번호, 주소, 결제수단처럼 이용자를 직접 식별하는 정보를 요구하지 않으며, 회원 계정이나 데이터베이스 기반 개인 프로필을 운영하지 않습니다. 다만 서비스를 제공하는 과정에서 다음 정보가 자동 또는 이용자의 선택으로 처리될 수 있습니다.</p>
      <ul>
        <li><strong>접속 기록:</strong> 웹 서버와 호스팅 사업자가 남기는 IP 주소, 접속 일시, 요청한 주소(URL), 브라우저 종류와 운영체제, 참조 페이지, 오류 코드. 보안, 장애 대응, 비정상 트래픽 차단을 위해 처리됩니다.</li>
        <li><strong>브라우저 저장소:</strong> 언어 선택과 화면 설정을 기억하기 위한 값. 서비스는 이 값을 이용자의 브라우저에만 저장하며 서버로 전송하지 않습니다.</li>
        <li><strong>이메일 문의:</strong> 이용자가 문의 메일을 보내면 발신자 이메일 주소, 이름(서명한 경우), 메시지 본문과 첨부파일이 처리됩니다. 문의 답변과 데이터 오류 확인 목적으로만 사용합니다.</li>
        <li><strong>광고 관련 정보:</strong> Google AdSense가 광고를 게재할 때 쿠키와 유사 기술을 통해 브라우저 정보, 대략적인 위치, 광고 상호작용 기록이 처리될 수 있습니다. 자세한 내용은 5항에서 설명합니다.</li>
      </ul>
      <p>이용자는 개인정보 처리에 동의하지 않을 권리가 있습니다. 광고 쿠키를 거부해도 데이터 열람 기능은 그대로 이용할 수 있으나, 맞춤광고는 표시되지 않습니다.</p>
    </section>
    <section>
      <h2>2. 개인정보의 처리 목적</h2>
      <p>처리하는 정보는 다음 목적 범위에서만 사용하며, 목적이 바뀌면 사전에 이 방침을 통해 알립니다.</p>
      <ul>
        <li>데이터·차트·비교 화면 등 서비스 기능의 제공과 유지</li>
        <li>접속 장애, 오류, 보안 사고의 확인과 대응</li>
        <li>이용자 문의와 데이터 오류 제보에 대한 답변 및 정정 처리</li>
        <li>광고 게재를 통한 무료 서비스 운영 비용 충당(Google AdSense)</li>
      </ul>
    </section>
    <section>
      <h2>3. 보유 및 이용 기간</h2>
      <p>처리 목적이 달성되면 정보를 지체 없이 파기합니다. 다만 관련 법령에 따라 보존해야 하는 경우에는 해당 기간 동안 분리 보관합니다.</p>
      <table>
        <caption>처리 항목별 보유 기간</caption>
        <thead><tr><th scope="col">항목</th><th scope="col">보유 기간</th></tr></thead>
        <tbody>
          <tr><th scope="row">웹 서버 접속 기록</th><td>호스팅 사업자(GitHub)의 보존 정책에 따르며, 서비스 목적 달성 시까지 최소 기간 보관</td></tr>
          <tr><th scope="row">브라우저 저장소 설정</th><td>이용자가 브라우저 저장소를 지우거나 직접 삭제할 때까지</td></tr>
          <tr><th scope="row">문의 이메일</th><td>답변 완료 후 3년 이내 파기(분쟁 대응 기록은 3년)</td></tr>
          <tr><th scope="row">광고 쿠키</th><td>Google의 쿠키 정책에 따름(맞춤광고 쿠키는 최대 24개월)</td></tr>
        </tbody>
      </table>
    </section>
    <section>
      <h2>4. 개인정보의 파기 절차와 방법</h2>
      <p>보유 기간이 지나거나 처리 목적이 달성된 정보는 전자적 파일 형태인 경우 복구할 수 없는 방법으로 삭제하고, 종이 문서인 경우 분쇄합니다. 법령에 따라 보존하는 정보는 별도 저장소에서 목적 외 접근을 차단한 상태로 보관한 뒤 기간이 끝나면 같은 방법으로 파기합니다.</p>
    </section>
    <section>
      <h2>5. 쿠키와 제3자 광고(Google AdSense)</h2>
      <p>서비스는 무료로 운영되며, 광고 수익으로 데이터 수집·검증·서버 운영 비용을 충당합니다. 이 사이트에는 Google AdSense 게시자 ID <code>ca-pub-6775676862232694</code>가 연결되어 있습니다. 광고가 게재되는 경우 Google과 그 파트너는 쿠키를 사용하여 이용자의 이전 방문 기록을 기반으로 광고를 표시할 수 있습니다.</p>
      <ul>
        <li>Google을 포함한 제3자 공급업체는 쿠키를 사용하여 이용자가 이 사이트 또는 다른 사이트를 방문한 기록을 바탕으로 광고를 게재합니다.</li>
        <li>Google의 광고 쿠키(예: DoubleClick 쿠키)는 이용자가 이 사이트와 다른 사이트를 방문한 기록에 기반한 맞춤광고를 게재할 수 있도록 합니다.</li>
        <li>이용자는 <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer">Google 광고 설정</a>에서 맞춤광고를 사용 중지할 수 있습니다. 여러 공급업체의 맞춤광고를 한 번에 거부하려면 <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a> 또는 <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noreferrer">Your Online Choices</a>를 이용할 수 있습니다.</li>
        <li>맞춤광고를 사용 중지해도 광고는 계속 표시되지만, 이용자의 관심사와 무관한 일반 광고가 표시됩니다.</li>
        <li>브라우저 설정에서 쿠키 저장을 거부하거나 삭제할 수 있습니다. 다만 언어 설정 등 일부 편의 기능이 초기화될 수 있습니다.</li>
      </ul>
      <p>Google이 파트너 사이트의 정보를 어떻게 사용하는지는 <a href="https://policies.google.com/technologies/partner-sites?hl=ko" target="_blank" rel="noreferrer">Google 파트너 사이트 정책</a>에서 확인할 수 있습니다. 서비스는 이용자의 개인정보를 광고주에게 판매하거나 제공하지 않습니다.</p>
    </section>
    <section>
      <h2>6. 제3자 제공과 처리위탁, 국외 이전</h2>
      <p>서비스는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 서비스 운영에 필요한 범위에서 아래 사업자가 정보를 처리하며, 이는 개인정보 보호법상 처리위탁 및 국외 이전에 해당할 수 있습니다.</p>
      <table>
        <caption>처리위탁 및 국외 이전</caption>
        <thead><tr><th scope="col">수탁자</th><th scope="col">이전 국가</th><th scope="col">이전 항목·목적</th></tr></thead>
        <tbody>
          <tr><th scope="row">Google LLC (Google AdSense 광고)</th><td>미국</td><td>접속·광고 관련 쿠키와 기기 정보, 광고 게재와 성과 측정</td></tr>
          <tr><th scope="row">GitHub, Inc. (GitHub Pages 호스팅)</th><td>미국</td><td>웹 서버 접속 기록, 사이트 제공과 보안</td></tr>
        </tbody>
      </table>
      <p>이전 방법은 서비스 이용 시 네트워크를 통한 전송이며, 이전 시점은 이용자가 사이트에 접속하거나 광고가 게재될 때입니다. 이용자는 국외 이전을 거부할 수 있으나, 이 경우 광고 기반 무료 서비스 이용에 제한이 있을 수 있습니다.</p>
    </section>
    <section>
      <h2>7. 정보주체의 권리와 행사 방법</h2>
      <p>이용자는 언제든지 자신의 개인정보에 대해 열람, 정정, 삭제, 처리정지를 요구할 수 있습니다. 브라우저 저장소는 이용자가 직접 삭제할 수 있고, 광고 쿠키는 5항의 옵트아웃 도구로 거부할 수 있습니다. 그 밖의 요구는 아래 개인정보 보호책임자에게 이메일로 보내면 본인 확인 후 영업일 기준 10일 이내에 처리 결과를 알려 드립니다.</p>
    </section>
    <section>
      <h2>8. 아동의 개인정보</h2>
      <p>서비스는 만 14세 미만 아동을 주 대상으로 하지 않으며, 아동의 개인정보를 의도적으로 수집하지 않습니다. 보호자가 아동의 정보가 처리되었다고 판단하면 문의처로 알려 주시면 즉시 확인해 파기합니다.</p>
    </section>
    <section>
      <h2>9. 개인정보 보호책임자 및 문의처</h2>
      <p>개인정보 처리와 관련한 문의, 열람·정정·삭제 요구, 불만 처리는 아래로 연락해 주십시오.</p>
      <ul>
        <li>개인정보 보호책임자: {operator.representative}</li>
        <li>상호: {operator.company} · 사업자등록번호 {operator.businessNumber} · 통신판매업 신고번호 {operator.mailOrderNumber}</li>
        <li>이메일: <a href={`mailto:${operator.email}`}>{operator.email}</a></li>
        <li>전화: {operator.phone}</li>
      </ul>
      <p>개인정보 침해에 대한 신고나 상담이 필요하면 개인정보침해신고센터(국번없이 118), 개인정보분쟁조정위원회(1833-6972), 대검찰청 사이버수사과(1301), 경찰청 사이버수사국(182)에 문의할 수 있습니다.</p>
    </section>
    <section>
      <h2>10. 방침의 변경과 시행</h2>
      <p>이 방침은 2026년 12월 5일부터 적용됩니다. 법령, 서비스 기능, 광고 사업자 변경 등으로 내용이 바뀌면 시행 7일 전부터 이 페이지에 게시하며, 이용자 권리에 중대한 변경이 있는 경우에는 30일 전에 알립니다.</p>
      <p>English summary: INDEX WORLD does not operate user accounts. It processes server logs for security, browser storage for language preference, and inquiry emails for replies. Google AdSense may use third-party cookies for personalized advertising; you can opt out via Google Ads Settings or aboutads.info. The privacy officer is {operator.representative}, reachable at {operator.email}.</p>
    </section>
  </PolicyPage>;
}
