"use client";

import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabPanel from '@mui/lab/TabPanel';
import TabListComponent from '@/components/common/TabListComponent';
import GlobalLocationsTabBody from './global-locations-tab';
import Corporateoffice from '../Keycontact';
import Eventtab from '../Eventtab';
import '../style.scss';

// Main exportable prop
export interface ContactTabsProps {
    tabs: TabsItem[];
}

export type StatsLabelItem = {
    type: "stats";
    fields: {
        label: string;
        stat_value: string;
        identifier: string;
    };
};

// Tab Item
export interface TabsItem {
    type: "tabs_item";
    fields: {
        title: string;
        identifier: string;
        tab_data?: TabData[];
        sub_tabs?: SubTab[];
    };
}

export type TabData =
    | GlobalLocationTabData
    | KeyContactsTabData
    | AdverseEventTabData;

export interface GlobalLocationTabData {
    type: "global_location_tab_data";
    fields: {
        title: string;
        identifier: string;
        image: string;
        stats_label: StatsLabelItem[];
    };
}

export interface KeyContactsTabData {
    type: "key_contacts_tab_data";
    fields: {
        title: string;
        identifier: string;
        card_detail: CardDetail[];
    };
}

export interface CardDetail {
    type: "card_detail";
    fields: {
        company: string;
        address: string;
        contact: string;
        location_url: string;
        identifier: string;
    };
}

export interface AdverseEventTabData {
    type: "adverse_event_tab_data";
    fields: {
        title: string;
        identifier: string;
        description: string;
        country_list: CountryList[];
    };
}

export interface CountryList {
    type: "country_list";
    fields: {
        name: string;
        email: string;
        phone?: string;
        time?: string;
        country_redirect_url?: string;
        identifier: string;
    };
}

export interface SubTab {
    type: "sub_sections";
    fields: {
        title: string;
        identifier: string;
        sections: Section[];
    };
}

// Section Type Variants
export type Section =
    | InvestorSection
    | Miscellaneous
    | PartnersSection
    | MediaSection
    | EuropeanRepresentatives;

// Investor Section
export interface InvestorSection {
    type: "investor_section";
    fields: {
        title: string;
        identifier: string;
        retail_section?: RetailSection[];
        team?: TeamMember[];
    };
}

export interface RetailSection {
    type: "retail_section";
    fields: {
        title: string;
        description: string;
        email: string;
        identifier: string;
    };
}

export interface TeamMember {
    type: "team_member";
    fields: {
        name: string;
        designation: string;
        email: string;
        phone?: string;
        image?: string;
        identifier: string;
    };
}

// Miscellaneous Section
export interface Miscellaneous {
    type: "miscellaneous";
    fields: {
        title: string;
        description: string;
        logo_url?: string;
        button_text?: string;
        button_link?: string;
        identifier: string;
    };
}

// Partners Section
export interface PartnersSection {
    type: "partners";
    fields: {
        title: string;
        identifier: string;
        partner: Miscellaneous[];
    };
}

// Media Section
export interface MediaSection {
    type: "media";
    fields: {
        title: string;
        identifier: string;
        media: TeamMember[];
    };
}

// European Representatives
export interface EuropeanRepresentatives {
    type: "european_representatives";
    fields: {
        title: string;
        subtitle: string;
        identifier: string;
        card_details: EuropeanRepresentativesCard[];
    };
}

export interface EuropeanRepresentativesCard {
    type: "european_representatives_cards";
    fields: {
        title: string;
        subtitle: string;
        title_1: string;
        desc_1: string;
        cta: {
            title: string;
            url: string;
        }[];
        identifier: string;
    };
}

const ContactUsTabSection = ({ tabs }: ContactTabsProps) => {

    const toHash = (label: string) => label.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

    const TAB_LIST = tabs.map((tab) => ({
        label: tab.fields.title,
        value: toHash(tab.fields.title),
    }));

    const defaultTab = TAB_LIST[0]?.value || "";
    const [selectedTab, setSelectedTab] = useState<string>(defaultTab);

    useEffect(() => {
        const hash = window.location.hash.replace("#", "");
        const isValid = TAB_LIST.find((t) => t.value === hash);
        if (isValid) {
            setSelectedTab(isValid.value);
        } else {
            setSelectedTab(defaultTab);
        }
    }, [tabs]);

    const handleChange = (newValue: string) => {
        setSelectedTab(newValue);
        window.history.replaceState(null, "", `#${newValue}`);
    };

    const [headerHeight, setHeaderHeight] = useState(0);

    useEffect(() => {
        const header = document.querySelector('.header');

        if (!header) return;

        const observer = new MutationObserver((mutationsList) => {
            for (const mutation of mutationsList) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const isHidden = header.classList.contains('hide-navbar');
                    // setIsShowHeader(isHidden);
                    setHeaderHeight(isHidden ? 0 : (header as HTMLElement).offsetHeight);
                }
            }
        });

        observer.observe(header, { attributes: true });

        // Cleanup on unmount
        return () => observer.disconnect();
    }, []);

    return (<>
        <Box className='location-tab contact-us-wrap'>
            <TabContext value={selectedTab}>
                <Box sx={{ position: "sticky", top: headerHeight, background: "white", zIndex: 99, transition: "all 0.3s ease-in-out" }}>
                    <TabListComponent value={selectedTab} list={TAB_LIST} onChange={handleChange} />
                </Box>
                {tabs.map((item, index) => {
                    const tabValue = toHash(item.fields.title);
                    return (
                        <TabPanel className="global-tab" key={index} value={tabValue}>
                            {index === 0 ? <GlobalLocationsTabBody {...item} /> : null}
                            {index === 1 ? <Corporateoffice {...item} /> : null}
                            {index === 2 ? <Eventtab {...item} /> : null}
                        </TabPanel>
                    );
                })}

            </TabContext>
        </Box>
    </>);
}

export default ContactUsTabSection;