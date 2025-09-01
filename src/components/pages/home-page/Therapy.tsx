/* eslint-disable @next/next/no-img-element */
"use client"

import { Typography, Box, Grid, Link } from "@mui/material"
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { useIsMobile } from "@/lib/hooks/useMobile";
import { useState } from "react";
import { ChevronRightArrowIcon, DownArrowIcon } from "@/assets/images/svg/icons";
import { useMobileProps } from "@/lib/hooks/getMobileProps";
export interface EffortCardCTA {
    url: string;
    title: string;
}

export interface EffortCardFields {
    title: string;
    subtitle: string; // HTML string
    background_image?: string;
    cta?: EffortCardCTA[];
}

export interface EffortCard {
    type: 'effort_cards';
    fields: EffortCardFields;
}

export type EffortCardList = {
    effort_cards: EffortCard[];
};

const MotionBox = motion(Box);

const fileExtensions = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx"];

function getLinkProps(url?: string) {
    const cleanedUrl = removeInternalPrefix(url || "");
    const isExternal = /^https?:\/\//.test(cleanedUrl) || fileExtensions.some(ext => cleanedUrl.endsWith(ext));

    return {
        href: cleanedUrl,
        target: isExternal ? "_blank" : undefined,
        rel: isExternal ? "noopener noreferrer" : undefined,
    };
}

const TherapyCard: React.FC<{ item: EffortCard; isMobile?: boolean, isLastItem?: boolean, index?: number }> = ({ item, isMobile, isLastItem, index }) => {
    const { title, subtitle, cta } = item.fields;
    const { href, target, rel } = getLinkProps(cta?.[0]?.url);
    const hrefNew = removeInternalPrefix(href as string)
    const linkProps = useMobileProps({
        href: (hrefNew !== '/empty' ? hrefNew : ""),
        target: target as "_blank" | "_self" | "_parent" | "_top",
        rel,
        sx: { display: "flex", flexDirection: "column" },
    });

    return (
        <>
            {hrefNew !== "/empty" ? (
                <Box key={index} className={`therapy-item`} {...(isLastItem ? { style: { borderBottom: "unset" } } : {})} {...linkProps}>
                    <Typography variant="h6" alignItems={"center"}>{title} {href && <ChevronRightArrowIcon style={{ marginBottom :"2px" }} />}</Typography>
                    <Typography component="div" className="therapy-item-p" dangerouslySetInnerHTML={{ __html: subtitle }}></Typography>
                    {!isMobile && <Button variant="link_cta" href={removeInternalPrefix(cta?.[0]?.url as string)} hideOnMobile={true}>{cta?.[0]?.title ?? "Read More"}</Button>}
                </Box>
            ) : (
                <Box key={index} className={`therapy-item`} {...(isLastItem ? { style: { borderBottom: "unset" } } : {})} sx={{ display: "flex", flexDirection: "column" }}>
                    <Typography variant="h6" alignItems={"center"}>{title}</Typography>
                    <Typography component="div" className="therapy-item-p" dangerouslySetInnerHTML={{ __html: subtitle }}></Typography>
                    {!isMobile && <Button variant="link_cta" href={removeInternalPrefix(cta?.[0]?.url as string)} hideOnMobile={true}>{cta?.[0]?.title ?? "Read More"}</Button>}
                </Box>

            )}
        </>
    );
};

export default function Therapy({ effort_cards }: EffortCardList) {

    const { ref, inView } = useInViewOnce(0.1);
    const isMobile = useIsMobile();
    const [showAll, setShowAll] = useState(false);

    const listItems = effort_cards.slice(1); // all items except the first
    const visibleItems = isMobile && !showAll ? listItems.slice(0, 2) : listItems;

    return (
        <Box className="therapy-section" >
            <MotionBox
                ref={ref}
                initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                transition={transition}
                className="therapy-wrp"
            >
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <Box className="therapy-img-section">
                            <Box className="therapy-box-img">
                                <img
                                    src={effort_cards?.[0]?.fields?.background_image}
                                    alt={`${effort_cards?.[0]?.fields?.title}-image`}
                                />
                            </Box>
                            <Box className="therapy-img-text">
                                {isMobile ? (
                                    <Link href={removeInternalPrefix(effort_cards?.[0]?.fields?.cta?.[0]?.url as string)}>
                                        <Typography variant="h6">{effort_cards?.[0]?.fields?.title} <ChevronRightArrowIcon style={{ marginBottom :"2px" }} fillColor="#fff" /></Typography>
                                    </Link>
                                ) : (

                                    <Typography variant="h6">{effort_cards?.[0]?.fields?.title} <ChevronRightArrowIcon style={{ marginBottom :"2px" }} fillColor="#fff" /></Typography>
                                )}
                                <Typography component="div" className="therapy-text-p" dangerouslySetInnerHTML={{ __html: effort_cards?.[0]?.fields?.subtitle }}></Typography>
                                <Button variant="link_cta_bright_purple" mode="dark" href={removeInternalPrefix(effort_cards?.[0]?.fields?.cta?.[0]?.url as string)} hideOnMobile={true}>{effort_cards?.[0]?.fields?.cta?.[0]?.title}</Button>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <Box className="therapy-list">
                            {visibleItems?.map((item, index) => (
                                <TherapyCard
                                    key={index}
                                    item={item}
                                    isMobile={isMobile}
                                    isLastItem={index === visibleItems.length - 1}
                                />
                            ))}
                        </Box>

                        {(isMobile && (listItems?.length > 2) && !showAll) && (
                            <Box className="lern-more-btn">
                                <Button
                                    variant="primary_button"
                                    onClick={() => setShowAll(prev => !prev)}
                                    endIcon={<DownArrowIcon />}
                                    showOnMobile
                                >
                                    {showAll ? "Show Less" : "Show All"}
                                </Button>
                            </Box>
                        )}
                    </Grid>
                </Grid>
            </MotionBox>
        </Box>
    )
}