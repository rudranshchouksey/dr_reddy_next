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
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { removeBrTags } from "@/utils/paraFuncts";
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";

export type EmpoweringPatientsProps = {
	headline: string;
	cta: {
		url: string;
		title: string;
	}[];
	ep_items: {
		fields: {
			cta: {
				url: string;
				title: string;
			}[];
			image: string;
			title: string;
			description: string;
		};
	}[];
};

function highlightText(text: string, target: string, color: string): string {
	const highlightedText = text.replace(
		target,
		`<br/><span style="color: ${color};">${target}</span>`
	);
	return highlightedText;
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const EmpoweringPatients = ({
	headline,
	cta,
	ep_items,
}: EmpoweringPatientsProps) => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
	const [expanded, setExpanded] = useState<number[]>([]);

	const resultText = highlightText(headline, "dedicated programs", "#5225B5");
	const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
	const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

	return (
		<Box
			sx={{
				maxWidth: "1920px",
				mx: "auto",
				my: isSmallScreen ? "95px" : "150px",
				paddingX: isSmallScreen ? "16px" : "40px",
			}}
		>
			<MotionTitleBox
				ref={titleBoxRef}
				{...fadeInUp(titleBoxInView)}
				sx={{
					marginBottom: "32px",
					display: "flex",
					alignItems: isSmallScreen ? "flex-start" : "start",
					justifyContent: "space-between",
				}}
			>
				<ReddyTypography variant="H2">
					{removeBrTags(resultText)}
				</ReddyTypography>
				{isSmallScreen
					? cta.map((item, i) => (
						<Link href={removeInternalPrefix(item.url)} key={i}>
							<img
								src={rightButton.src}
								alt="view all"
								height="32"
								width="32"
							/>
						</Link>
					))
					: cta.map((item, i) => (
						<Button
							key={i}
							variant="primary_button"
							href={removeInternalPrefix(item.url)}
						>
							{item.title}
						</Button>
					))}
			</MotionTitleBox>

			<MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
				{isSmallScreen ? (
					ep_items.map((item, index) => {
						const isItemExpanded = expanded.includes(index);
						const id = `ep-accordion-${index}`;
						return (
							<ReddyAccordion
								key={index}
								expandIcon={isItemExpanded ? <RemoveIcon fillColor="#6A6A6A" /> : <AddIcon fillColor="#6A6A6A" />}
								title={item.fields.title}
								index={index}
								expanded={isItemExpanded}
								id={id}
								onChange={() => {
									// const headerHeight = 80;
									// const scrollOffset = window.innerHeight - headerHeight;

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
						);
					})
				) : (
					<Box sx={{ display: "flex", gap: "32px", flexDirection: "row" }}>
						{ep_items.map((item, i) => {
							return (
								<ImageCard
									imageSrc={item.fields.image}
									title={item.fields.title}
									btnUrl={""}
									btnText={item.fields.cta[0].title}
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

export default EmpoweringPatients;