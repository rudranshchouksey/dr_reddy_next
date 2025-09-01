"use client";

import React, { useEffect, useState } from "react";
import TabContext from "@mui/lab/TabContext";
import { Box } from "@mui/material";
import TabListComponent from "@/components/common/TabListComponent";
import TabPanel from "@mui/lab/TabPanel";
import "@/components/pages/contact-us/style.scss";
import "@/assets/styles/style.scss";
import LeaderTab from "./LeaderTab";
import SpotlightTab from "./SpotlightTab";

// Define tab values with hash-friendly slugs
const TAB_LIST = [
  {
    label: "Leader's Pov",
    value: "leaders-pov", // URL-safe value
    component: <LeaderTab />,
  },
  {
    label: "Scientist in Spotlight",
    value: "scientist-in-spotlight",
    component: <SpotlightTab />,
  },
];

const VideosAndPodcastsTabs = () => {
  const [selectedTab, setSelectedTab] = useState(TAB_LIST[0].value);

  // On mount, check the hash and set initial tab
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const match = TAB_LIST.find((tab) => tab.value === hash);
    if (match) setSelectedTab(match.value);
  }, []);

  // Update hash when tab changes
  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  return (
    <Box className="location-tab">
      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={TAB_LIST.map(({ label, value }) => ({ label, value }))}
          onChange={handleChange}
        />
        {TAB_LIST.map((tab, index) => (
          <TabPanel className="global-tab" key={index} value={tab.value}>
            {tab.component}
          </TabPanel>
        ))}
      </TabContext>
    </Box>
  );
};

export default VideosAndPodcastsTabs;