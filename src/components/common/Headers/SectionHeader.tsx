"use client";

import React from 'react'
import { Box } from '@mui/material';
import Button from '@/components/common/Button/Button';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import "@/assets/styles/headers-style.scss";

type SectionHeaderProps = {
    containerClass?: string;
    titleBoxClass?: string;
    title: string;
    description?: string;
    titleClass?: string;
    descriptionClass?: string;
    buttonBoxClass?: string;
    buttonText?: string;
    buttonLink?: string;
    openInNewTab?: boolean;
};

const SectionHeader: React.FC<SectionHeaderProps> = ({
    containerClass = "",
    titleBoxClass = "",
    title,
    titleClass = "",
    description,
    descriptionClass = "",
    buttonBoxClass = "",
    buttonText,
    buttonLink,
    openInNewTab = false
}) => {
    return (<>
        <Box className={`desktop-section-headers ${containerClass}`}>
            <Box className={`title-box ${titleBoxClass}`}>
                <Box className="title-wrapper">
                    <h2 className={`h2 text-global font-weight-400 ${titleClass}`} dangerouslySetInnerHTML={{ __html: title as string }} />
                    <KeyboardArrowRightIcon  className='title-wrapper-icon' />
                </Box>
                {description ? <p className={`para-3 text-gray font-weight-400 ${descriptionClass}`} dangerouslySetInnerHTML={{ __html: description }} /> : null}
            </Box>

            <Box className={`button-box ${buttonBoxClass}`}>
                <Button
                    variant='primary_button'
                    href={buttonLink}
                    openInNewTab={openInNewTab}
                >
                    {buttonText}
                </Button>
            </Box>
        </Box>
    </>);
}

export default SectionHeader;