"use client";

import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import Button from '@/components/common/Button/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';
import { motion } from 'framer-motion';
import { PartnerWithUsForm } from './partner-with-us-form';
import { removeInternalPrefix } from '@/utils/normalizeUrls';

type PartnerItem = {
    type: 'miscellaneous';
    fields: {
        title: string;
        description: string;
        button_text: string;
        button_link: string;
    };
};

export type PartnerWithUsSectionProps = {
    partner: PartnerItem[]
};

const AnimatedPartnerSectionContainer = motion(Box);

const PartnerWithUsSection: React.FC<PartnerWithUsSectionProps> = ({ partner }) => {
    const { ref: sectionRef, inView: isInView } = useInViewOnce(0.1);
    const [open, setOpen] = useState(false);
    const formIdentifier = "Post an enquiry";

    return (<>
        <AnimatedPartnerSectionContainer ref={sectionRef} {...fadeInUp(isInView)} className='potential-partner global-tab tabs-mobile-spacing'>
            <Box className='investor-relation-card business-partner-card'>
                {partner.map((ele, index: number) => (
                    <Box key={index} className='business-partner-informaton'>
                        <Typography className='h4 text-global' variant='h4'>{ele.fields.title}</Typography>
                        <Typography className='para-2 text-gray'>{ele.fields.description}</Typography>
                        {ele.fields.button_text === formIdentifier ? (
                            <Button
                                variant='primary_button'
                                endIcon={<ArrowForwardIcon />}
                                onClick={() => setOpen(true)}
                            >
                                {ele.fields.button_text}
                            </Button>
                        ) : (
                            <Button
                                href={removeInternalPrefix(ele.fields.button_link)}
                                endIcon={<ArrowForwardIcon />}
                            >
                                {ele.fields.button_text}
                            </Button>
                        )}
                    </Box>
                ))}
            </Box>
        </AnimatedPartnerSectionContainer>


        <PartnerWithUsForm open={open} setOpen={setOpen} />
    </>);
}

export default PartnerWithUsSection;