"use client";

import React, { useEffect, useState } from "react";
import TabContext from "@mui/lab/TabContext";
import { Box } from "@mui/material";
import TabListComponent from "./TabListComponent";
import TabPanel from "@mui/lab/TabPanel";
import PressReleasesTab from "./NewsroomTabs/PressReleasesTab";
import MediaNotesTab from "./NewsroomTabs/MediaNotesTab";
import PressPresentationsTab from "./NewsroomTabs/PressPresentationsTab";
import MediaGuidelinesTab from "./NewsroomTabs/MediaGuidelinesTab";
import '../pages/contact-us/style.scss';
import '../../assets/styles/style.scss';

type TeamMemberFields = {
  designation: string;
  email: string;
  phone: string;
  headline: string;
  image: string;
  name: string;
  identifier: string;
};

type MediaContact = {
  type: "team_member";
  fields: TeamMemberFields;
};

type CTA = {
  url: string;
  title: string;
};

type MediaGuidelinesFields = {
  ctas: CTA[];
  headline: string;
  icon: string;
  media: MediaContact[];
  identifier: string;
};

type MediaGuidelinesWrapper = {
  type: "media_guidelines";
  fields: MediaGuidelinesFields;
};

export type MediaGuidelinesTabFields = {
  tab: "mediaguidelines";
  tab_title: string;
  identifier: string;
  media_guidelineas_data: MediaGuidelinesWrapper[];
};

type BasicTabFields = {
  tab: string;
  tab_title: string;
  identifier: string;
};

type NewsTabFields = BasicTabFields | MediaGuidelinesTabFields;

export type NewsTab = {
  type: "newsroom_tabs_info";
  fields: NewsTabFields;
};

export type NewsroomTabsSectionProps = {
  news_tabs: NewsTab[];
};

const NewsroomTabsSection: React.FC<NewsroomTabsSectionProps> = ({ news_tabs }) => {
  const TAB_LIST = news_tabs?.map((ele) => ({
    label: ele.fields.tab_title,
    value: ele.fields.tab,
  }));

  const [selectedTab, setSelectedTab] = useState<string>(TAB_LIST[0]?.value || "");

  // Read hash on load
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const tabExists = TAB_LIST.find(tab => tab.value === hash);
    if (tabExists) {
      setSelectedTab(hash);
    }
  }, []);

  // Update hash on tab change
  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  return (
    <Box className="location-tab">
      <TabContext value={selectedTab}>
        <TabListComponent value={selectedTab} list={TAB_LIST} onChange={handleChange} />
        {TAB_LIST.map((item, key) => (
          <TabPanel className="global-tab" key={key} value={item.value}>
            {key === 0 && <PressReleasesTab {...news_tabs[key]} />}
            {key === 1 && <MediaNotesTab {...news_tabs[key]} />}
            {key === 2 && <PressPresentationsTab {...news_tabs[key]} />}
            {key === 3 && <MediaGuidelinesTab {...news_tabs[key]} />}
          </TabPanel>
        ))}
      </TabContext>
    </Box>
  );
};

export default NewsroomTabsSection;