import InvestorTabs, {TabsData} from '../investor/Governance/Tabs'
import InvestorsHeroSection, { InvestorsHeroSectionProps } from '../investor/TabPageBanner';

export type GovernanceRegistry =
| { fields: InvestorsHeroSectionProps & { identifier: "banner_governance" } }
| { fields: TabsData & { identifier: 'tabs_governance' } }

export const GovernanceComponentMap = {
  banner_governance: InvestorsHeroSection,
  tabs_governance: InvestorTabs,
} as const;
