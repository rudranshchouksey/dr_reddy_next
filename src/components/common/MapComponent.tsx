"use client";


import { Box, Grid, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';
import { GlobalLocationTabData, TabsItem } from '../pages/contact-us/tabs';

export type OfficeLocation = {
    type_of_office: string;
    country: string;
    city: string;
    latitude: string;
    longitude: string;
    type: string;
    flag_image: string;
    slug: string;
};

export type OfficeTab = {
    count: number;
    label: string;
    filter_key_type: string;
};

const MotionBox = motion(Box);

const MapComponent = (props: TabsItem) => {

    const { ref, inView } = useInViewOnce(0.1);
    const title = (props.fields.tab_data?.[0] as GlobalLocationTabData).fields.title;
    const stats_label = (props.fields.tab_data?.[0] as GlobalLocationTabData).fields.stats_label;
    const image = (props.fields.tab_data?.[0] as GlobalLocationTabData).fields.image;

    return (
        <MotionBox ref={ref} {...fadeInUp(inView)} className="tabs-mobile-spacing">
            <Grid container spacing={5}>
                {/* Side Tabs */}
                <Grid size={{ xs: 12, lg: 6 }}>
                    <Box display={"flex"} flexDirection={"column"} justifyContent={"center"} height={"100%"}>
                        <Box mb={4}>
                            <Typography variant='h3' className='h3 text-global'>{title}</Typography>
                        </Box>

                        <Box display={"flex"} flexDirection={"row"} gap={5}>
                            {stats_label?.map((item, index) => (
                                <Box key={index}>
                                    <Box display="flex" flexDirection="column" justifyContent="start" textAlign={"start"} alignItems="start" gap={0.5}>
                                        <Typography className="h2 text-primary font-weight-700" variant="h2" dangerouslySetInnerHTML={{ __html: item?.fields?.stat_value }} />
                                        <Typography className="para-3 text-global font-weight-400" variant="body1" dangerouslySetInnerHTML={{ __html: item?.fields?.label }} />
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Grid>

                {/* Map View */}
                <Grid size={{ xs: 12, lg: 6 }}>
                    <Box sx={{ width: "100%", height: { xs: "100%", lg: "380px" } }}>
                        <img
                            src={image}
                            alt="globe-image"
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                        />
                    </Box>
                </Grid>
            </Grid>
        </MotionBox>
    );
};

export default MapComponent;