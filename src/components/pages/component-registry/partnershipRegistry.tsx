import HeroBanner, { HeroBannerProps } from "@/components/pages/how-we-work/HeroBanner";
import PartnersBanner, { PartnersBannerProps } from "../partnership/partners-banner";
import PartnerWithUsSection, { PartnerWithUsSectionProps } from "../partnership/partner-with-us-section";
import PartnershipImpactSection, { PartnershipImpactSectionProps } from "../partnership/partnership-impact-section";
import PartnerSection, { PartnersData } from "../home-page/PartnerSection";
import LeadersBanner, { ContentBlock } from "../home-page/LeadersBanner";
import PartnerInvitationSection, { PartnerInvitationSectionProps } from "../partnership/partner-invitation-section";
import ProductSection, { CardBlock } from "@/components/pages/home-page/ProductSection";

export interface HeroBannerPartnershipsProps extends HeroBannerProps {
    subtitle?: string;
}

export type PartnershipComponentConfig =
    | { fields: HeroBannerPartnershipsProps & { identifier: "hero_banner_partnerships" } }
    | { fields: PartnersBannerProps & { identifier: "miscellaneous_partnerships" } }
    | { fields: PartnerWithUsSectionProps & { identifier: "partners_partnerships" } }
    | { fields: PartnershipImpactSectionProps & { identifier: "stats_sections_partnerships" } }
    | { fields: CardBlock & { identifier: "grid_card_section_partnerships" } }
    | { fields: PartnersData & { identifier: "partnership_sections_partnerships" } }
    | { fields: ContentBlock & { identifier: "video_feature_partnerships" } }
    | { fields: PartnerInvitationSectionProps & { identifier: "miscellaneous_2_partnerships" } };

const partnershipComponentsMap = {
    hero_banner_partnerships: ({ headline, subtitle, sub_headline, banner_image }: HeroBannerPartnershipsProps) => <HeroBanner headline={headline} sub_title={subtitle} sub_headline={sub_headline} banner_image={banner_image} />,
    miscellaneous_partnerships: PartnersBanner,
    partners_partnerships: PartnerWithUsSection,
    stats_sections_partnerships: PartnershipImpactSection,
    grid_card_section_partnerships: ProductSection,
    partnership_sections_partnerships: PartnerSection,
    video_feature_partnerships: LeadersBanner,
    miscellaneous_2_partnerships: (props: PartnerInvitationSectionProps) => <PartnerInvitationSection {...props} isTopSpace />
} as const;

export default partnershipComponentsMap;