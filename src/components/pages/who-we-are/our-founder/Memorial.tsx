/* eslint-disable @next/next/no-img-element */
import React, { Ref } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import MemorialLeacture from './MemorialLeacture';
import { FounderTab } from './page-wrapper';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

const MotionMemorialSectionGrid = motion(Grid);

const Memorial = ({ fields }: FounderTab) => {
    const { ref: memorialSectionRef, inView: memorialSectionInView } = useInViewOnce(0.1);
    const memorialLectureList = fields?.tab_section?.slice(1);

    return (
        <>
            <MotionMemorialSectionGrid
                ref={memorialSectionRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(memorialSectionInView)}
                container
                spacing={3}
                alignItems="center"
                className="global-tab tabs-mobile-spacing"
            >
                <Grid size={{ lg: 7, xs: 12 }}>
                    <Box className="lecture-img">
                        <img src={fields?.tab_section?.[0]?.fields?.banner_image} alt="memorial-banner" />
                    </Box>
                </Grid>
                <Grid size={{ lg: 5, xs: 12 }}>
                    <Box className="lecture-information">
                        <Typography variant="h2" className="text-global h3">
                            {fields?.tab_section?.[0]?.fields?.title}
                        </Typography>
                        <Typography className="text-global para-2">
                            {fields?.tab_section?.[0]?.fields?.description}
                        </Typography>
                    </Box>
                </Grid>
            </MotionMemorialSectionGrid>

            {memorialLectureList?.map((item, index) => (
                <MemorialLeacture key={index} {...item} />
            ))}
        </>
    );
};

export default Memorial;