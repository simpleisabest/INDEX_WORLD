// Second editorial batch for /blog. Each guide lives in its own file so a review
// can read one piece without the whole array, and the index keeps the order.

import type { BlogPost } from "./blog.ts";
import { baseVsMarketRate } from "./guides/base-vs-market-rate.ts";
import { bondPriceYieldInverse } from "./guides/bond-price-yield-inverse.ts";
import { cpiBasketWeights } from "./guides/cpi-basket-weights.ts";
import { currentAccountBasics } from "./guides/current-account-basics.ts";
import { debtToGdpMeaning } from "./guides/debt-to-gdp-meaning.ts";
import { gdpVsGni } from "./guides/gdp-vs-gni.ts";
import { leadingCoincidentLagging } from "./guides/leading-coincident-lagging.ts";
import { purchasingPowerParity } from "./guides/purchasing-power-parity.ts";
import { unemploymentThreeRates } from "./guides/unemployment-three-rates.ts";
import { worldBankDataLatestYear } from "./guides/world-bank-data-latest-year.ts";
import { dependencyRatioWorkingAge } from "./guides/dependency-ratio-working-age.ts";
import { nominalVsPppGdpGuide } from "./guides/nominal-vs-ppp-gdp-guide.ts";

export const batch2Posts: BlogPost[] = [
  gdpVsGni,
  cpiBasketWeights,
  bondPriceYieldInverse,
  purchasingPowerParity,
  currentAccountBasics,
  unemploymentThreeRates,
  baseVsMarketRate,
  leadingCoincidentLagging,
  debtToGdpMeaning,
  worldBankDataLatestYear,
  dependencyRatioWorkingAge,
  nominalVsPppGdpGuide
];
