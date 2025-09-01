"use client";

import Button from '@/components/common/Button/Button';
import FooterCard from '@/components/common/Headers/FooterCard';
import { fadeInUp } from '@/lib/constants/animation';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { removeInternalPrefix } from '@/utils/normalizeUrls';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import React from 'react';

export type PartnerInvitationSectionProps = {
    title: string;
    description: string;
    button_text: string;
    button_link: string;
    isTopSpace?: boolean;
};

const AnimatedWrapperBox = motion(Box);

const PartnerInvitationSection: React.FC<PartnerInvitationSectionProps> = ({ title, description, button_text, button_link, isTopSpace }) => {
    console.log(button_link);
    const { ref: wrapperRef, inView: isInView } = useInViewOnce(0.1);

    return (<>
        <AnimatedWrapperBox ref={wrapperRef} {...fadeInUp(isInView)} mb={{ xs: 0, lg: 0 }} mt={isTopSpace ? { xs: "95px", lg: "100px" } : {}}>
            <FooterCard>
                <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", maxWidth: "665px" }}>
                    <Typography variant='h2' className='h2 text-global font-weight-400' sx={{ mb: 1.5 }}>{title}</Typography>
                    <Typography className='text-gray para-1 font-weight-400'>{description}</Typography>

                    <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 5 }}>
                        <Button
                            variant="primary_button"
                            href={removeInternalPrefix(button_link)}
                            onClick={() => { }}
                        >
                            {button_text}
                        </Button>
                    </Box>
                </Box>
            </FooterCard>
        </AnimatedWrapperBox>
    </>);
}

export default PartnerInvitationSection;