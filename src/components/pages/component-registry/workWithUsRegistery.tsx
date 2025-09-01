import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import InnvationSection, { InnovationProps } from '@/components/pages/work-with-us/Innovation'
import HumansSection, { HumanProps } from '../work-with-us/Humans'
import AspireSection, { AspireSectionProps } from '../work-with-us/AspireSection';
import LevelUpSection, { levelUpProps } from '../work-with-us/LevelUpSection'
import AccreditationsCredSection, { AccreditationsCredCredProps } from "../work-with-us/Accreditations";
import Banner, { BannerProps } from "../how-we-work/who-we-are/banner";

export type WorkWithUsRegistry =
  | { fields: BannerProps & { identifier: "hero_banner_work_with_us" } }
  | { fields: InnovationProps & { identifier: "innovations_work_with_us" } }
  | { fields: HumanProps & { identifier: "work_with_us_tabs_work_with_us" } }
  | { fields: AspireSectionProps & { identifier: "aspire_work_with_us" } }
  | { fields: levelUpProps & { identifier: "level_up_work_with_us" } }
  | { fields: AccreditationsCredCredProps & { identifier: "our_creds_work_with_us" } }
  | { fields: FooterCardProps & { identifier: "footer_card_work_with_us" } };

export const WorkWithUsComponentMap = {
  hero_banner_work_with_us: Banner,
  // hero_banner_work_with_us: OurBuisnessBanner,
  innovations_work_with_us: InnvationSection,
  work_with_us_tabs_work_with_us: HumansSection,
  aspire_work_with_us: AspireSection,
  level_up_work_with_us: LevelUpSection,
  our_creds_work_with_us: AccreditationsCredSection,
  footer_card_work_with_us: FooterCard,
} as const;
