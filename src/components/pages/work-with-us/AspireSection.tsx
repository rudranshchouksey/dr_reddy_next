/* eslint-disable @next/next/no-img-element */
"use client";

import React, {
	// useRef, 
	useState
} from "react";
import { Box, useTheme, useMediaQuery, Grid } from "@mui/material";
// import ReddyCarousel from "@/components/common/Carousel";
import ReddyTypography from "@/components/common/ReddyTypography";
import ReddyAccordion from "@/components/common/accordion";
// import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";

export interface AspireCard {
	type: "aspire_cards";
	fields: {
		title: string;
		description: string;
		highlightedtext: string;
		identifier: string;
	};
}

export interface AspireSectionProps {
	headline: string;
	sub_headline: string;
	aspire_cards: AspireCard[];
	image: string;
	sub_section_image: string;
}

function highlightText(title: string, highlight: string) {
	const parts = title.split(highlight);
	return (
		<>
			{parts[0]}
			<span style={{ color: "#5225B5", fontWeight: 700 }}>{highlight}</span>
			{parts[1]}
		</>
	);
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const AspireSection = ({ aspire_cards, image, sub_section_image }: AspireSectionProps) => {
	// const prevRef = useRef<HTMLButtonElement>(null);
	// const nextRef = useRef<HTMLButtonElement>(null);
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
	const [expanded, setExpanded] = useState<number[]>([]);

	const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
	const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

	const renderSlides = () =>
		aspire_cards.map((item, i) => (
			<Grid key={i} size={{ xs: 12, sm: 4, md: 4, lg: 4 }}>
				<Box
					sx={{
						textAlign: "left",
						backgroundColor: "var(--surface-100)",
						boxShadow: "0px 2px 24px 0px #00000029",
						padding: "16px",
						borderRadius: "8px",
						height: "219px",
					}}
				>
					<ReddyTypography sx={{ mb: "12px" }} variant="B1" color="var(--neutral-100) !important">
						{highlightText(item.fields.title, item.fields.highlightedtext)}
					</ReddyTypography>
					<ReddyTypography variant="B2" sx={{ color: "var(--neutral-200) !important", "& > *": { color: "var(--neutral-200) !important" } }}>
						{item.fields.description}
					</ReddyTypography>
				</Box>
			</Grid>
		));

	return (
		<Box sx={{ maxWidth: "1920px", mx: "auto", mb: { xs: "95px", lg: "150px" } }}>
			<Box
				sx={{
					textAlign: "center",
					paddingBottom: "40px",
					position: "relative",
					overflowX: "hidden",
					overflowY: "hidden",
				}}
			>
				<MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)} sx={{ display: "flex", justifyContent: "center", px: { xs: "0px", lg: "27px" }, pb: { xs: "10px", lg: "26px" } }}>
					<Box sx={{ width: "100%", height: { xs: "auto", lg: "310px" } }}>
						<img
							src={isMobile ? sub_section_image : image}
							alt={`aspire image`}
							style={{ width: "100%", height: "100%", objectFit: "contain" }}
						/>
					</Box>
				</MotionTitleBox>

				<MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
					{isMobile ? (
						<Box className="AspireSectionAccordion">
							{aspire_cards.map((item, index) => {
								const isItemExpanded = expanded.includes(index);

								const titleText = highlightText(
									item.fields.title,
									item.fields.highlightedtext
								);
								return (
									<ReddyAccordion
										index={index}
										title={titleText}
										key={index}
										expandIcon={
											isItemExpanded ? (
												<RemoveIcon
													fillColor="#6A6A6A"
													height={26}
													width={26}
												/>
											) : (
												<AddIcon fillColor="#6A6A6A" height={26} width={26} />
											)
										}
										expanded={isItemExpanded}
										onChange={() =>
											setExpanded((prev) =>
												isItemExpanded
													? prev.filter((i) => i !== index)
													: [...prev, index]
											)
										}
										direction="down"
										style={{
											".MuiAccordionSummary-content > h4": {
												fontWeight: "400 !important",
												color: "var(--neutral-100) !important"
											}
										}}
									>
										<Box>
											<ReddyTypography variant="B2" sx={{ color: "var(--neutral-200) !important", "& > *": { color: "var(--neutral-200) !important" } }}>
												{item.fields.description}
											</ReddyTypography>
										</Box>
									</ReddyAccordion>
								);
							})}
						</Box>
					) : (
						<Box sx={{ display: "flex", justifyContent: "center" }}>
							<Grid container spacing={2} maxWidth={{ xs: "100%", lg: "80%", mx: "auto" }}>
								{renderSlides()}
							</Grid>
						</Box>
					)}
				</MotionDescBox>
			</Box>
		</Box>
	);
};

export default AspireSection;
