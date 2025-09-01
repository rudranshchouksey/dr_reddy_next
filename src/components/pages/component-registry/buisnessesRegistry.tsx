import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import OurBuisnessBanner, { OurBuisnessBannerProps } from "../what-we-do/our-buisnesses/OurBuisnessBanner";
import Strategy, { StrategyProps } from "../what-we-do/our-buisnesses/Strategy";
import Foundation, { FoundationProps } from "../what-we-do/our-buisnesses/Foundation";
import EmpoweringPatients, { EmpoweringPatientsProps } from "../what-we-do/our-buisnesses/EmpoweringPatients";
import ProfessionalPrograms, { ProfessionalProgramsProps } from "../what-we-do/our-buisnesses/ProfessionalPrograms";
import Sustainability, { SustainabilityProps } from "../what-we-do/our-buisnesses/Sustainablity";
import LearnMore, { LearnMoreProps } from "../what-we-do/our-buisnesses/LearnMore";

export type BuisnessesRegistry =
  | { fields: OurBuisnessBannerProps & { identifier: "hero_banner_our_buisnesses" } }
  | { fields: StrategyProps & { identifier: "strategy_our_buisnesses" } }
  | { fields: FoundationProps & { identifier: "foundation_our_buisnesses" } }
  | { fields: EmpoweringPatientsProps & { identifier: "empowering_patients_our_buisnesses" } }
  | { fields: ProfessionalProgramsProps & { identifier: "professional_program_our_buisnesses" } }
  | { fields: SustainabilityProps & { identifier: "sustainablity_our_buisnesses" } }
  | { fields: FooterCardProps & { identifier: "footer_card_our_buisnesses" } }
  | { fields: LearnMoreProps & { identifier: "learn_more_our_buisnesses" } };

export const BuisnessesComponentMap = {
  hero_banner_our_buisnesses: OurBuisnessBanner,
  strategy_our_buisnesses: Strategy,
  foundation_our_buisnesses: Foundation,
  empowering_patients_our_buisnesses: EmpoweringPatients,
  professional_program_our_buisnesses: ProfessionalPrograms,
  sustainablity_our_buisnesses: Sustainability,
  footer_card_our_buisnesses: FooterCard,
  learn_more_our_buisnesses: LearnMore
} as const;
