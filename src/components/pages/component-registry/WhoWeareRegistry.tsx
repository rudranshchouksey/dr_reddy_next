import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import Banner, { BannerProps } from "../how-we-work/who-we-are/banner";
import Capabilities, { CapabilitiesProps } from "../how-we-work/who-we-are/capabilities";
import KeyPillars, { KeyPillarsProps } from "../how-we-work/who-we-are/key-pillars";
import Quality, { QualityProps } from "../how-we-work/who-we-are/quality";
import PatientNeeds, { PatientNeedsProps } from '../how-we-work/who-we-are/patient-needs';
// import LatestNews, { LatestNewsProps } from "../how-we-work/who-we-are/latest-news"
import { AboutIntroSection, AboutIntroSectionProps, CompanyValuesSection, CompanyValuesSectionProps, CoreValuesSection, CoreValuesSectionProps, LatestNewsSection, LatestNewsSectionProps, LeadershipInsightSection, LeadershipInsightSectionProps, LeadersInspirationSection, OurBusinessesSection, OurBusinessesSectionProps, PromisesSection, PromisesSectionProps } from "../who-we-are/about-us/page-wrapper";
import OurJourneyHeroSection, { OurJourneyHeroSectionProps } from "../who-we-are/OurJourneyHeroSection";
import FutureOfMedicineSection, { FutureOfMedicineSectionProps } from "../who-we-are/FutureOfMedicineSection";
import JourneyTimelineSection, { JourneyTimelineSectionProps } from "../who-we-are/JourneyTimelineSection";
import { LeadershipCalloutSection, LeadershipCalloutSectionProps, LeadershipHeroSection, LeadershipHeroSectionProps, LeadershipTabsSection, LeadershipTabsSectionProps } from "../who-we-are/our-leaders/page-wrapper";
import { FoundersTabsSection, FoundersTabsSectionProps, MemorialFormProps, MemorialFormSection } from "../who-we-are/our-founder/page-wrapper";

export type THowWeWorkSection =
    | { fields: BannerProps & { identifier: "hero_banner_who_we_are" } }
    | { fields: CapabilitiesProps & { identifier: "capabilities_who_we_are" } }
    | { fields: KeyPillarsProps & { identifier: "key_pillars_who_we_are" } }
    | { fields: QualityProps & { identifier: "quality_who_we_are" } }
    | { fields: PatientNeedsProps & { identifier: "icon_info_section_who_we_are" } }
    | { fields: LatestNewsSectionProps & { identifier: "content_hub_cards_who_we_are" } }
    | { fields: FooterCardProps & { identifier: "footer_card_who_we_are" } }
    | { fields: AboutIntroSectionProps & { identifier: "hero_banner_who_we_are_about_us" } }
    | { fields: CompanyValuesSectionProps & { identifier: "european_representatives_cards_who_we_are_about_us" } }
    | { fields: CoreValuesSectionProps & { identifier: "european_representatives_who_we_are_about_us" } }
    | { fields: PromisesSectionProps & { identifier: "featured_cards_who_we_are_about_us" } }
    | { fields: LeadershipInsightSectionProps & { identifier: "media_overlay_card_who_we_are_about_us" } }
    | { fields: OurBusinessesSectionProps & { identifier: "miscellaneous_who_we_are_about_us" } }
    //| { fields: LeadersInspirationSectionProps & { identifier: "efforts_sections_who_we_are_about_us" } }
    | { fields: BannerProps & { identifier: "hero_banner_work_with_us" } }
    | { fields: LatestNewsSectionProps & { identifier: "insight_slider_who_we_are_about_us" } }
    | { fields: LeadershipCalloutSectionProps & { identifier: "miscellaneous_2_who_we_are_about_us" } }
    | { fields: OurJourneyHeroSectionProps & { identifier: "hero_banner_who_we_are_our_journey" } }
    | { fields: JourneyTimelineSectionProps & { identifier: "year_timeline_who_we_are_our_journey" } }
    | { fields: FutureOfMedicineSectionProps & { identifier: "miscellaneous_who_we_are_our_journey" } }
    | { fields: LeadershipHeroSectionProps & { identifier: "hero_banner_who_we_are_our_leader" } }
    | { fields: LeadershipCalloutSectionProps & { identifier: "miscellaneous_2_who_we_are_our_leader" } }
    | { fields: LeadershipTabsSectionProps & { identifier: "newsroom_tabs_who_we_are_our_leader" } }
    | { fields: FutureOfMedicineSectionProps & { identifier: "miscellaneous_who_we_are_our_leader" } }
    | { fields: LeadershipHeroSectionProps & { identifier: "hero_banner_who_we_are_our_founder" } }
    | { fields: FoundersTabsSectionProps & { identifier: "our_founders_tab_data_who_we_are_our_founder" } }
    | { fields: MemorialFormProps & { identifier: "miscellaneous_who_we_are_our_founder" } }
    | { fields: FooterCardProps & { identifier: "footer_card_who_we_are_about_us" } }
    ;

const componentsMap = {
    hero_banner_who_we_are: Banner,
    capabilities_who_we_are: Capabilities,
    key_pillars_who_we_are: KeyPillars,
    quality_who_we_are: Quality,
    icon_info_section_who_we_are: PatientNeeds,
    content_hub_cards_who_we_are: LatestNewsSection,
    footer_card_who_we_are: FooterCard,
    hero_banner_who_we_are_about_us: AboutIntroSection,
    european_representatives_cards_who_we_are_about_us: CompanyValuesSection,
    european_representatives_who_we_are_about_us: CoreValuesSection,
    featured_cards_who_we_are_about_us: PromisesSection,
    media_overlay_card_who_we_are_about_us: LeadershipInsightSection,
    miscellaneous_who_we_are_about_us: OurBusinessesSection,
    efforts_sections_who_we_are_about_us: LeadersInspirationSection,
    // efforts_sections_who_we_are_about_us: Banner,
    insight_slider_who_we_are_about_us: LatestNewsSection,
    miscellaneous_2_who_we_are_about_us: (props: LeadershipCalloutSectionProps) => <LeadershipCalloutSection {...props} applyTopSpacing={true} hasBottomSpacing={false} />,
    hero_banner_who_we_are_our_journey: OurJourneyHeroSection,
    year_timeline_who_we_are_our_journey: JourneyTimelineSection,
    miscellaneous_who_we_are_our_journey: FutureOfMedicineSection,
    hero_banner_who_we_are_our_leader: LeadershipHeroSection,
    miscellaneous_2_who_we_are_our_leader: LeadershipCalloutSection,
    newsroom_tabs_who_we_are_our_leader: LeadershipTabsSection,
    miscellaneous_who_we_are_our_leader: FutureOfMedicineSection,
    hero_banner_who_we_are_our_founder: LeadershipHeroSection,
    our_founders_tab_data_who_we_are_our_founder: FoundersTabsSection,
    miscellaneous_who_we_are_our_founder: MemorialFormSection,
    footer_card_who_we_are_about_us: FooterCard,
} as const;

export default componentsMap;
