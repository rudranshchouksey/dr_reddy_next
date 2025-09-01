import Banner, { BannerProps } from "../sustainablity/Banner";
import ApprochSection, { ApprochProps } from "../sustainablity/Approch";
import SustainableFutureSection, { SustainableFutureProps } from "../sustainablity/SustainableFuture";
import ImpactEnvSection, { ImpactEnvProps } from '../sustainablity/ImpactEnv'
import QuickAccessSection, { QuickAccessProps } from '../sustainablity/QuickAcces'
import StoriesSection, { StoriesProps } from '../sustainablity/Stories'
// import CredSection, {CredProps} from '../sustainablity/Credentials'
import SustainabilityTimeline, { LeadingIndustryProps } from '../sustainablity/LeadingIndustry'
import Spirit, { SpiritProps } from '../sustainablity/Spirit'
import FooterCard, { FooterCardProps } from '@/components/common/cards/FooterCard'
import AccreditationsCredSection, { AccreditationsCredCredProps } from "../work-with-us/Accreditations";

export type SustainablityRegistry =
  { fields: BannerProps & { identifier: "hero_banner_sustainablity" } }
  | { fields: ApprochProps & { identifier: "approach_sustainablity" } }
  | { fields: SustainableFutureProps & { identifier: "sustainable_future_sustainablity" } }
  | { fields: ImpactEnvProps & { identifier: "impact_env_sustainablity" } }
  | { fields: QuickAccessProps & { identifier: "quick_access_sustainablity" } }
  | { fields: StoriesProps & { identifier: "stories_sustainablity" } }
  | { fields: AccreditationsCredCredProps & { identifier: "our_creds_sustainablity" } }
  | { fields: LeadingIndustryProps & { identifier: "leading_industry_sustainablity" } }
  | { fields: SpiritProps & { identifier: "spirit_sustainablity" } }
  | { fields: FooterCardProps & { identifier: "footer_card_sustainablity" } }
export const SustainablityComponentMap = {
  hero_banner_sustainablity: Banner,
  approach_sustainablity: ApprochSection,
  sustainable_future_sustainablity: SustainableFutureSection,
  impact_env_sustainablity: ImpactEnvSection,
  quick_access_sustainablity: QuickAccessSection,
  stories_sustainablity: StoriesSection,
  our_creds_sustainablity: AccreditationsCredSection,
  leading_industry_sustainablity: SustainabilityTimeline,
  spirit_sustainablity: Spirit,
  footer_card_sustainablity: FooterCard
} as const;
