"use client";

import React from 'react';
import { Box } from '@mui/material';
import "@/assets/styles/headers-style.scss";

type PageHeaderType =
    | "desktop_main_left_aligned"
    | "desktop_inner"
    | "desktop_main_center_aligned"
    | "desktop_investors";

type PageHeaderProps = {
    header_type?: PageHeaderType;
    containerClass?: string;
    title?: string;
    heroHeading: string;
    subtitle?: string;
};

const PageHeader: React.FC<PageHeaderProps> = ({
    header_type = "desktop_main_center_aligned",
    containerClass = "",
    title,
    heroHeading,
    subtitle,
}) => {

    const renderHeaderContent = () => {
        switch (header_type) {
            case "desktop_main_left_aligned":
                return (
                    <Box className={`desktop-page-headers ${containerClass}`}>
                        <Box className="desktop-page-title-box left-aligned">
                            <span className="para-4 text-gray font-weight-400" dangerouslySetInnerHTML={{ __html: title as string }} />
                            <h1 className="h1 text-global font-weight-400" dangerouslySetInnerHTML={{ __html: heroHeading }} />
                            <p className="para-3 text-gray font-weight-400" dangerouslySetInnerHTML={{ __html: subtitle as string }} />
                        </Box>
                    </Box>
                );

            case "desktop_inner":
                return (
                    <Box className={`desktop-page-headers ${containerClass}`}>
                        <Box className="desktop-page-title-box inner-header">
                            <span className="para-4 text-gray font-weight-400" dangerouslySetInnerHTML={{ __html: title as string }} />
                            <h2 className="h2 text-global font-weight-400" dangerouslySetInnerHTML={{ __html: heroHeading }} />
                            <p className="para-3 text-gray font-weight-400" dangerouslySetInnerHTML={{ __html: subtitle as string }} />
                        </Box>
                    </Box>
                );

            case "desktop_main_center_aligned":
                return (
                    <Box className={`desktop-page-headers ${containerClass}`}>
                        <Box className="desktop-page-title-box center-aligned">
                            <h1 className="h1 text-global font-weight-400" dangerouslySetInnerHTML={{ __html: heroHeading }} />
                        </Box>
                    </Box>
                );

            case "desktop_investors":
                return (
                    <Box className={`desktop-page-headers ${containerClass}`}>
                        <Box className="desktop-page-title-box investor-header">
                            <span className="para-4 text-gray font-weight-400" dangerouslySetInnerHTML={{ __html: title as string }} />
                            <h3 className="h3 text-global font-weight-400" dangerouslySetInnerHTML={{ __html: heroHeading }} />
                        </Box>
                    </Box>
                );

            default:
                return null;
        }
    };

    return renderHeaderContent();
};

export default PageHeader;