import React from 'react';
import { Button } from '@mui/material';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import Link from 'next/link';

export type IconTextButtonProps = {
    btnText: string | React.ReactNode;
    link?: string;
    style?: React.CSSProperties;
    openInNewTab?: boolean;
    icon?: React.ReactNode;
};

const IconTextButton = ({ btnText, link, style = {}, openInNewTab = false, icon = <PlayCircleOutlineIcon /> }: IconTextButtonProps) => {
    const buttonContent = (
        <Button disableRipple className='new-read-more-btn-style' style={style}>
             {icon} {btnText}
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

export default IconTextButton;
