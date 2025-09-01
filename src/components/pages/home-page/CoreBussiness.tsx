/* eslint-disable @next/next/no-img-element */
"use client";

import { Typography, Box, Grid, useMediaQuery, useTheme } from "@mui/material";
import RiveAnimation from "@/components/common/RiveAnimation";
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import Link from "next/link";
import { getRivUrlByIndex } from "@/lib/constants/riveAnimations";

const MotionBox = motion(Box);
const MotionTitle = motion(Typography);

type CallToAction = {
    url: string;
    title: string;
};

type CoreBusinessColumn = {
    type: "start_column";
    fields: {
        heading: string;
        cta: CallToAction[];
        riv_file_url: string;
    };
};

export type CoreBusinessSection = {
    background_image: string;
    columns: CoreBusinessColumn[];
    cta: CallToAction[];
    headline: string;
    subtitle: string;
};

export default function CoreBussiness({ background_image, headline, subtitle, cta, columns }: CoreBusinessSection) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref: imageRef, inView: imageInView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);

    return (
        <div className="main-wrp">
            <Box className="core-bussinees-section">
                <Box className="core-section">
                    <Box className="core-section">
                        <Grid container spacing={2} className="core-section-row">
                            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                                <Box className="core-box">
                                    <MotionTitle
                                        ref={titleRef}
                                        initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                                        animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                                        transition={transition}
                                        className="title"
                                        variant="h2"
                                    >
                                        <div dangerouslySetInnerHTML={{ __html: headline }} />
                                    </MotionTitle>
                                    <MotionBox
                                        ref={ref}
                                        initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                                        animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                                        transition={transition}
                                    >
                                        <Typography dangerouslySetInnerHTML={{ __html: subtitle }} />
                                        {!isMobile && (

                                            <Box className="core-value">
                                                {columns.map((ele, index) => (
                                                    <Box key={index} id={`riveAnimationCard${index}`} className="core-value-name text-decoration-none" component={Link} href={removeInternalPrefix(ele.fields?.cta?.[0]?.url ?? "")}>
                                                        <RiveAnimation
                                                            src={getRivUrlByIndex(index)}
                                                            parentElementStyle={{ height: 32, width: 32 }}
                                                            triggerId={`riveAnimationCard${index}`}
                                                            playMode="hoverById"
                                                        />
                                                        <Typography className="para-3 text-secondary font-weight-400" variant="body1">{ele?.fields?.heading ?? ele.fields?.cta?.[0]?.title}</Typography>
                                                    </Box>
                                                ))}
                                            </Box>
                                        )}
                                        {isMobile && (
                                            <Box>
                                                <Box className="core-value">
                                                    {columns.map((ele, index) => (
                                                        (typeof (ele?.fields?.heading ?? ele.fields?.cta?.[0]?.title) === 'string' && (ele?.fields?.heading ?? ele.fields?.cta?.[0]?.title).trim().split(/\s+/).length <= 1) && (
                                                            <Box key={index} id={`riveAnimationCard${index}`} className="core-value-name text-decoration-none" component={Link} href={removeInternalPrefix(ele.fields?.cta?.[0]?.url ?? "")}>
                                                                <RiveAnimation
                                                                    src={getRivUrlByIndex(index)}
                                                                    parentElementStyle={{ height: 32, width: 32 }}
                                                                    triggerId={`riveAnimationCard${index}`}
                                                                    playMode="hoverById"
                                                                />
                                                                <Typography className="para-3 text-secondary font-weight-400" variant="body1">{ele?.fields?.heading ?? ele.fields?.cta?.[0]?.title}</Typography>
                                                            </Box>
                                                        )
                                                    ))}
                                                    {columns.map((ele, index) => (
                                                        (typeof (ele?.fields?.heading ?? ele.fields?.cta?.[0]?.title) === 'string' && (ele?.fields?.heading ?? ele.fields?.cta?.[0]?.title).trim().split(/\s+/).length > 1) && (
                                                            <Box key={index} id={`riveAnimationCard${index}`} className="core-value-name text-decoration-none" component={Link} href={removeInternalPrefix(ele.fields?.cta?.[0]?.url ?? "")}>
                                                                <RiveAnimation
                                                                    src={getRivUrlByIndex(index)}
                                                                    parentElementStyle={{ height: 32, width: 32 }}
                                                                    triggerId={`riveAnimationCard${index}`}
                                                                    playMode="hoverById"
                                                                />
                                                                <Typography className="para-3 text-secondary font-weight-400" variant="body1">
                                                                    <span dangerouslySetInnerHTML={{ __html: (ele?.fields?.heading ?? ele.fields?.cta?.[0]?.title).replace(' ', '<br />') }} />
                                                                </Typography>
                                                            </Box>
                                                        )
                                                    ))}
                                                </Box>
                                            </Box>
                                        )}
                                        <Box className="lern-more-btn">
                                            <Button variant="primary_button" href={removeInternalPrefix(cta?.[0]?.url)}>{cta?.[0].title ?? "Learn More"}</Button>
                                        </Box>
                                    </MotionBox>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                                <MotionBox
                                    ref={imageRef}
                                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                                    animate={imageInView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                                    transition={transition}
                                    className="core-rimg"
                                >
                                    <Box className="affordable-box-img">
                                        <img src={background_image} alt="My photo" />
                                    </Box>
                                </MotionBox>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
            </Box>
        </div>
    );
}
