'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import TabListComponent from "@/components/common/TabListComponent";
import Disclosure from "./Disclosure";
import AnnualReportsTabsList from "./AnnualReports";
import QuaterlyReportsTabsList from "./QuaterlyReports";
import SecFilings from "./SecFilings";
import MOAList from "./MOA";
import Sustainablity from "./Sustainablity";
import EsgReports from "./EsgReports";
import AnnualGeneralMeeting from "./AnnualGeneralMetting";

const subTabsData = {
  tabs: [
    { fields: { label: 'Disclosures under regulation 46 of SEBI LODR', value: 'disclosures-46' } },
    { fields: { label: 'Annual Report', value: 'annual-report' } },
    { fields: { label: 'Quarterly reports', value: 'quarterly-reports' } },
    { fields: { label: 'SEC Filing', value: "sec-filing" } },
    { fields: { label: 'MoA and AoA', value: "moa-and-aoa" } },
    { fields: { label: '41st Annual General Meeting', value: "annual-general-meeting" } },
    { fields: { label: 'Sustainability Reports', value: "sustainability-reports" } },
    { fields: { label: 'Other ESG Reports', value: "other-esg-reports" } },
  ]
};

const InnerTabs = () => {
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
              {index === 0 && <Disclosure />}
              {index === 1 && <AnnualReportsTabsList />}
              {index === 2 && <QuaterlyReportsTabsList />}
              {index === 3 && <SecFilings />}
              {index === 4 && <MOAList />}
              {index === 5 && <AnnualGeneralMeeting />}
              {index === 6 && <Sustainablity />}
              {index === 7 && <EsgReports />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default InnerTabs;
