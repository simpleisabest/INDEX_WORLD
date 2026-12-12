/**
 * 사이트 루트 QR 생성 — public/brand/indexworld-qr.svg
 *
 * 헤더 공유 버튼의 QR 패널이 이 파일을 그대로 읽는다(런타임 생성 없음, 추가 JS 0).
 * 스캔이 목적이므로 바탕은 항상 흰색, 모듈은 짙은 남색(#14213D)으로 고정한다.
 * 실행: node scripts/make-qr.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import QRCode from "qrcode";

const url = "https://indexworld.app/";
const out = "public/brand/indexworld-qr.svg";

const svg = await QRCode.toString(url, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 2,
  width: 300,
  color: { dark: "#14213dff", light: "#ffffffff" },
});

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log(`QR written: ${out} (${url})`);
