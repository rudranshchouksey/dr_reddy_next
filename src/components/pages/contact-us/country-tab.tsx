import React from 'react'
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Box, Skeleton, Stack, Tab } from '@mui/material';
import CountryAccordion from './CountryAccordion';
import CustomTextField from '@/components/common/ui/TextField';
import './style.scss';
import { useContactUsApi } from '@/context/ContactUsApiContext';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

// Location structure for each office entry
export type Location = {
    office_type: string;
    office_name: string;
    address: string;
    phone: string;
    type: string;
};

// Each country within a continent
export type Country = {
    name: string;
    code: string;
    locations: Location[];
};

// Each continent grouping countries
export type Continent = {
    name: string;
    slug: string;
    countries: Country[];
};

const LIMIT = 10;

const MotionBox = motion(Box);

const CountryAccordionTab = () => {
    const { tabsData, selectedTab, setSelectedTab, search, setSearch, page, setPage, loading } = useContactUsApi();
    const { ref, inView } = useInViewOnce(0.1);

    const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
        setSelectedTab(newValue);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = (e?.target?.value)?.trimStart();
        setSearch(value);
        setPage(1);
    }

    return (
        <MotionBox ref={ref} {...fadeInUp(inView)} className='country-tab'>
            <TabContext value={selectedTab}>
                <Box className='country-tab-wrap'>
                    {loading ? (
                        <Stack direction="row" spacing={{ xs: "10px", lg: "16px" }}>
                            {[...Array(5)].map((_, index) => (
                                <Skeleton
                                    key={index}
                                    variant="rectangular"
                                    animation="wave"
                                    sx={{
                                        height: { xs: "42px", lg: "50px" },
                                        width: { xs: "100px", lg: "100px" },
                                        borderRadius: "99px",
                                    }}
                                />
                            ))}
                        </Stack>
                    ) : (<>
                        <TabList className='country-tab-list' variant='scrollable' scrollButtons="auto" onChange={handleChange} aria-label="lab API tabs example">
                            {tabsData?.map((ele, index) => (
                                <Tab
                                    key={index}
                                    label={ele.name}
                                    className='text-global'
                                    value={ele.slug}
                                    sx={{ ml: { xs: index === 0 ? 2 : 0, lg: 0 }, pr: { xs: (tabsData.length - 1) === index ? 2 : 0, lg: 0 }, transition: "all .3 ease-in-out" }}
                                />
                            ))}
                        </TabList>
                    </>)}
                    <CustomTextField
                        wrapperClassName="tabs-mobile-spacing"
                        value={search}
                        onChange={handleSearchChange}
                    />
                </Box>

                {tabsData?.map((tab, index) => {
                    const filteredLocations = tab.countries?.filter(location => {
                        try {
                            const regex = new RegExp(search, 'i');
                            return regex.test(location?.name);
                        } catch (e) {
                            console.log(e);
                            return true;
                        }
                    });

                    const currentPage = page || 1;
                    const totalPages = Math.ceil(filteredLocations.length / LIMIT);
                    const startIdx = (currentPage - 1) * LIMIT;
                    const paginatedCountries = filteredLocations.slice(startIdx, startIdx + LIMIT);

                    return (
                        <TabPanel key={index} value={tab.slug}>
                            <CountryAccordion
                                currentPage={currentPage}
                                totalPages={totalPages}
                                paginatedCountries={paginatedCountries}
                                setPage={setPage}
                            />
                        </TabPanel>
                    );
                })}

                {loading ? (
                    <Stack direction="column" spacing={{ xs: "5px", lg: "16px" }} mx={{ xs: "16px", lg: "auto" }}>
                        {[...Array(5)].map((_, index) => (
                            <Skeleton
                                key={index}
                                variant="rectangular"
                                animation="wave"
                                sx={{
                                    height: { xs: "42px", lg: "96px" },
                                    width: "100%",
                                    borderRadius: "8px",
                                }}
                            />
                        ))}
                    </Stack>
                ) : null}
            </TabContext>
        </MotionBox>
    );
}

export default CountryAccordionTab;
