'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import TabListComponent from "@/components/common/TabListComponent";
import EarningCalls from "./EarningCalls";
import InvestorDeck from "./InvestorsDeck";
import MeetingDetails from "./MeetingDetails";
import OtherInvestorCalls from "./OtherInvestorsCall";


const subTabsData = {
  tabs: [
    { fields: { label: 'Earning Call', value: "earnings-call" } },
    { fields: { label: 'Investor Decks', value: "investor-decks" } },
    { fields: { label: 'Investor Meeting Details', value: "investor-meeting-details" } },
    { fields: { label: 'Other Investor Calls', value: "investor-day-2022" } },
  ]
};

const InnerTabsInvestorMeet = () => {
  const subTabs = subTabsData.tabs || [];

  const formattedTabList = subTabs.map((tab) => ({
    label: tab.fields.label,
    value: tab.fields.value,
  }));

  const [selectedTab, setSelectedTab] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const fullHash = window.location.hash.replace("#", ""); // full string after #
      const [, subTab] = fullHash.split("#"); // safely get the second value if exists

      const defaultTab =
        formattedTabList.find((tab) => tab.value === subTab)?.value ||
        formattedTabList[0]?.value;

      setSelectedTab(defaultTab);
    }
  }, [formattedTabList]);


  const handleChange = (newValue: string) => {
    if (newValue === "#more-tab") return;
    const mainTab = window.location.hash.split("#")[1] || "reports-and-filing";
    window.history.replaceState(null, "", `#${mainTab}#${newValue}`);
    setSelectedTab(newValue);
  };


  if (!selectedTab) return null;

  return (
    <Box>

      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={formattedTabList}
          onChange={handleChange}
          paddingleft="0"
          enableMore={true}
        />

        {subTabs.map((item, index) => {
          const tabValue = item.fields.value;
          return (
            <TabPanel
              key={index}
              value={tabValue}
              sx={{ mb: "100px", padding: 0 }}
              className="main-wrp"
            >
              {index === 0 && <EarningCalls />}
              {index === 1 && <InvestorDeck />}
              {index === 2 && <MeetingDetails />}
              {index === 3 && <OtherInvestorCalls />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default InnerTabsInvestorMeet;
