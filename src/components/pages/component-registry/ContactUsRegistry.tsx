import { ContactUsApiProvider } from "@/context/ContactUsApiContext";
import ContactUsHeroSection, { ContactUsHeroSectionProps } from "../contact-us/HeroSection";
import ContactUsTabSection, { ContactTabsProps } from "../contact-us/tabs";

export type ContactUsComponentConfig =
    | { fields: ContactUsHeroSectionProps & { identifier: "hero_banner_contact_us" } }
    | { fields: ContactTabsProps & { identifier: "tab_section_contact_us" } };

const contactUsComponentsMap = {
    hero_banner_contact_us: ContactUsHeroSection,
    tab_section_contact_us: (props: ContactTabsProps) => (
        <ContactUsApiProvider>
            <ContactUsTabSection {...props} />
        </ContactUsApiProvider>
    ),
} as const;

export default contactUsComponentsMap;
