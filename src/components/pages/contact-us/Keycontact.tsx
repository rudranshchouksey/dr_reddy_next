import React from 'react'
import { Box, Tab, Typography } from '@mui/material'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Investor from './Investor';
import Potentialpartner from './Potentialpartner';
import Media from './Media';
import Europeantab from './Europeantab';
import Link from 'next/link';
import { TabsItem } from './tabs';
import '@/assets/styles/banner-component.scss'
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const Corporateoffice = (props: TabsItem) => {

    const TAB = props?.fields?.sub_tabs ?? [];
    const [value, setValue] = React.useState("0");
    const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
    const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

    const handleChange = (_: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };

    // Safely extract card_detail if it exists
    const keyContactsTab = props?.fields?.tab_data?.find((tab) => 'card_detail' in tab.fields);
    const cardDetail = keyContactsTab && 'card_detail' in keyContactsTab.fields
        ? keyContactsTab.fields.card_detail
        : undefined;

    return (<div>
        <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)} className='location-tab corporate-office-title tabs-mobile-spacing'>
            <Typography variant='h3' className='h3 text-global'>{keyContactsTab?.fields?.title}</Typography>
            <Typography className='h4 text-global' variant='h4'>{cardDetail?.[0]?.fields?.company}</Typography>
            <p className='para-2 text-gray' dangerouslySetInnerHTML={{ __html: cardDetail?.[0]?.fields?.address ?? "" }} />
            <Box className='corporate-office-contact'>
                <Link href={`tel:${cardDetail?.[0]?.fields?.contact ?? ""}`} className='para-3 text-primary'>
                    <CallOutlinedIcon />
                    <span>{cardDetail?.[0]?.fields?.contact ?? ""}</span>
                </Link>
                <Link href={cardDetail?.[0]?.fields?.location_url ?? ""} target='_blank' className='para-3 text-primary'>
                    <LocationOnOutlinedIcon />
                    <span>{`Locate Us`}</span>
                </Link>
            </Box>
        </MotionTitleBox>
        <Box className='country-tab'>
            <TabContext value={value}>
                <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)} className='country-tab-wrap investors-tab'>
                    <TabList className='country-tab-list' variant='scrollable' scrollButtons="auto" onChange={handleChange} aria-label="lab API tabs example">
                        {TAB.map((ele, key) => (
                            <Tab
                                key={key}
                                className='text-global'
                                label={ele.fields.title}
                                value={`${key}`}
                            />
                        ))}
                    </TabList>
                </MotionDescBox>
                {TAB.map((ele, key) => (
                    <TabPanel key={key} value={`${key}`}>
                        {key === 0 ? <Investor {...ele} /> : null}
                        {key === 1 ? <Potentialpartner {...ele} /> : null}
                        {key === 2 ? <Media {...ele} /> : null}
                        {key === 3 ? <Europeantab {...ele} /> : null}
                    </TabPanel>
                ))}
            </TabContext>
        </Box>
    </div>);
}

export default Corporateoffice
