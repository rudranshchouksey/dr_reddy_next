import ShareholderTabs, {TabsData} from '../investor/shareholder-services/Tabs'
import InvestorsHeroSection, { InvestorsHeroSectionProps } from '../investor/TabPageBanner';

export type ShareHolderRegistry =
| { fields: InvestorsHeroSectionProps & { identifier: "hero_banner_shareholder_services" } }
| { fields: TabsData & { identifier: 'investor_tab_section_shareholder_services' } }

export const ShareHolderComponentMap = {
  hero_banner_shareholder_services: InvestorsHeroSection,
  investor_tab_section_shareholder_services: ShareholderTabs,
} as const;
