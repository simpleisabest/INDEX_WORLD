"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type HeaderShareProps = {
  label: string;
  copied: string;
  failed: string;
  title: string;
  /** 추천 문구. 넘기면 제목·주소와 함께 보내고, 복사도 문구와 주소를 함께 넣는다. */
  text?: string;
  /** QR 패널을 쓸지. 임베드 위젯처럼 좁은 틀에서는 끈다. */
  qr?: boolean;
  copyLabel?: string;
  scanHint?: string;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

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
 * this is how the page reaches someone else. Native share sheet first; on a
 * desktop, where there is no share sheet, it opens a small panel with the site
 * QR so a phone can scan the address (2026-12-12 대표님 UX 표준 ⑭).
 * Every share goes to the site root, never to the current sub page.
 */
export function HeaderShareButton({
  label,
  copied,
  failed,
  title,
  text,
  qr = true,
  copyLabel = "링크 복사",
  scanHint = "휴대폰 카메라로 스캔하면 바로 열립니다",
}: HeaderShareProps) {
  const [toast, setToast] = useState("");
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const wrap = useRef<HTMLSpanElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (message: string) => {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 2400);
  };

  const rootUrl = () => `${window.location.origin}${basePath}/`;

  const copyLink = useCallback(async () => {
    const url = rootUrl();
    const body = text ? `${text}\n${url}` : url;
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(body);
      else if (!legacyCopy(body)) throw new Error("clipboard unavailable");
      flash(copied);
      return true;
    } catch {
      if (legacyCopy(body)) {
        flash(copied);
        return true;
      }
      flash(failed);
      return false;
    }
  }, [copied, failed, text]);

  const share = async () => {
    const url = rootUrl();
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(text ? { title: document.title || title, text, url } : { title: document.title || title, url });
        return;
      } catch (error) {
        if ((error as DOMException)?.name === "AbortError") return;
      }
    }
    await copyLink();
  };

  const onClick = () => {
    // 휴대폰은 공유 시트가 한 번에 뜨고, 데스크톱은 QR 패널을 연다.
    if (qr && typeof navigator.share !== "function") {
      setOpen((value) => !value);
      return;
    }
    void share();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <span className="header-share" ref={wrap}>
      <button
        type="button"
        className="header-share-button"
        onClick={onClick}
        aria-label={label}
        title={label}
        aria-expanded={qr ? open : undefined}
        aria-controls={qr && open ? "header-share-panel" : undefined}
      >
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 10.5 15.4 6.5M8.6 13.5 15.4 17.5" />
        </svg>
      </button>
      {open && qr ? (
        <div className="header-share-panel" id="header-share-panel" role="dialog" aria-label={label}>
          <Image src={`${basePath}/brand/indexworld-qr.svg`} alt="INDEX WORLD QR" width={150} height={150} unoptimized />
          <p>{scanHint}</p>
          <button
            type="button"
            className="header-share-copy"
            onClick={() => {
              void copyLink();
            }}
          >
            {copyLabel}
          </button>
        </div>
      ) : null}
      <span className={toast ? "header-share-toast is-visible" : "header-share-toast"} role="status" aria-live="polite">
        {toast}
      </span>
    </span>
  );
}
