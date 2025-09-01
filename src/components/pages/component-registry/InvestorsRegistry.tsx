import Investorbanner, {InvestorBannerProps} from '../investor/banner';
import GovernaceSection, {GovernaceSectionProps} from '../investor/GovernaceSection';
import LatestNews, { LatestNewsProps } from "../how-we-work/who-we-are/latest-news"
import ContactTeam, {contactTeamProps} from '../investor/ContactTeam';
import TherapySection, {TherapySectionProps} from '../investor/TherapySection';
import ShareholderServicesSection, {ShareholderServicesSectionProps} from '../investor/ShareHolderServicesSection';
import EmailAlertBannerSignupForm from '../investor/shareholder-services/EmailAlertBannerSignupForm';

export type InvestorsRegistry =
{ fields: InvestorBannerProps & { identifier: "banner_investor" } }
| { fields: LatestNewsProps & { identifier: "latest_news_who_we_are" } }
| { fields: TherapySectionProps & { identifier: "financials_investors" } }
| { fields: ShareholderServicesSectionProps & { identifier: "shareholder_services_investors" } }
| { fields: GovernaceSectionProps & { identifier: "governance_investor" } }
| { fields: contactTeamProps & { identifier: "investors_contact_team" } }

export const InvestorsComponentMap = {
  banner_investor: Investorbanner,
  latest_news_who_we_are: LatestNews,
  financials_investors: TherapySection,
  shareholder_services_investors: ShareholderServicesSection,
  governance_investor: GovernaceSection,
  investors_contact_team: ContactTeam,
  investors_footer_form: EmailAlertBannerSignupForm
} as const;
