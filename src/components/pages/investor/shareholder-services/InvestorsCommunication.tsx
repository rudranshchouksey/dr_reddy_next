'use client';

import React, { useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import { TabItem } from "./Tabs";
import TabListComponent from "@/components/common/TabListComponent";
import Statutory from "./Statutory";
import StockExchange from "./StockExchange";
import MeetingDetails from "./MeetingDetail";
import OtherInvestorCalls from "./OtherInvestorCall";
import ReddyTypography from "@/components/common/ReddyTypography";
import '@/assets/styles/investors.scss';

interface CommunicationTabsProps {
  data: TabItem;
}

const CommunicationTabs = ({ data }: CommunicationTabsProps) => {
  const subTabs = data.fields.investor_sub_tabs || [];

  const formattedTabList = subTabs.map((tab) => ({
    label: tab.fields.label,
    value: tab.fields.label,
  }));

  console.log(subTabs)

  const [selectedTab, setSelectedTab] = useState<string>(formattedTabList[0]?.value || "");

  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
  };

  return (
    <Box className="Investor-sub-tabs">

      <ReddyTypography sx={{ pb: "120px" }} variant="H2">Investor Communications</ReddyTypography>

      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={formattedTabList}
          onChange={handleChange}
          paddingleft="0"
        />

        {subTabs.map((item, index) => (
          <TabPanel
            key={index}
            value={item.fields.label}
            sx={{ mb: "100px",
              padding: 0
             }}
          >
            {index === 0 && <Statutory />}
            {index === 1 && <StockExchange />}
            {index === 2 && <MeetingDetails />}
            {index === 3 && <OtherInvestorCalls />}
          </TabPanel>
        ))}

      </TabContext>
    </Box>
  );
};

export default CommunicationTabs;
