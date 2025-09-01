import Investorbanner, {InvestorBannerProps} from '../investor/banner';
import InvestorTabs, {TabsData} from '../investor/financial/Tabs'
import AnnualReportsTabsList from '../investor/financial/AnnualReportsTab';
import InvestorsHeroSection, { InvestorsHeroSectionProps } from '../investor/TabPageBanner';
import EmailAlertBannerSignupForm from '../investor/shareholder-services/EmailAlertBannerSignupForm';

export type FinanciesRegistry =
| { fields: InvestorsHeroSectionProps & { identifier: "banner_finances" } }
| { fields: InvestorBannerProps & { identifier: "banner_annual_report" } }
| { fields: TabsData & { identifier: 'tabs_financies' } }

export const FinanciesComponentMap = {
  banner_finances: InvestorsHeroSection,
  banner_annual_report: Investorbanner,
  tab_content_annual_reports: AnnualReportsTabsList,
  tabs_financies: InvestorTabs,
  investors_footer_form: EmailAlertBannerSignupForm
} as const;
