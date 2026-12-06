import type { Translate } from "@/components/partner-cta-view";

/**
 * First-paid-use reward notice.
 *
 * Policy (fixed by the representative, 2026-12-06): free platform points equal
 * to 100% of the amount paid on the first paid use, plus 300,000 bonus points
 * from ₩100,000 ($70) up. Points are free credit — no cash refund, platform use
 * only, once per business, valid 90 days. The copy lives in the dictionaries so
 * every locale renders natively.
 */
export function RewardBannerView({ tr, id = "first-use-reward" }: { tr: Translate; id?: string }) {
  return (
    <aside className="reward-banner" aria-labelledby={`${id}-title`} data-reward="first-use">
      <p className="reward-banner__eyebrow">{tr("reward.eyebrow")}</p>
      <h3 className="reward-banner__title" id={`${id}-title`}>{tr("reward.title")}</h3>
      <p className="reward-banner__body">{tr("reward.body")}</p>
      <ul className="reward-banner__cases">
        <li>{tr("reward.case1")}</li>
        <li>{tr("reward.case2")}</li>
      </ul>
      <p className="reward-banner__terms">{tr("reward.terms")}</p>
    </aside>
  );
}
