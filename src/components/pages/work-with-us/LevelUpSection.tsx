/* eslint-disable @next/next/no-img-element */
"use client";

import { Box, useMediaQuery, useTheme } from "@mui/material";
import React, { useState } from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import ImageCard from "@/components/common/cards/ImageCard";
import ReddyAccordion from "@/components/common/accordion";
import Link from "next/link";
import Button from "@/components/common/Button/Button";
import rightButton from "@/assets/images/right-angle-arrow.svg";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";

export interface CTA {
	url: string;
	title: string;
}

export interface LevelUpItem {
	type: "lu_items";
	fields: {
		title: string;
		description: string;
		image: string;
		identifier: string;
	};
}

export interface levelUpProps {
	headline: string;
	cta: CTA[];
	lu_items: LevelUpItem[];
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const LevelUpSection = ({ headline, cta, lu_items }: levelUpProps) => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
	const [expanded, setExpanded] = useState<number[]>([]);
	const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
	const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

	return (
		<Box sx={{ mb: { xs: "95px", lg: "150px" }, maxWidth: "1920px", mx: "auto", mt: "0px", paddingX: isSmallScreen ? "16px" : "40px" }}>
			<MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)} sx={{ marginBottom: "32px", display: "flex", alignItems: isSmallScreen ? "flex-start" : "center", justifyContent: "space-between" }}>
				<ReddyTypography variant="H2">
					{headline}
				</ReddyTypography>
				{isSmallScreen ? (
					<Link href={removeInternalPrefix(cta[0].url as string)}>
						<img src={rightButton.src} alt="view all" height="32" width="32" />
					</Link>
				) : (
					<Button variant="primary_button" href={removeInternalPrefix(cta[0].url as string)}>{cta[0].title}</Button>
				)}
			</MotionTitleBox>

			<MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
				{isSmallScreen ? (
					lu_items.map((item, index) => {
						const isItemExpanded = expanded.includes(index);
						const id = `level-up-accordion-${index}`;
						return (
							<Box className="level_up_cards" key={index}>
								<ReddyAccordion
									key={index}
									expandIcon={isItemExpanded ? <RemoveIcon fillColor="#6A6A6A" /> : <AddIcon fillColor="#6A6A6A" />}
									title={item.fields.title}
									index={index}
									expanded={isItemExpanded}
									id={id}
									onChange={() => {

										setExpanded((prev) => {
											const isItemAlreadyExpanded = prev.includes(index);

											if (isItemAlreadyExpanded) {
												return prev.filter((i) => i !== index);
											}

											return [...prev, index];
										});
									}}
									direction="down"
								>
									<ImageCard
										imageSrc={item.fields.image}
										description={item.fields.description}
										key={index}
									/>
								</ReddyAccordion>
							</Box>
						);
					})
				) : (
					<Box
						sx={{
							display: "flex",
							justifyContent: "space-between",
							gap: "32px",
							flexDirection: "row",
						}}
						className="level_up_cards"
					>
						{lu_items.map((item, i) => {
							return (
								<ImageCard
									imageSrc={item.fields.image}
									title={item.fields.title}
									description={item.fields.description}
									key={i}
								/>
							);
						})}
					</Box>
				)}
			</MotionDescBox>
		</Box>
	);
};

export default LevelUpSection;
