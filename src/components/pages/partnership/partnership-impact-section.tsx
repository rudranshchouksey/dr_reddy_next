"use client";

import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

type StatItem = {
    type: 'stat_items';
    fields: {
        mid_text: string;
        stat_label: string;
        identifier: string;
    };
};

export type PartnershipImpactSectionProps = {
    headline: string;
    stats: StatItem[];
};

const AnimatedHeadlineBox = motion(Box);

const PartnershipImpactSection: React.FC<PartnershipImpactSectionProps> = ({ headline }) => {
    const { ref: headlineRef, inView: isHeadlineInView } = useInViewOnce(0.1);

    return (
        <Box className="main-wrp">
            <Box>
                <AnimatedHeadlineBox ref={headlineRef} {...fadeInUp(isHeadlineInView)} display={"flex"} justifyContent={"center"} alignItems={"center"} mt={{ xs: "95px", lg: "150px" }} mb={{ xs: 0, lg: 0 }}>
                    <h2 className="h2 text-global font-weight-400" dangerouslySetInnerHTML={{ __html: headline }} />
                </AnimatedHeadlineBox>
                {/* <Grid container spacing={{ xs: 3, lg: 5 }} justifyContent="center" alignItems="center">
                    {stats?.map((item, index) => (
                        <Grid key={index} size={{ xs: index === 0 ? 12 : 6, lg: 4 }}>
                            <Box display="flex" flexDirection="column" justifyContent="center" textAlign={"center"} alignItems="center" gap={0.5}>
                                <Typography className="h2 text-primary font-weight-700" variant="h2">
                                    {item?.fields?.mid_text}
                                </Typography>
                                <Typography className="para-3 text-secondary font-weight-400" variant="body1">
                                    {item.fields.stat_label}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid> */}
            </Box>
        </Box>
    );
}

export default PartnershipImpactSection;