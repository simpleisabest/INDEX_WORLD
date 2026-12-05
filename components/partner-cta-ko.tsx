import en from "@/lib/i18n/dictionaries/en";
import ko from "@/lib/i18n/dictionaries/ko";
import { PartnerCtaView } from "@/components/partner-cta-view";

/**
 * /blog is Korean-only editorial content rendered outside the locale provider,
 * so it shows the Korean copy directly instead of depending on client state.
 */
export function PartnerCtaKo({ id = "paid-services-blog" }: { id?: string }) {
  return <PartnerCtaView tr={(key) => ko[key] ?? en[key]} id={id} />;
}
