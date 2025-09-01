import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';
import ReddyTypography from './ReddyTypography';

type TopBannerProps = {
    title: string;
    description: string;
    breadcrumb?: string;
    isContainer?: boolean;
    tag?: string;
    sx?: SxProps<Theme>;
};

const TopBanner = ({ title, description, isContainer = true, sx, tag, breadcrumb }: TopBannerProps) => {
    console.log(breadcrumb);
    
    return (<>
        <Box className='top-banner-section-style' sx={sx}>
            <Box className={`${isContainer ? "main-wrp" : ""}`}>
                {tag && <ReddyTypography color='#6A6A6A' sx={{ mb: "16px" }} variant="Tg">{tag}</ReddyTypography>}
                {breadcrumb && <div className='breadcrumb' dangerouslySetInnerHTML={{__html:breadcrumb}} />}
                <h1 className='h1 text-global font-weight-400' dangerouslySetInnerHTML={{ __html: title }} />
                <p className='para-3 text-gray' dangerouslySetInnerHTML={{ __html: description }} />
            </Box>
        </Box>
    </>);
}

export default TopBanner;