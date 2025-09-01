import React from 'react';
import { Button } from '@mui/material';
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Link from 'next/link';

export type ReadMoreButtonProps = {
    btnText: string | React.ReactNode;
    btnClassName?: string;
    link?: string;
    style?: React.CSSProperties;
    openInNewTab?: boolean;
    icon?: React.ReactNode;
    usePageTitleOnMobile?: boolean;
    pageTitle?: string;
}


const ReadMoreButton = ({ btnText, btnClassName, link, style = {}, openInNewTab = false, icon = <ArrowForwardIcon />, usePageTitleOnMobile, pageTitle }: ReadMoreButtonProps) => {
    const buttonContent = (
        <Button disableRipple className={`new-read-more-btn-style ${btnClassName}`} style={style}>
            {usePageTitleOnMobile ? pageTitle ?? btnText : btnText} {icon}
        </Button>
    );

    return link ? (
        <Link href={link} {...(openInNewTab && { target: "_blank" })} style={{ textDecoration: "none" }}>
            {buttonContent}
        </Link>
    ) : (
        buttonContent
    );
};

export default ReadMoreButton;
