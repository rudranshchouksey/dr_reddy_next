'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import '@/assets/styles/investors.scss';

import TabListComponent from "@/components/common/TabListComponent";
import InnerTabs from "./reports-and-filing/Innertabs";
import InnerTabsInvestorMeet from "./investor-meet/Innertabs";
import SharesInnerTabs from "./shares/SharesInnertab";
import GovernanceInnerTabs from "./governance/GovernanceInnerTabs";
import InvesterServicesInnerTabs from "./investor-services/InvesterServicesInnerTabs";


const tabsData = {
  tabs: [
    {
      fields: {
        label: 'Reports and Filing'
      },
    },
    {
      fields: {
        label: 'Investors Meet'
      },
    },
    {
      fields: {
        label: 'Shares'
      },
    },
    {
      fields: {
        label: 'Governance'
      },
    },
    {
      fields: {
        label: 'Investor services'
      },
    },
    {
      fields: {
        label: 'ESG Profile'
      },
    },
  ]
}

const InvestorTabs = () => {

  const tabs = tabsData.tabs;

  const formattedTabList = tabs.map((tab) => ({
    label: tab.fields.label,
    value: tab.fields.label.toLowerCase().replace(/\s+/g, "-"),
  }));

  const getDefaultTabFromHash = (): string => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "").split("#")[0];
      return (
        formattedTabList.find((tab) => tab.value === hash)?.value ||
        formattedTabList[0]?.value
      );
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
    if (newValue == formattedTabList[5]?.value) {
      window.open('https://esg.churchgatepartners.com/login/companyprofile?id=320038003700240024004100530048004F004B0041004E0041004E00590041004100560041004E004900410053004800570049004E00490024002400', '_blank')
    }
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  return (
    <Box className="location-tab Investor-sub-tabs">
      <TabContext value={selectedTab}>
        <TabListComponent value={selectedTab} list={formattedTabList} onChange={handleChange} />
        {tabs.map((item, index) => {
          const tabValue = item.fields.label.toLowerCase().replace(/\s+/g, "-");
          return (
            <TabPanel className="global-tab" key={index} value={tabValue} sx={{ mb: "100px", background: "#ffffff" }}>
              {index === 0 && <InnerTabs />}
              {index === 1 && <InnerTabsInvestorMeet />}
              {index === 2 && <SharesInnerTabs />}
              {index === 3 && <GovernanceInnerTabs />}
              {index === 4 && <InvesterServicesInnerTabs />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default InvestorTabs;