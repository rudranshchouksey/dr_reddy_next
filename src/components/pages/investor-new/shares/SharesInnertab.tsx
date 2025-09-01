'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import TabListComponent from "@/components/common/TabListComponent";
import SharePrice from "./SharePrice";
import Equity from "./Equity";
import UnpaidDivident from "./UnpaidDivident";
import Analyst from "./Analyst";
import ShareholdingPattern from "./ShareholdingPatter";
import ShareTransferInfo from "./ShareTransferInfo";
import Buyback from "./BuyBack";
import IEPFDetails from "./IEPFDetails";


const subTabsData = {
  tabs: [
    { fields: { label: 'Share Price', value: "share-price" } },
    { fields: { label: 'Equity & Dividend History', value: "equity-and-divident-history" } },
    { fields: { label: 'Unpaid & Unclaimed Dividend', value: "unpaid-and-unclaimed-divident" } },
    { fields: { label: 'Analyst Coverage', value: "analyst-coverage" } },
    { fields: { label: 'Shareholding Pattern', value: "shareholding-pattern" } },
    { fields: { label: 'Share Transfer Information', value: "share-transfer-information" } },
    { fields: { label: 'Buyback', value: "buyback" } },
    { fields: { label: 'IEPF Details', value: "details-of-shares" } },
  ]
};

const SharesInnerTabs = () => {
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
            >
              {index === 0 && <SharePrice />}
              {index === 1 && <Equity />}
              {index === 2 && <UnpaidDivident />}
              {index === 3 && <Analyst />}
              {index === 4 && <ShareholdingPattern />}
              {index === 5 && <ShareTransferInfo />}
              {index === 6 && <Buyback />}
              {index === 7 && <IEPFDetails />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default SharesInnerTabs;
