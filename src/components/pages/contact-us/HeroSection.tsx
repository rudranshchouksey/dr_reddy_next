import PageHeader from '@/components/common/Headers/PageHeader';
import { Box } from '@mui/material';
import React from 'react';

export type ContactUsHeroSectionProps = {
    title: string;
    sub_headline: string;
};

const ContactUsHeroSection: React.FC<ContactUsHeroSectionProps> = ({ title, sub_headline }) => {
    return (
        <Box className="top-banner-section-style">
            <PageHeader
                header_type="desktop_main_left_aligned"
                containerClass="main-wrp no-padding"
                heroHeading={title}
                subtitle={sub_headline}
            />
        </Box>
    );
};

export default ContactUsHeroSection;
