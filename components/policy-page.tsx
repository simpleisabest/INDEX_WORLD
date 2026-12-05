import Image from "next/image";
import type { ReactNode } from "react";
import { operator, operatorSummary } from "@/lib/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function PolicyPage({ eyebrow, title, summary, children, updated = "2026-12-05", updatedLabel = "Last updated" }: { eyebrow: string; title: string; summary: string; children: ReactNode; updated?: string; updatedLabel?: string }) {
  return <main className="policy-page"><header className="policy-header shell"><a href={`${basePath}/`} aria-label="INDEX WORLD Home"><Image src={`${basePath}/brand/index-world-logo.webp`} alt="INDEX WORLD" width={2172} height={724} priority /></a><nav aria-label="Policy navigation"><a href={`${basePath}/about/`}>About</a><a href={`${basePath}/blog/`}>블로그</a><a href={`${basePath}/methodology/`}>Methodology</a><a href={`${basePath}/privacy/`}>Privacy</a><a href={`${basePath}/terms/`}>Terms</a><a href={`${basePath}/contact/`}>Contact</a></nav></header><article className="policy-content shell"><p className="policy-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="policy-summary">{summary}</p>{children}<p className="policy-updated">{updatedLabel} · {updated}</p></article><footer className="policy-footer shell"><div><a href={`${basePath}/`}>← INDEX WORLD</a><p className="policy-operator">{operatorSummary}</p></div><div className="policy-contact-links"><a href={`mailto:${operator.email}`}>{operator.email}</a><a href={`tel:+82${operator.phone.replace(/-/g, "").slice(1)}`}>{operator.phone}</a></div></footer></main>;
}
