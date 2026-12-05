"use client";

import { useLocale } from "@/components/locale-provider";
import { PartnerCtaView } from "@/components/partner-cta-view";

/** Homepage (locale-switching shell): copy follows the selected locale. */
export function PartnerCta() {
  const { t } = useLocale();
  return <PartnerCtaView tr={t} />;
}
