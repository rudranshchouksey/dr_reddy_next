import HeroBanner from "../how-we-work/HeroBanner";
import { HeroBannerProps } from "../how-we-work/HeroBanner";
import LightHouse from "../how-we-work/digitalisation/lighthouse"; 
import {LightHouseProps} from "../how-we-work/digitalisation/lighthouse"
import DigitalisationTabs from "../how-we-work/digitalisation/digitalisationTabs";
import {digitalisationTabsProps} from '../how-we-work/digitalisation/digitalisationTabs'

export type DigitalisationRegistry =
| { fields: HeroBannerProps & { identifier: "hero_banner_research_and_development" } }
| { fields: LightHouseProps & { identifier: "miscellaneous_research_and_development" } }
| { fields: digitalisationTabsProps & { identifier: "tabs_research_and_development" } }

export const DigitalisationComponentMap = {
    hero_banner_research_and_development: HeroBanner,
    miscellaneous_research_and_development: LightHouse,
    tabs_research_and_development: DigitalisationTabs,
} as const;
