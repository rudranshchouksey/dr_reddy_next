"use client";

import React, { Ref } from 'react';
import { Box, Typography } from '@mui/material';
import Button from '@/components/common/Button/Button';
import FooterCard from '@/components/common/Headers/FooterCard';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/constants/animation';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';

export type FutureOfMedicineSectionProps = {
    title: string;
    description: string;
    button_text: string;
    button_link: string;
};
const MotionFutureOfMedicineSectionBox = motion(Box);
const FutureOfMedicineSection: React.FC<FutureOfMedicineSectionProps> = ({ title, description, button_text, button_link }) => {

    const { ref: boxRef, inView: boxInView } = useInViewOnce(0.1);

    return (<MotionFutureOfMedicineSectionBox ref={boxRef as Ref<HTMLHeadingElement>} {...fadeInUp(boxInView)}>
        <FooterCard>
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", maxWidth: "818px" }}>
                <Typography variant='h2' className='h2 text-global font-weight-400' sx={{ mb: 1.5 }}>{title}</Typography>
                <Typography className='text-gray para-1 font-weight-400'>{description}</Typography>

                <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 5 }}>
                    <Button variant="primary_button" href={button_link}>{button_text}</Button>
                </Box>
            </Box>
        </FooterCard>
    </MotionFutureOfMedicineSectionBox>);
};

export default FutureOfMedicineSection;