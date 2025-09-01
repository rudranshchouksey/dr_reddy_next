'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";

import TabListComponent from "@/components/common/TabListComponent";
import AnnualReportsTabsList from "./AnnualReportsTab";
import QuaterlyReportsTabsList from "./QuaterlyReports";
import SecFilings from "./SecFilings";
import InvestorDeck from "./InvestorDec";

export type TabsData = {
  tabs: {
    fields: {
      label: string;
      data: {
        fields: {
          banner: {
            fields: bannerData;
          }[];
          modal: {
            fields: modalData;
          }[];
        };
      }[];
    };
  }[];
};

export interface bannerData {
  image: string;
  eyebrow: {
    event_type: string;
    date: string;
  };
  title: string;
  decription: string;
  cta: {
    url: string;
    title: string;
  }[];
}

export interface modalData {
  headline: string;
  description: string;
}

const InvestorTabs = ({ tabs }: TabsData) => {
  // Normalize labels to kebab-case values for URLs
  const formattedTabList = tabs.map((tab) => ({
    label: tab.fields.label,
    value: tab.fields.label.toLowerCase().replace(/\s+/g, "-"),
  }));

  const getDefaultTabFromHash = (): string => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      return formattedTabList.find((tab) => tab.value === hash)?.value || formattedTabList[0]?.value;
    }
    return formattedTabList[0]?.value;
  };

  const [selectedTab, setSelectedTab] = useState<string>(getDefaultTabFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      const match = formattedTabList.find((tab) => tab.value === hash);
      if (match) setSelectedTab(match.value);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [tabs]);

  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  return (
    <Box className="location-tab">
      <TabContext value={selectedTab}>
        <TabListComponent value={selectedTab} list={formattedTabList} onChange={handleChange} />

        {tabs.map((item, index) => {
          const tabValue = item.fields.label.toLowerCase().replace(/\s+/g, "-");
          return (
            <TabPanel className="global-tab" key={index} value={tabValue} sx={{ mb: "100px" }}>
              {index === 0 && <AnnualReportsTabsList data={item.fields.data} />}
              {index === 1 && <QuaterlyReportsTabsList />}
              {index === 2 && <SecFilings data={item.fields.data} />}
              {index === 3 && <InvestorDeck />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default InvestorTabs;