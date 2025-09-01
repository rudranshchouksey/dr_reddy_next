import PageHeader from '@/components/common/Headers/PageHeader';
import { Box } from '@mui/material';
import React from 'react';

export type InvestorsHeroSectionProps = {
    title: string;
    sub_headline: string;
};

const InvestorsHeroSection: React.FC<InvestorsHeroSectionProps> = ({ title, sub_headline }) => {
    return (
        <Box className="top-banner-section-style">
            <PageHeader
                header_type="desktop_investors"
                containerClass="main-wrp"
                heroHeading={title}
                title={sub_headline}
            />
        </Box>
    );
};

export default InvestorsHeroSection;
