"use client";

import React from "react";
import TabListComponent from "@/components/common/TabListComponent";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import { Box } from "@mui/material";
import AboutFounder from "./AboutFounder";
import Memorial from "./Memorial";
import BannerComponent from "@/components/common/ui/BannerSection";
import '@/components/pages/contact-us/style.scss';

export type MemorialFormProps = {
    title: string;
    description: string;
    button_text: string;
};

export const MemorialFormSection: React.FC<MemorialFormProps> = ({ title, description, button_text }) => {
    return (<>
        <Box className='founder-memorial-form'>
            <BannerComponent
                title={title}
                desc={description}
                buttonText={button_text}
                isForm={true}
            />
        </Box>
    </>);
};

export type FounderTab = {
    type: 'founder_s_tab_data';
    fields: {
        founder_tab: string;
        tab_title: string;
        identifier: string;
        tab_section: TabSection[];
    };
};

export type TabSection = {
    type: 'tab_section_data';
    fields: {
        author_info?: string;
        description?: string;
        description_2?: string;
        title?: string;
        eyebrow?: string;
        date?: string;
        thumbnail?: string;
        banner_image?: string;
        identifier: string;
        ctas?: Cta[];
        background_video: string;
    };
};

export type Cta = {
    url: string;
    title: string;
};

export type FoundersTabsSectionProps = {
    founder_s_tab: FounderTab[];
};

export const FoundersTabsSection: React.FC<FoundersTabsSectionProps> = ({ founder_s_tab }) => {

    const TAB_LIST = founder_s_tab?.map((item) => ({ label: item.fields.tab_title, value: item.fields.founder_tab }));

    const [selectedTab, setSelectedTab] = React.useState(TAB_LIST[0].value);

    const handleChange = (newValue: string) => {
        setSelectedTab(newValue);
    };

    return (<>
        <Box className="location-tab">
            <TabContext value={selectedTab}>
                <TabListComponent
                    value={selectedTab}
                    list={TAB_LIST}
                    onChange={handleChange}
                />
                {TAB_LIST.map((item, key) => (
                    <TabPanel key={key} value={item.value} sx={{ px: 0 }}>
                        {key === 0 ? <AboutFounder {...founder_s_tab[key]} /> : null}
                        {key === 1 ? <Memorial {...founder_s_tab[key]} /> : null}
                    </TabPanel>
                ))}
            </TabContext>
        </Box>
    </>);
}