"use client";

import React from 'react';
import { Box, Typography } from '@mui/material';
import TabContext from '@mui/lab/TabContext';
// import TabPanel from '@mui/lab/TabPanel';
// import Corporateoffice from './Keycontact';
import TabListComponent from '@/components/common/TabListComponent';
import data from '../../../../public/contant_us.json';
// import GlobalLocationsTabBody from './tabs/global-locations-tab';
// import Eventtab from './Eventtab';
import './style.scss';

export default function ContactUsPageWrapper() {

  // const TAB_LIST = data.tabs.map((tab) => ({ lable: tab.title, value: tab.id }));
  const TAB_LIST = data.tabs.map((tab) => ({
    label: tab.title, // ✅ correct key
    value: tab.id,
  }));

  const [selectedTab, setSelectedTab] = React.useState(TAB_LIST[0].value);

  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
  };

  return (<>
    <main>
      {/* <Box className='contact-us-wrap'> */}
      <Box className='contact-us-section'>
        <Box className='main-wrp'>
          <Typography className='h1 text-secondary' variant='h1'>{data.page_title}</Typography>
          <Typography className='text-secondary para-3'>{data.intro_text}</Typography>
        </Box>
      </Box>

      <Box className='location-tab contact-us-wrap'>
        <TabContext value={selectedTab}>
          <TabListComponent value={selectedTab} list={TAB_LIST} onChange={handleChange} />
          {/* {data.tabs.map((item, key) => (
            <TabPanel className='global-tab' key={key} value={item.id}>
              {key === 0 ? <GlobalLocationsTabBody /> : null}
              {key === 1 ? <Corporateoffice /> : null}
              {key === 2 ? <Eventtab /> : null}
            </TabPanel>
          ))} */}
        </TabContext>
      </Box>
      {/* </Box> */}
    </main>
  </>);
};