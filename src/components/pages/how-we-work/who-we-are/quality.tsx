'use client';

import ReddyTypography from "@/components/common/ReddyTypography";
import InfoBannerBox from "@/components/common/ui/InfoBannerBox";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeBrTags } from "@/utils/paraFuncts";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";


export type QualityProps = {
	background_video: string;
	description: string;
	headline: string;
	video: string;
	video_author_info: string;
	video_lead_text: string;
	video_title_text: string;
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

function Quality({
	headline,
	description,
	background_video,
	video,
	video_title_text,
	video_lead_text,
	video_author_info,
}: QualityProps) {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
	const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
	const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

	return (
		<div className="main-wrp" style={{
			paddingInline: isSmallScreen ? "0" : "40px", maxWidth: "100%",
			marginInline: "auto",
		}}>
			<Box sx={{ flexDirection: isSmallScreen ? "column" : "row", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
				<MotionTitleBox
					ref={titleBoxRef}
					{...fadeInUp(titleBoxInView)}
					sx={{
						width: isSmallScreen ? "100%" : "36%",
						padding: isSmallScreen ? "16px" : "0"
					}}
				>
					<ReddyTypography color="var(--neutral-100)" variant="H2" sx={{ mb: { xs: 1, lg: 2 } }}>{headline}</ReddyTypography>
					<ReddyTypography color="var(--neutral-200)" variant="B2">{isSmallScreen ? removeBrTags(description) : description}{}</ReddyTypography>
				</MotionTitleBox>
				<MotionDescBox
					ref={descBoxRef}
					{...fadeInUp(descBoxInView)}
					className="banner-info-with-full"
					sx={{
						width: isSmallScreen ? "100%" : "54%",
						position: "relative"
					}}
				>
					<InfoBannerBox
						title={video_title_text}
						subTitle={video_lead_text}
						desc={video_author_info}
						imageSrc={video as string}
						background_video={background_video}
						variant="v1"
						rounded={!isSmallScreen}
					/>
				</MotionDescBox>
			</Box>
		</div >
	);
}

export default Quality;