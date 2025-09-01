import { Box } from '@mui/material';
import StroriesList from '../employees-program/Stories';
import PatientBanner, { bannerProps } from '../patient-programs/PatientBanner';
import FutureOfMedicineSection, { FutureOfMedicineSectionProps } from '../who-we-are/FutureOfMedicineSection';

export type StoriesSectionRegistry =
  { fields: bannerProps & { identifier: "hero_banner_employees_programs" } }
  | { fields: FutureOfMedicineSectionProps & { identifier: "miscellaneous_employees_programs" } }

export const StoriesRegistryComponentMap = {
  hero_banner_employees_programs: PatientBanner,
  tabs_employees_programs: StroriesList,
  miscellaneous_employees_programs: (props: FutureOfMedicineSectionProps) => <Box pb={{ xs: 0, lg: 1 }}><FutureOfMedicineSection {...props} /></Box>
} as const;
