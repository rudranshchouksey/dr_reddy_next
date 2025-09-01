import PatientBanner, { BannerProps } from "../for-patients/banner";
import PatientPrograms, { PatientProgramsProps } from '../for-patients/PatientPrograms';
import SliderSection, { SliderSectionProps } from "@/components/pages/home-page/SliderSection";
// import LatestNews, { LatestNewsProps } from "../how-we-work/who-we-are/latest-news"
import { LatestNewsSection, LatestNewsSectionProps } from "../who-we-are/about-us/page-wrapper";

export type HCPRegistry =
  { fields: BannerProps & { identifier: "hero_banner_for_health_care_professionals_hcps" } }
  | { fields: PatientProgramsProps & { identifier: 'empowering_patients_for_health_care_professionals_hcps' } }
  | { fields: SliderSectionProps & { identifier: "insight_slider_for_health_care_professionals_hcps" } }
  | { fields: LatestNewsSectionProps & { identifier: "content_hub_cards_for_health_care_professionals_hcps" } }

export const HCPComponentMap = {
  hero_banner_for_health_care_professionals_hcps: PatientBanner,
  empowering_patients_for_health_care_professionals_hcps: PatientPrograms,
  insight_slider_for_health_care_professionals_hcps: SliderSection,
  content_hub_cards_for_health_care_professionals_hcps: (props: LatestNewsSectionProps) => <LatestNewsSection {...props} space_on_top={true} />
} as const;
