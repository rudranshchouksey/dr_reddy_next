import PatientBanner, {bannerProps} from '../patient-programs/PatientBanner';
import DoctorsPrograms from '../doctor-programs/DoctorPrograms';
import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";


export type DoctorsProgramsRegistry =
{ fields: bannerProps & { identifier: "hero_banner_doctors_programs" } }
| { fields: FooterCardProps & { identifier: "footer_card_doctors_programs" } }

export const DoctorsProgramsComponentMap = {
  hero_banner_doctors_programs: PatientBanner,
  tabs_doctors_programs: DoctorsPrograms,
  footer_card_doctors_programs: FooterCard
} as const;
