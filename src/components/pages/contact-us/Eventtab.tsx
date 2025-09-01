import { Box, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Datatable from './Datatable'
import CustomTextField from '@/components/common/ui/TextField'
import './Event.scss'
import { AdverseEventTabData, TabsItem } from './tabs'
import { motion } from 'framer-motion'
import { useInViewOnce } from '@/lib/hooks/useInViewOnce'
import { fadeInUp } from '@/lib/constants/animation'

export type CountryList = {
    country_redirect_url?: string;
    email?: string;
    name: string;
    phone?: string;
    time?: string;
    identifier?: string;
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const Eventtab = (props: TabsItem) => {

    const tabData = props?.fields?.tab_data?.[0] as AdverseEventTabData;
    const TAB_INFO = tabData?.fields;
    const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
    const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.01);

    // Map API data to flat CountryList[]
    const countryList: CountryList[] = (TAB_INFO?.country_list ?? []).map((item) => ({
        country_redirect_url: item.fields.country_redirect_url,
        email: item.fields.email,
        name: item.fields.name,
        phone: item.fields.phone,
        time: item.fields.time,
        identifier: item.fields.identifier,
    }));

    const [searchText, setSearchText] = useState('');
    const [filteredData, setFilteredData] = useState<CountryList[]>(countryList);

    useEffect(() => {
        const filtered = countryList.filter(item => {
            try {
                const regex = new RegExp(searchText, 'i');
                return regex.test(item.name);
            } catch (e) {
                console.log(e);
                return true;
            }
        });
        setFilteredData(filtered);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchText]);

    return (<div>
        <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)} className='event-reporting-title tabs-mobile-spacing'>
            <Typography variant='h2' className='h2 text-global'>{TAB_INFO?.title}</Typography>
            <Box className='event-reporting-information'>
                <Typography variant='h2' className='para-2 text-gray' sx={{ mb: 1.5, pr: {xs: 0, lg: 32} }} dangerouslySetInnerHTML={{ __html: TAB_INFO?.description }} />
                {/* <Typography className='para-2 text-gray'>{TAB_INFO?.description}</Typography> */}
                <CustomTextField
                    value={searchText}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchText(e.target.value)}
                    placeholder="Search for locations"
                />
            </Box>
        </MotionTitleBox>
        <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
            <Datatable rows={filteredData} />
        </MotionDescBox>
    </div >);
}

export default Eventtab;
