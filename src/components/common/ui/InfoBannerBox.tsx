/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { ReadMoreButtonProps } from '@/components/common/ui/ReadMoreBtn';
import { getFileTypeFromSrc } from '@/utils/getFileType';
import Button from '../Button/Button';
import { VideoModelDialog } from '../Dialog/Dialog';
import PlayButton from '../Button/PlayButton';
import { useMobileProps } from '@/lib/hooks/getMobileProps';
import { removeBrTags } from '@/utils/paraFuncts';

interface InfoBannerBoxProps extends Partial<ReadMoreButtonProps> {
    imageSrc: string;
    background_video?: string;
    title?: string;
    subTitle?: string;
    desc?: string;
    badgeTitle?: string;
    variant?: 'v1' | 'v2' | 'v3';
    rounded?: boolean;
}

const VariantV1 = ({ imageSrc, background_video, title, subTitle, desc, rounded = true, }: InfoBannerBoxProps) => {
    const type = getFileTypeFromSrc(imageSrc);
    const [open, setOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    return (<>
        <Box className={`our-efforts-box ${rounded ? "" : "border-radius-0"} ${type === "video" ? "video-banner" : ""}`}>
            {type === "image" ? (
                <img src={imageSrc} alt={title} style={{ ...(!rounded && { borderRadius: 0 }), objectPosition: "center right" }} />
            ) : type === "video" ? (
                <video
                    src={imageSrc}
                    playsInline
                    muted
                    autoPlay
                    loop
                >
                    Your browser does not support the video tag.
                </video>
            ) : null}
            <Box className={"our-efforts-text"} maxWidth={{ sm: "100%", lg: "40%" }}>
                {type === "video" && <PlayButton onClick={() => setOpen(true)} containerClass='mobile-play-btn-svg' />}

                {title && <h6 dangerouslySetInnerHTML={{ __html: title }} />}
                {subTitle && <p dangerouslySetInnerHTML={{ __html: isMobile ? removeBrTags(subTitle as string) : subTitle as string }} />}
                <h5 dangerouslySetInnerHTML={{ __html: desc as string }} />
            </Box>

            {type === "video" && (
                <Box onClick={() => setOpen(true)} className="primary-play-button">
                    <PlayButton />
                </Box>
            )}

        </Box>

        <VideoModelDialog open={open} setOpen={setOpen}>
            <iframe
                className='background-video-iframe'
                src={background_video}
                allowFullScreen={true}
                allow="encrypted-media"
            />
        </VideoModelDialog>
    </>);
};

const VariantV2 = ({ imageSrc, title, subTitle, badgeTitle, btnText = "Read More", link }: InfoBannerBoxProps) => {

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const type = getFileTypeFromSrc(imageSrc);
    const mobileTitleLinkProps = useMobileProps({
        className: "text-decoration-none para-1 font-weight-700",
        href: link || "" as string,
        sx: { display: "flex", color: "#FFF", marginBottom: "8px" }
    });

    return (<Box className="social-impact-info">
        {type === "image" ? (
            <img src={imageSrc} alt={title} style={{ objectPosition: "center right" }} />
        ) : type === "video" ? (
            <video
                src={imageSrc}
                playsInline
                muted
                autoPlay
            >
                Your browser does not support the video tag.
            </video>
        ) : <></>}
        <Box className='social-impact-text'>
            <Typography variant="h4">{badgeTitle}</Typography>
            <Box>
                {title && <Typography variant="h6" {...mobileTitleLinkProps}><div dangerouslySetInnerHTML={{ __html: title }} /> {link && (<KeyboardArrowRightIcon />)}</Typography>}
                <Typography className='para-2 text-white font-weight-400' dangerouslySetInnerHTML={{ __html: isMobile ? removeBrTags(subTitle as string) : subTitle as string }} />
                {link && <Button variant="link_cta_bright_purple" href={link} hideOnMobile={true}>{btnText}</Button>}
            </Box>
        </Box>
    </Box>);
};

const InfoBannerBox: React.FC<InfoBannerBoxProps> = ({
    imageSrc,
    background_video,
    title,
    subTitle,
    desc,
    variant,
    badgeTitle,
    rounded = true,
    btnText,
    link,
}) => {

    const props = { imageSrc, background_video, title, subTitle, desc, variant, rounded, badgeTitle, btnText, link };

    switch (variant) {
        case 'v1':
            return <VariantV1 {...props} />;
        case 'v2':
            return <VariantV2 {...props} />;
        default:
            return null;
    }
};

export default InfoBannerBox;
