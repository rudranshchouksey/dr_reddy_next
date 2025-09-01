"use client";


import React from "react";
import HeroBanner from "../how-we-work/HeroBanner";
import { HeroBannerProps } from "../how-we-work/HeroBanner";
import Countries, { CountriesProps } from '../what-we-do/generics/Countires'
import StaticContent, { StaticContentProps } from "../how-we-work/research-development/StaticContent";
import LearnMore, { LearnMoreProps } from "../what-we-do/pharma/LearnMore";

export type Tab =
    { fields: HeroBannerProps & { identifier: "hero_banner_generics" } }
    | { fields: CountriesProps & { identifier: "countries_flag_generics" } }
    | { fields: StaticContentProps & { identifier: "paragraphs_generics" } }
    | { fields: LearnMoreProps & { identifier: "learn_more_generics" } }
    | { fields: HeroBannerProps & { identifier: "hero_banner_branded_generics" } }
    | { fields: CountriesProps & { identifier: "countries_flag_branded_generics" } }
    | { fields: StaticContentProps & { identifier: "paragraphs_branded_generics" } };

export const tabsComponentMap = {
    hero_banner_generics: (props: HeroBannerProps) => <HeroBanner {...props} hasTopSpacing={false} />,
    countries_flag_generics: Countries,
    paragraphs_generics: StaticContent,
    learn_more_generics: LearnMore,
    hero_banner_branded_generics: (props: HeroBannerProps) => <HeroBanner {...props} hasTopSpacing={false} />,
    countries_flag_branded_generics: Countries,
    paragraphs_branded_generics: StaticContent,

} as const;

// Identifier type
export type TabIdentifier = keyof typeof tabsComponentMap;

// Props map (for TypeScript inference)
export type TabPropsMap = {
    [K in Tab as K["fields"] extends { identifier: infer I }
    ? I extends TabIdentifier
    ? I
    : never
    : never]: K["fields"];
};

export default function RenderTabs({ tabs }: { tabs: Tab[] }) {
    return (<>
        {tabs.map((tab, index) => {
            const identifier = tab.fields.identifier;

            if (!(identifier in tabsComponentMap)) return null;

            const Component =
                tabsComponentMap[identifier as keyof typeof tabsComponentMap] as React.ComponentType<
                    TabPropsMap[keyof TabPropsMap]
                >;

            return <Component key={index} {...tab.fields} />;
        })}
    </>);
}
