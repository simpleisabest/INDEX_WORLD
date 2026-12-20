// Single source of truth for the service operator details shown on legal pages,
// the home footer and the contact page.
export const operator = {
  company: "비자이토(BIZAITO)",
  representative: "유광호",
  businessNumber: "496-11-03655",
  mailOrderNumber: "제2026-서울강서-3402호",
  phone: "0507-0179-3889",
  email: "simpleisabest@gmail.com",
  /** 푸터 최하단 문의 한 줄 — 2026-12-20 지시(`[#132980]`·`[#132995]`) `[편지] support@indexworld.app` */
  supportEmail: "support@indexworld.app",
};

export const siteOrigin = "https://indexworld.app";

export const operatorSummary = `${operator.company} · 대표 ${operator.representative} · 사업자등록번호 ${operator.businessNumber} · 통신판매업 ${operator.mailOrderNumber}`;

export const operatorContact = `${operator.phone} · ${operator.email}`;
