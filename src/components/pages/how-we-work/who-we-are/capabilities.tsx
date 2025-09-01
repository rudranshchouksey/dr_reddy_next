'use client'

import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeBrTags } from "@/utils/paraFuncts";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";

export type CapabilitiesProps = {
    cta: {
        url: string,
        title: string
    }[],
    headline: string;
};

function highlightText(text: string, target: string, color: string): string {
    const highlightedText = text.replace(target, `<span style="color: ${color};">${target}</span>`);
    return highlightedText;
}

const MotionTitleBox = motion(Box);

const Capabilities = ({ headline, cta }: CapabilitiesProps) => {
    const resultText = highlightText(headline, "improve patient outcomes", "#5225B5");
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
    const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);

    return (
        <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)} sx={{ width: isSmallScreen ? "100%" : "971px", mx: "auto", mt: isSmallScreen? "95px" : "150px" }}>
            <ReddyTypography variant="H2" sx={{ textAlign: "center", maxWidth: isSmallScreen ? "90%" : "100%", marginLeft: isSmallScreen ? "5%" : "0" }}>
                {isSmallScreen ? removeBrTags(resultText) : resultText}
            </ReddyTypography>
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                {cta.map((cta, i) => (
                    <Button variant="primary_button" href={cta.url} key={i}>
                        {cta.title}
                    </Button>
                ))}
            </Box>
        </MotionTitleBox>
    );
};

export default Capabilities;
