import InvestorsHeroSection, { InvestorsHeroSectionProps } from '../investor/TabPageBanner';
import InvestorTabs from '../investor-new/tabs';

export type NewInvestorsRegistry =
| { fields: InvestorsHeroSectionProps & { identifier: "hero_banner_shareholder_services" } }

export const NewInvestorsComponentMap = {
  hero_banner_shareholder_services: InvestorsHeroSection,
  tabs_investors: InvestorTabs
} as const;
