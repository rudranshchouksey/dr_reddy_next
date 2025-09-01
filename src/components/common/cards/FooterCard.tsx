'use client'

import React from "react";
import {
    Box,
    // Stack, 
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
// import ReddyTypography from "../ReddyTypography";
import Button from '@/components/common/Button/Button'
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import FooterBannerCard from '@/components/common/Headers/FooterCard';
import { removeInternalPrefix } from "@/utils/normalizeUrls";

export interface FooterCardProps {
    ctas: {
        url: string;
        title: string;
    }[];
    headline: string;
    description: string;
    backgroundColor?: string;
}

const MotionBox = motion(Box);

const FooterCard: React.FC<FooterCardProps> = ({
    headline,
    description,
    ctas,
    // backgroundColor = "var(--surface-300)",
}) => {
    const { ref, inView } = useInViewOnce(0.1);
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

    return (
        <MotionBox
            ref={ref}
            {...fadeInUp(inView)}
        // sx={{
        //     width: "100%",
        //     bgcolor: backgroundColor,
        //     py: { xs: 8, md: 10 },
        //     textAlign: "center",
        //     // height: "384px",
        // }}
        >
            {/* <Box sx={{
                maxWidth: 720,
                mx: "auto",
                textAlign: "center",
            }}>
                <ReddyTypography sx={{ mb: 1, color: "var(--neutral-100)", fontWeight: 400 }} variant="H2">
                    {headline}
                </ReddyTypography>
                <ReddyTypography sx={{ mb: 5, color: "var(--neutral-200)" }} variant="B1">
                    {description}
                </ReddyTypography>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={{ xs: 3, sm: 5 }}
                    justifyContent="center"
                    alignItems="center"
                    gap={{ xs: "20px", sm: "40px" }}
                >
                    {ctas.map((cta, i) =>
                        i === 0 ? (
                            <Button variant="primary_button" href={cta.url} key={i}>
                                {cta.title}
                            </Button>
                        ) : (
                            <Button variant="link_cta" href={cta.url} key={i}>
                                {cta.title}
                            </Button>
                        )
                    )}
                </Stack>
            </Box> */}

            <FooterBannerCard>
                <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
                    <Typography variant='h2' className='h2 text-global font-weight-400' sx={{ mb: 1.5 }} dangerouslySetInnerHTML={{ __html: headline }} />
                    <Typography className='text-gray para-1 font-weight-400' dangerouslySetInnerHTML={{ __html: description }} />

                    <Box sx={{ display: "flex", justifyContent: "center", gap: isSmallScreen ? 4 : 2, mt: 5, alignItems: "center", flexDirection: isSmallScreen ? "column" : "row" }}>
                        {ctas.map((cta, i) =>
                            i === 0 ? (
                                <Button variant="primary_button" href={removeInternalPrefix(cta.url)} key={i}>
                                    {cta.title}
                                </Button>
                            ) : (
                                <Button variant="link_cta" href={removeInternalPrefix(cta.url)} key={i}>
                                    {cta.title}
                                </Button>
                            )
                        )}
                    </Box>
                </Box>
            </FooterBannerCard>
        </MotionBox>
    );
};

export default FooterCard;
