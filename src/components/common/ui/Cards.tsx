/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { Typography, Box } from "@mui/material";
import { ReadMoreButtonProps } from "@/components/common/ui/ReadMoreBtn";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from "next/link";
import Button from "@/components/common/Button/Button";
import { LinkTarget, useMobileProps } from "@/lib/hooks/getMobileProps";
import { getFileLinkProps, isNonEmptyObject } from "@/utils/normalizeUrls";
import ReddyTypography from "../ReddyTypography";
import { ChevronRightArrowIcon } from "@/assets/images/svg/icons";

interface CardProps extends Partial<ReadMoreButtonProps> {
    imageSrc?: string;
    title?: string;
    subTitle?: string;
    description?: string;
    showReadMoreBtn?: boolean;
    badgeText?: string;
    variant?: "v1" | "v2" | "v3" | "v4" | "v5" | "v6" | "banner_card";
    link?: string;
    height?: string;
    unsetBorderBottom?: boolean;
}

const VariantV1 = ({ imageSrc, title, description, showReadMoreBtn, btnText = "Read More", link, unsetBorderBottom }: CardProps) => {

    const mobileTitleLinkProps = useMobileProps({
        className: "text-decoration-none text-primary font-weight-700",
        sx: { display: "flex", flexDirection: "row", alignItems: "center", marginBottom: "10px" },
        href: getFileLinkProps(link as string).href,
        target: getFileLinkProps(link as string).target as LinkTarget,
        rel: getFileLinkProps(link as string).rel,
    });

    return (
        <Box className="product-box-img-wrp">
            <Box className="product-box-img">
                {imageSrc && (
                    <img src={imageSrc as string} alt={title as string} width={300} height={200} />
                )}
            </Box>
            <Box className="helping-box" {...(unsetBorderBottom ? { style: { borderBottom: "unset" } } : {})}>
                <Box className="helping-box-text">
                    <Typography variant="h6" {...mobileTitleLinkProps}>{title} {link && <ChevronRightArrowIcon style={{ marginBottom: "2px" }} />}</Typography>
                    <Typography>{description}</Typography>
                    {showReadMoreBtn ? <Button variant="link_cta" href={link} hideOnMobile={true}>{btnText}</Button> : null}
                </Box>
            </Box>
        </Box>
    );
};

const VariantV2 = ({ imageSrc, title, description, showReadMoreBtn, btnText = "Read More", link }: CardProps) => {

    const mobileTitleLinkProps = useMobileProps({
        className: "text-decoration-none partner-logo-box",
        href: link ?? "",
    });

    return (
        <Box className={`${isNonEmptyObject(mobileTitleLinkProps) ? "" : "partner-logo-box"}`} {...mobileTitleLinkProps}>
            {imageSrc && (
                <Box className="partner-logo-box-img">
                    <img src={imageSrc} alt="My photo" />
                </Box>
            )}
            <Box className="partner-logo-box-text">
                {/* <Typography>{title}</Typography>
                <Typography>{description}</Typography> */}

                <Typography variant="h4" className="h4 text-global font-weight-700" sx={{ mb: 1 }} dangerouslySetInnerHTML={{ __html: title as string }} />
                <Typography className="para-2 text-secondary font-weight-400" sx={{ mb: "0px !important" }} dangerouslySetInnerHTML={{ __html: description as string }} />
                {showReadMoreBtn ? <Button variant="link_cta" href={link}>{btnText}</Button> : null}
            </Box>
        </Box>
    );
};

const VariantV3 = ({ badgeText, title, description, btnText = "Read More", link, imageSrc }: CardProps) => (
    <Box className="social-impact-box">
        {/* <Typography variant="h3" className="para-4">{badgeText}</Typography> */}

        <Box sx={{ width: "100%", height: "auto", position: "relative", borderRadius: 2, overflow: "hidden" }}>
            <Typography variant="h3" className="para-4" sx={{ position: "absolute", top: 16, left: 16 }}>{badgeText}</Typography>
            <img
                src={imageSrc}
                alt={`${title} image`}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
        </Box>

        <Box className='social-mob'>
            <h6 className="para-1 font-weight-700" dangerouslySetInnerHTML={{ __html: title as string }} />
            {link && (<ArrowForwardIcon />)}
        </Box>
        <Typography className="para-2 text-global font-weight-400" dangerouslySetInnerHTML={{ __html: description as string }} />
        {link && <Button variant="link_cta" href={link} hideOnMobile={true}>{btnText}</Button>}
    </Box>
);

const VariantV4 = ({ imageSrc, title, subTitle, description, height }: CardProps) => (
    <Box className='content-hub-box-shadow'>
        {imageSrc && (
            <Box className='content-hub-img'>
                <img src={imageSrc} alt={title} width="100%" height={height} style={{ borderTopRightRadius: '8px', borderTopLeftRadius: "8px", objectFit: "cover" }} />
            </Box>
        )}
        <Box className='slider-item-text' sx={{ padding: "16px", minHeight: "110px" }}>
            <ReddyTypography variant="Tg" color="var(--neutral-200)" sx={{ mb: "12px", fontFamily: "DRL Circular Book !important" }}>{title}</ReddyTypography>
            <ReddyTypography variant="B2" color="var(--neutral-100)" fontWeight={700}>{subTitle}</ReddyTypography>
            <ReddyTypography variant="B3" color="var(--neutral-100)" fontWeight={400}>{description}</ReddyTypography>
        </Box>
    </Box>
);

const VariantV5 = ({ imageSrc, title, subTitle, link, btnText }: CardProps) => {

    const mobileTitleLinkProps = useMobileProps({
        className: "mobile-link-array",
        href: link ?? "",
        target: "_blank",
        sx: { display: "initial !important" }
    });

    return (<Box className='press-release-card'>
        {imageSrc && (
            <Box className='press-release-img'>
                <img
                    src={imageSrc as string}
                    alt={`press-realease-image`}
                />
            </Box>
        )}
        <Box {...mobileTitleLinkProps}>
            <Typography component='span' className='para-4 text-gray' sx={{ mt: { xs: 0, lg: 1.5 } }}>{title}</Typography>
            <Box className='press-release-read-more' sx={isNonEmptyObject(mobileTitleLinkProps) ? { gap: 1 } : {}}>
                <Typography className='para-1 text-global' style={{ maxWidth: "850px" }}>{subTitle}</Typography>
                <ArrowForwardIcon className="mobile-link-array text-global" />
            </Box>
            {isNonEmptyObject(mobileTitleLinkProps) ? <></> : <Button variant="link_cta" href={link} openInNewTab>{btnText}</Button>}
        </Box>
    </Box>);
};

const VariantV6 = ({ title, subTitle, link }: CardProps) => (
    <Box className='media-release-card'>
        <Link className="mobile-link-array" href={link as string} target="_blank">
            <Box>
                <Typography component='span' className='para-4 text-gray'>{title}</Typography>
                <Box className='media-read-more'>
                    <Typography className='para-1 text-global' style={{ maxWidth: "850px" }}>{subTitle}</Typography>
                    <ArrowForwardIcon />
                </Box>
            </Box>
        </Link>
    </Box>
);

const BannerCard = ({ title, subTitle, btnText, link }: CardProps) => (
    <Box className="main-wrp our-businesses-section">
        <Box className="our-businesses-box">
            <Box className="our-businesses-inner-text-box" sx={{ maxWidth: "884px" }}>
                <h3 className='h3 text-global font-weight-400' dangerouslySetInnerHTML={{ __html: title as string }} />
                <p className='para-2 text-gray font-weight-400' dangerouslySetInnerHTML={{ __html: subTitle as string }} style={{ lineHeight: "1.6rem" }} />
            </Box>
            <Box className="our-businesses-inner-button-box">
                <Box className='lern-more-btn slider-btn-desktop'>
                    <Button variant="primary_button" href={link}>{btnText}</Button>
                </Box>
            </Box>
        </Box>
    </Box>
);


const CardComponent: React.FC<CardProps> = (props) => {
    const { variant } = props;

    switch (variant) {
        case "v1":
            return <VariantV1 {...props} />;
        case "v2":
            return <VariantV2 {...props} />;
        case "v3":
            return <VariantV3 {...props} />;
        case "v4":
            return <VariantV4 {...props} />;
        case "v5":
            return <VariantV5 {...props} />;
        case "v6":
            return <VariantV6 {...props} />;
        case "banner_card":
            return <BannerCard {...props} />;
        default:
            return null;
    }
};

export default CardComponent;
