import PatientBanner, {BannerProps} from "../for-patients/banner";
import PatientPrograms, { PatientProgramsProps } from '../for-patients/PatientPrograms';
import OfferRange, { OfferRangeProps } from '../for-patients/OfferRange';
import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import LearnMore, {LearnMoreProps} from "../what-we-do/our-buisnesses/LearnMore";

export type ForPatientRegistry =
{ fields: BannerProps & { identifier: "hero_banner_for_patients" } }
| { fields: PatientProgramsProps & { identifier: 'empowering_patients_for_patients' } }
| { fields: OfferRangeProps & { identifier: 'offer_range_for_patients' } }
| { fields: FooterCardProps & { identifier: 'footer_card_for_patients' } }
| { fields: LearnMoreProps & { identifier: "learn_more_for_patients" } };

export const ForPatientComponentMap = {
  hero_banner_for_patients: PatientBanner,
  empowering_patients_for_patients: PatientPrograms,
  offer_range_for_patients: OfferRange,
  footer_card_for_patients: FooterCard,
  learn_more_for_patients: LearnMore
} as const;
