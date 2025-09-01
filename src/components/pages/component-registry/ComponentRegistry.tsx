"use client";

import React from "react";
import VideoBanner, { VideoBannerProps } from "@/components/pages/home-page/VideoBanner";
import AboutUs, { AboutUsProps } from "@/components/pages/home-page/AboutUs";
import CoreBussiness, { CoreBusinessSection } from "@/components/pages/home-page/CoreBussiness";
import HelpingPatients, { PatientSupportSection } from "@/components/pages/home-page/HelpingPatients";
import OurEfforts, { CancerEffortsSection } from "@/components/pages/home-page/OurEfforts";
import EarthSection, { SectionData } from "@/components/pages/home-page/EarthSection";
import ProductSection, { CardBlock } from "@/components/pages/home-page/ProductSection";
import PartnerSection, { PartnersData } from "@/components/pages/home-page/PartnerSection";
import Therapy, { EffortCardList } from "@/components/pages/home-page/Therapy";
import LeadersBanner, { ContentBlock } from "@/components/pages/home-page/LeadersBanner";
import SliderSection, { SliderSectionProps } from "@/components/pages/home-page/SliderSection";
import CommitmentSection, { LeaderPOVContent } from "@/components/pages/home-page/CommitmentSection";
import SocialImpact, { SustainabilitySection } from "@/components/pages/home-page/SocialImpact";
import ContentHub, { ContentHubTypes } from "@/components/pages/home-page/ContentHub";
import PrivacyPolicyPageWrapper, { ContentSections } from "@/components/pages/privacy-policy/page-wrapper";
import TermsOfUsePageWrapper, { ContentWrapper } from "@/components/pages/terms-of-use/page-wrapper";
import AccessibilityPageWrapper, { AccessibilityPageProps } from "@/components/pages/accessibility/page-wrapper";
import GlobalCookiePolicyPageWrapper, { GlobalCookiePolicyPageProps } from "@/components/pages/global-cookie-policy/page-wrapper";
import CautionNoticeRecruitmentFraudPageWrapper, { CautionNoticeRecruitmentFraudPageProps } from "@/components/pages/caution-notice-recruitment-fraud/page-wrapper";
import WhoWeareRegistry from "./WhoWeareRegistry";
import { THowWeWorkSection } from "./WhoWeareRegistry";
import { researchComponentMap, TResearchSection } from "./ResearchRegistry";
import { ManufacturingComponentMap, ManufacturingRegistry } from "./ManufacturingRegistry";
import { DigitalisationComponentMap, DigitalisationRegistry } from "./digitalisationRegistry";
import contactUsComponentsMap, { ContactUsComponentConfig } from "./ContactUsRegistry";
import { BuisnessesComponentMap, BuisnessesRegistry } from "./buisnessesRegistry";
import { GenericsRegistryComponentMap, GenericsRegistry } from "./genericsRegestry";
import { BrandedGenericsRegistryComponentMap, BrandedGenericsRegistry } from "./brandedGenericRegistry";
import { PharmaRegistryComponentMap, PharmaRegistry } from "./pharmaRegistry";
import { BiosimilarsRegistryComponentMap, BiosimilarsRegistry } from "./biosimilars";
import { ConsumerHealthRegistryComponentMap, ConsumerHealthRegistry } from "./consumerHealth";
import { NovelMoleculeRegistry, NovelMoleculeComponentMap } from "./novelMolecules";
import { TestSectionRegistryComponentMap, TestSectionRegistry } from "./testSection";
import { SustainablityRegistry, SustainablityComponentMap } from "./sustainablityRegistry";
import { StoriesRegistryComponentMap, StoriesSectionRegistry } from "./EmployeesProgram";
import { WorkWithUsRegistry, WorkWithUsComponentMap } from "./workWithUsRegistery";
import { NewsRoomComponentMap, NewsRoomRegistry } from "./newsroomRegistry";
import partnershipComponentsMap, { PartnershipComponentConfig } from "./partnershipRegistry";
import { ContentHubComponentMap, ContentHubRegistry } from './contentHubRegistry';
import { PatientProgramsComponentMap, PatientProgramsRegistry } from './PatientProgramsRegistry';
import { VideoPodcastComponentMap, VideoPodcastRegistry } from './VideoPodcastRegistry';
import { ForPatientComponentMap, ForPatientRegistry } from './ForPatients';
import { InvestorsComponentMap, InvestorsRegistry } from './InvestorsRegistry';
import { HCPRegistry, HCPComponentMap } from './HcpRegistery';
import { DoctorsProgramsRegistry, DoctorsProgramsComponentMap } from './DoctorsProgramRegistry';
import { FinanciesComponentMap, FinanciesRegistry } from './financesRegistry';
import { GovernanceRegistry, GovernanceComponentMap } from './GovernanceRegistry';
import { ShareHolderComponentMap, ShareHolderRegistry } from './ShareholderRegistry';
import { LatestNewsComponentMap, LatestNewsRegistry } from "./latestNewsRegistry";
import { NewInvestorsComponentMap, NewInvestorsRegistry } from './investorsNew';
import OmbudspersonPolicyPage, { OmbudspersonPolicyProps } from "../privacy-policy/ombudsperson-policy-registry";

export type Section =
    | { fields: VideoBannerProps & { identifier: "hero_banner_homepage" } }
    | { fields: AboutUsProps & { identifier: "innovations_homepage" } }
    | { fields: CoreBusinessSection & { identifier: "hero_section_homepage" } }
    | { fields: PatientSupportSection & { identifier: "icon_info_section_homepage" } }
    | { fields: CancerEffortsSection & { identifier: "efforts_sections_homepage" } }
    | { fields: EffortCardList & { identifier: "effort_section_with_cards_homepage" } }
    | { fields: SectionData & { identifier: "stats_sections_homepage" } }
    | { fields: CardBlock & { identifier: "grid_card_section_homepage" } }
    | { fields: PartnersData & { identifier: "partnership_sections_homepage" } }
    | { fields: ContentBlock & { identifier: "video_feature_homepage" } }
    | { fields: SliderSectionProps & { identifier: "insight_slider_homepage" } }
    | { fields: LeaderPOVContent & { identifier: "media_overlay_card_homepage" } }
    | { fields: SustainabilitySection & { identifier: "featured_story_with_cards_homepage" } }
    | { fields: ContentHubTypes & { identifier: "content_hub_cards_homepage" } }
    | { fields: ContentSections & { identifier: "content_wrapper_data_privacy" } }
    | { fields: OmbudspersonPolicyProps & { identifier: "content_wrapper_ombudsperson_policy" } }
    | { fields: ContentWrapper & { identifier: "content_wrapper_terms_of_use" } }
    | { fields: AccessibilityPageProps & { identifier: "content_wrapper_accessibility" } }
    | { fields: GlobalCookiePolicyPageProps & { identifier: "content_wrapper_global_cookie_policy" } }
    | { fields: CautionNoticeRecruitmentFraudPageProps & { identifier: "content_wrapper_caution_notice_recruitment_fraud" } }
    | THowWeWorkSection | TResearchSection | ManufacturingRegistry | DigitalisationRegistry | BuisnessesRegistry | ContactUsComponentConfig | GenericsRegistry | BrandedGenericsRegistry | PharmaRegistry | BiosimilarsRegistry | ConsumerHealthRegistry | NovelMoleculeRegistry | TestSectionRegistry | SustainablityRegistry | StoriesSectionRegistry | WorkWithUsRegistry | NewsRoomRegistry | PartnershipComponentConfig | ContentHubRegistry
    | PatientProgramsRegistry | VideoPodcastRegistry | ForPatientRegistry | HCPRegistry | DoctorsProgramsRegistry | InvestorsRegistry | FinanciesRegistry | ShareHolderRegistry | GovernanceRegistry | LatestNewsRegistry | NewInvestorsRegistry;

const componentsMap = {
    hero_banner_homepage: VideoBanner,
    innovations_homepage: AboutUs,
    hero_section_homepage: CoreBussiness,
    icon_info_section_homepage: HelpingPatients,
    efforts_sections_homepage: OurEfforts,
    effort_section_with_cards_homepage: Therapy,
    stats_sections_homepage: EarthSection,
    grid_card_section_homepage: ProductSection,
    partnership_sections_homepage: PartnerSection,
    video_feature_homepage: LeadersBanner,
    insight_slider_homepage: SliderSection,
    media_overlay_card_homepage: CommitmentSection,
    featured_story_with_cards_homepage: SocialImpact,
    content_hub_cards_homepage: ContentHub,
    content_wrapper_data_privacy: PrivacyPolicyPageWrapper,
    content_wrapper_ombudsperson_policy: OmbudspersonPolicyPage,
    content_wrapper_terms_of_use: TermsOfUsePageWrapper,
    content_wrapper_accessibility: AccessibilityPageWrapper,
    content_wrapper_global_cookie_policy: GlobalCookiePolicyPageWrapper,
    content_wrapper_caution_notice_recruitment_fraud: CautionNoticeRecruitmentFraudPageWrapper,
    ...WhoWeareRegistry,
    ...researchComponentMap,
    ...ManufacturingComponentMap,
    ...DigitalisationComponentMap,
    ...contactUsComponentsMap,
    ...BuisnessesComponentMap,
    ...GenericsRegistryComponentMap,
    ...BrandedGenericsRegistryComponentMap,
    ...PharmaRegistryComponentMap,
    ...BiosimilarsRegistryComponentMap,
    ...ConsumerHealthRegistryComponentMap,
    ...NovelMoleculeComponentMap,
    ...TestSectionRegistryComponentMap,
    ...SustainablityComponentMap,
    ...StoriesRegistryComponentMap,
    ...WorkWithUsComponentMap,
    ...NewsRoomComponentMap,
    ...partnershipComponentsMap,
    ...ContentHubComponentMap,
    ...PatientProgramsComponentMap,
    ...VideoPodcastComponentMap,
    ...ForPatientComponentMap,
    ...InvestorsComponentMap,
    ...HCPComponentMap,
    ...DoctorsProgramsComponentMap,
    ...FinanciesComponentMap,
    ...ShareHolderComponentMap,
    ...GovernanceComponentMap,
    ...NewInvestorsComponentMap,
    ...LatestNewsComponentMap,
} as const;

type Identify = keyof typeof componentsMap;

type SectionPropsMap = {
    [K in Section as K["fields"] extends { identifier: infer I }
    ? I extends Identify
    ? I
    : never
    : never]: K["fields"];
};

export default function RenderSections({ sections }: { sections: Section[] }) {
    return (
        <>
            {sections.map((section, index) => {
                const identifier = section.fields.identifier;

                // Runtime + TypeScript-safe check
                if (!(identifier in componentsMap)) return null;

                const Component = componentsMap[identifier as keyof typeof componentsMap] as React.ComponentType<
                    SectionPropsMap[keyof SectionPropsMap]
                >;

                return Component ? (
                    <main key={index}>
                        <Component {...section.fields} />
                    </main>
                ) : null;
            })}
        </>
    );
}
