"use client";

import React, { JSX, useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";

import TabListComponent from "@/components/common/TabListComponent";
import Disclosure from "./Disclosure";
import ShareHolderMeeting from "./ShareHolderMeeting";
import InfoToStake from "./InfoToStake";
import Boards from "./Boards";
import Policies from "./Policies";
import Ombudperson from "./Ombudsperson";
import StockExchange from "./StockExchange";
import Nyse from "./NyseInfo";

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
            fields: modalData
          }[];
          accordion: {
            fields: accordion
          }[];
          cards: {
            fields: cards
          }[];
        };
      }[];
      sub_tabs?: { fields: subtabs }[];
    };
  }[];
};

export interface subtabs {
  label: string;
}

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

export interface cards {
  headline: string,
  type: string,
  date: string,
  file_link: string
}

export interface accordion {
  headline: string;
}

// Helper function to convert label to kebab-case for use in hash
const toHash = (label: string) =>
  label.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

const componentMap: Record<number, (data: TabsData["tabs"][number]["fields"]) => JSX.Element> = {
  0: () => <Disclosure />,
  1: (data) => <ShareHolderMeeting data={data.data} />,
  2: (data) => <InfoToStake data={data.data} />,
  3: (data) => <Boards data={data.data} />,
  4: (data) => (
    <Policies data={{ fields: { sub_tabs: data?.sub_tabs ?? [] } }} />
  ),
  5: (data) => (
    <Ombudperson
      data={[
        { type: "modal", fields: { modal: data.data?.[0]?.fields.modal ?? [] } },
        { type: "cards", fields: { cards: data.data?.[1]?.fields.cards ?? [] } }
      ]}
    />
  ),
  6: () => <Nyse />, // Placeholder
  7: () => <StockExchange />,
  8: (data) => <InfoToStake data={data.data} />,
};

const InvestorTabs = ({ tabs }: TabsData) => {
  const formattedTabList = tabs.map((tab) => ({
    label: tab.fields.label,
    value: toHash(tab.fields.label),
  }));

  const defaultTab = formattedTabList[0]?.value || "";
  const [selectedTab, setSelectedTab] = useState<string>(defaultTab);

  // Sync initial tab with URL hash
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const isValidTab = formattedTabList.find((t) => t.value === hash);
    if (isValidTab) {
      setSelectedTab(isValidTab.value);
    } else {
      setSelectedTab(defaultTab);
    }
  }, [tabs]);

  // Update URL hash when tab changes
  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  return (
    <Box className="location-tab">
      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={formattedTabList}
          onChange={handleChange}
          enableMore={true}
        />
        {tabs?.map((item, index) => {
          // const { label } = item.fields;
          const { value } = formattedTabList[index];
          const renderComponent = componentMap[index];

          return (
            <TabPanel key={value} value={value} sx={{ mb: "100px" }}>
              {renderComponent ? renderComponent(item.fields) : <Box>No component defined</Box>}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default InvestorTabs;