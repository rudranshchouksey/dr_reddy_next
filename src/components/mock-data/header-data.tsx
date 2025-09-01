import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { StaticImageData } from "next/image";
import australia from "@/assets/images/Flags/australia.png";
import denmark from "@/assets/images/Flags/denmark.png";
import romania from "@/assets/images/Flags/romania.png";
import austria from "@/assets/images/Flags/austria.png";
import finland from "@/assets/images/Flags/finland.png";
import russia from "@/assets/images/Flags/russia.png";
import brazil from "@/assets/images/Flags/brazil.png";
import france from "@/assets/images/Flags/france.png";
import south_africa from "@/assets/images/Flags/south_africa.png";
import canada from "@/assets/images/Flags/canada.png";
import germany from "@/assets/images/Flags/germany.png";
import spain from "@/assets/images/Flags/spain.png";
import chile from "@/assets/images/Flags/chile.png";
import india from "@/assets/images/Flags/india.png";
import slovakia from "@/assets/images/Flags/slovakia.png";
import china from "@/assets/images/Flags/china.png";
import netherlands from "@/assets/images/Flags/netherlands.png";
import sweden from "@/assets/images/Flags/sweden.png";
import colombia from "@/assets/images/Flags/colombia.png";
import new_zealand from "@/assets/images/Flags/new_zealand.png";
import ukraine from "@/assets/images/Flags/ukraine.png";
import czech_republic from "@/assets/images/Flags/czech_republic.png";
import portugal from "@/assets/images/Flags/portugal.png";
import { routes } from "@/utils/route";

export interface SubMenuItem {
  label: string;
  href: string;
  icon?: ReactNode;
}

export interface MenuItem {
  label: string;
  href?: string;
  icon?: ReactNode;
  subMenu?: SubMenuItem[];
}

export interface CountrySitesType {
  label: string;
  href: string;
  flagImage?: StaticImageData | string;
}

export const menuItems: MenuItem[] = [
  {
    label: "Who we are",
    subMenu: [
      { label: "About Us", href: "/who-we-are/about-us" },
      { label: "Our Journey", href: "/who-we-are/journey" },
      { label: "Our Leadership", href: "/who-we-are/our-leaders" },
      { label: "Our Founder", href: "/who-we-are/our-founder" },
    ],
  },
  {
    label: "What we do",
    subMenu: [
      { label: "Our Business", href: "/our-buisnesses" },
      { label: "For Patients", href: "#" },
      { label: "For Healthcare Professionals", href: "#" },
      { label: "For Investors", href: "#", icon: <ArrowUpRight className="header-sub-menu-icon" /> },
    ],
  },
  {
    label: "How we work",
    subMenu: [
      { label: "Our Capabilities", href: "#" },
      { label: "Sustainability", href: "#" },
    ],
  },
  {
    label: "Work with us",
    subMenu: [
      { label: "People & Culture", href: "#" },
      { label: "Careers", href: "#", icon: <ArrowUpRight className="header-sub-menu-icon" /> },
    ],
  },
  {
    label: "Contact us",
    href: routes.contact_us,
  },
];

export const countrySites: CountrySitesType[] = [
  { label: "Australia", href: "#", flagImage: australia },
  { label: "Denmark", href: "#", flagImage: denmark },
  { label: "Romania", href: "#", flagImage: romania },
  { label: "Austria", href: "#", flagImage: austria },
  { label: "Finland", href: "#", flagImage: finland },
  { label: "Russia", href: "#", flagImage: russia },
  { label: "Brazil", href: "#", flagImage: brazil },
  { label: "France", href: "#", flagImage: france },
  { label: "South Africa", href: "#", flagImage: south_africa },
  { label: "Canada", href: "#", flagImage: canada },
  { label: "Germany", href: "#", flagImage: germany },
  { label: "Spain", href: "#", flagImage: spain },
  { label: "Chile", href: "#", flagImage: chile },
  { label: "India", href: "#", flagImage: india },
  { label: "Slovakia", href: "#", flagImage: slovakia },
  { label: "China", href: "#", flagImage: china },
  { label: "Netherlands", href: "#", flagImage: netherlands },
  { label: "Sweden", href: "#", flagImage: sweden },
  { label: "Colombia", href: "#", flagImage: colombia },
  { label: "New Zealand", href: "#", flagImage: new_zealand },
  { label: "Ukraine", href: "#", flagImage: ukraine },
  { label: "Czech Republic", href: "#", flagImage: czech_republic },
  { label: "Portugal", href: "#", flagImage: portugal },
];