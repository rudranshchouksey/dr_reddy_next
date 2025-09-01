import PatientBanner, {bannerProps} from '../patient-programs/PatientBanner';
import PatientPrograms from '../patient-programs/PatientPrograms';
import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";


export type PatientProgramsRegistry =
{ fields: bannerProps & { identifier: "hero_banner_patient_programs" } }
| { fields: FooterCardProps & { identifier: "footer_card_patient_programs" } }

export const PatientProgramsComponentMap = {
  hero_banner_patient_programs: PatientBanner,
  tabs_patient_programs: PatientPrograms,
  footer_card_patient_programs: FooterCard
} as const;
