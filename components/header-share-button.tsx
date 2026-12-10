"use client";

import { useEffect, useRef, useState } from "react";

type HeaderShareProps = {
  label: string;
  copied: string;
  failed: string;
  title: string;
  /** 추천 문구. 넘기면 제목·주소와 함께 보내고, 복사도 문구와 주소를 함께 넣는다. */
  text?: string;
};

function legacyCopy(text: string): boolean {
  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(field);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Always-visible header share control: installed PWAs have no address bar, so
 * this is how the page reaches someone else. Native share sheet first, then a
 * plain URL copy with a short toast. Circular, icon only.
 */
export function HeaderShareButton({ label, copied, failed, title, text }: HeaderShareProps) {
  const [toast, setToast] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (message: string) => {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 2400);
  };

  const share = async () => {
    // 하위 페이지가 아니라 사이트 메인 주소로 공유한다(2026-12-10 대표님 지시).
    const url = `${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;
    const body = text ? `${text}\n${url}` : url;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(text ? { title: document.title || title, text, url } : { title: document.title || title, url });
        return;
      } catch (error) {
        if ((error as DOMException)?.name === "AbortError") return;
      }
    }
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(body);
      else if (!legacyCopy(body)) throw new Error("clipboard unavailable");
      flash(copied);
    } catch {
      if (legacyCopy(body)) flash(copied);
      else flash(failed);
    }
  };

  return (
    <>
      <button type="button" className="header-share-button" onClick={share} aria-label={label} title={label}>
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 10.5 15.4 6.5M8.6 13.5 15.4 17.5" />
        </svg>
      </button>
      <span className={toast ? "header-share-toast is-visible" : "header-share-toast"} role="status" aria-live="polite">
        {toast}
      </span>
    </>
  );
}
