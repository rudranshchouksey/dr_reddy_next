
'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import TabListComponent from "@/components/common/TabListComponent";
import Amalgamation from "./Amalgation";
import Statutory from "./Statutory";
import ShareHolderContacts from "./ShareHolderContacts";
import InvestorHandbook from "./InvestorHandbook";
import OtherStockExchange from "./OtherStockExchange";
import CreditRating from "./CreditRating";
import InvestorGrievanceSection from "./InvestorsComplaint";
import ShareholderForm from './ShareHolderInformationFrom'


const subTabsData = {
  tabs: [
    { fields: { label: 'Amalgamation', value: "amalgamation" } },
    { fields: { label: 'Statutory Communication', value: "statutory-communication" } },
    { fields: { label: 'Shareholders Contacts', value: "shareholders-contacts" } },
    { fields: { label: 'Shareholder Information', value: "shareholder-information" } },
    { fields: { label: 'Investor Handbook', value: "investor-handbook" } },
    { fields: { label: 'Other Stock Exchange Intimations', value: "other-stock-exchange-intimations" } },
    { fields: { label: 'Credit Rating', value: "credit-rating" } },
    { fields: { label: 'Investors Complaints / grievances', value: "complaints" } },
  ]
};

const InvesterServicesInnerTabs = () => {
  const subTabs = subTabsData.tabs || [];

  const formattedTabList = subTabs.map((tab) => ({
    label: tab.fields.label,
    value: tab.fields.value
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
            >
              {index === 0 && <Amalgamation />}
              {index === 1 && <Statutory />}
              {index === 2 && <ShareHolderContacts />}
              {index === 3 && <ShareholderForm />}
              {index === 4 && <InvestorHandbook />}
              {index === 5 && <OtherStockExchange />}
              {index === 6 && <CreditRating />}
              {index === 7 && <InvestorGrievanceSection />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default InvesterServicesInnerTabs;
