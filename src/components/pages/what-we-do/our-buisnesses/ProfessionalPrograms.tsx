/* eslint-disable @next/next/no-img-element */
"use client";

import { Box, useMediaQuery, useTheme } from "@mui/material";
import React, { useState } from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import ReddyAccordion from "@/components/common/accordion";
import Link from "next/link";
import Button from "@/components/common/Button/Button";
import rightButton from "@/assets/images/right-angle-arrow.svg";
import ListCard from "@/components/common/cards/ListCard";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { removeBrTags } from "@/utils/paraFuncts";
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";
import ImageCard from "@/components/common/cards/ImageCard";

export type ProfessionalProgramsProps = {
	headline: string;
	cta: {
		url: string;
		title: string;
	}[];
	pp_items: {
		fields: {
			cta: {
				url: string;
				title: string;
			}[];
			title: string;
			description: string;
			image: string;
		};
	}[];
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const ProfessionalPrograms = ({
	headline,
	cta,
	pp_items,
}: ProfessionalProgramsProps) => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
	const [expanded, setExpanded] = useState<number[]>([]); // ✅ support multiple expanded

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
				<ReddyTypography variant="H2">{removeBrTags(headline)}</ReddyTypography>
				{isSmallScreen
					? cta.map((item, key) => (
							<Link key={key} href={removeInternalPrefix(item.url)}>
								<img
									src={rightButton.src}
									alt="view all"
									height="32"
									width="32"
								/>
							</Link>
					  ))
					: cta.map((item, key) => (
							<Button
								key={key}
								variant="primary_button"
								href={removeInternalPrefix(item.url)}
							>
								{item.title}
							</Button>
					  ))}
			</MotionTitleBox>

			<MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
				{isSmallScreen ? (
					pp_items.map((item, index) => {
						const isItemExpanded = expanded.includes(index);
						const id = `pp-accordion-${index}`;
						return (
							<ReddyAccordion
								key={id}
								id={id}
								expandIcon={
									isItemExpanded ? (
										<RemoveIcon
											fillColor="#6A6A6A"
											height={24}
											width={24}
											style={{ margin: "16px auto" }}
										/>
									) : (
										<AddIcon
											fillColor="#6A6A6A"
											height={24}
											width={24}
											style={{ margin: "16px auto" }}
										/>
									)
								}
								title={item.fields.title}
								index={index}
								expanded={isItemExpanded}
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
								<Box sx={{ display: "flex", flexDirection: "column" }}>
									<ImageCard
										imageSrc={item.fields.image}
										description={item.fields.description}
										key={index}
									/>
								</Box>
							</ReddyAccordion>
						);
					})
				) : (
					<Box
						sx={{
							display: "flex",
							marginLeft: "-16px",
							gap: "32px",
							flexDirection: "row",
						}}
					>
						{pp_items.map((item, i) => (
							<ListCard
								key={i}
								image={item.fields?.image}
								title={item.fields.title}
								description={item.fields.description}
								cta={{
									url: item.fields.cta[0].url,
									text: item.fields.cta[0].title,
								}}
								sx={{ flex: 1 }}
							/>
						))}
					</Box>
				)}
			</MotionDescBox>
		</Box>
	);
};

export default ProfessionalPrograms;
