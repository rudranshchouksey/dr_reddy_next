"use client";

import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabPanel from '@mui/lab/TabPanel';
import TabListComponent from '@/components/common/TabListComponent';
import RenderTabs, { Tab } from './RenderTabs';

// Main Root Type
export interface GenericsTabSectionProps {
    generics_tabs: GenericsTabSection[];
}

export interface GenericsTabSection {
    type: "generics_tab_sections";
    fields: {
        title: string;
        identifier: string;
        generic_sections: Tab[];
    };
}

const GenericsTabSection = ({ generics_tabs }: GenericsTabSectionProps) => {

    const toHash = (label: string) => label.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

    const TAB_LIST = generics_tabs.map((tab) => ({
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
    }, [generics_tabs]);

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
        <Box className='location-tab'>
            <TabContext value={selectedTab}>
                <Box sx={{ position: "sticky", top: headerHeight, background: "white", zIndex: 99, transition: "all 0.3s ease-in-out" }}>
                    <TabListComponent value={selectedTab} list={TAB_LIST} onChange={handleChange} hasMobilePaddingBottom={false} />
                </Box>
                {generics_tabs.map((item, index) => {
                    const tabValue = toHash(item.fields.title);
                    return (
                        <TabPanel className='unset-banner-padding' key={index} value={tabValue} sx={{ padding: 0 }}>
                            <RenderTabs tabs={item.fields.generic_sections} />
                        </TabPanel>
                    );
                })}

            </TabContext>
        </Box>
    </>);
}

export default GenericsTabSection;