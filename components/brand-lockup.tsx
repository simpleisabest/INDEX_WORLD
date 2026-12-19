/**
 * INDEX WORLD 브랜드 — 플레이스토어 앱 아이콘급 스쿼클 배지 + 워드마크(2026-12-19).
 * 배지는 남색→로열블루 그라데이션 스쿼클 + 굵은 지구본 심볼 SVG, 글자는 HTML 로 그린다.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function BrandLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`ix-brand ${className}`.trim()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="ix-brand__mark"
        src={`${basePath}/brand/index-world-mark.svg?v=20261219`}
        alt=""
        width={38}
        height={38}
        decoding="async"
      />
      <span className="ix-brand__word" aria-hidden="true">
        INDEX <b>WORLD</b>
        <sup>™</sup>
      </span>
    </span>
  );
}
