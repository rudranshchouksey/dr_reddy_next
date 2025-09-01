/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";
import Link from "next/link";
import right from "@/assets/images/Chevron- Right.png";
// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
// } from '@mui/material';

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";
import CardComponent from "@/components/common/ui/Cards";

export type StoriesProps = {
	headline: string;
	cta: { url: string; title: string }[];
	featured: {
		fields: {
			image?: string;
			tag: string;
			title: string;
			description: string;
			cta: { url: string; title: string }[];
		};
	}[];
	stories_items: {
		fields: {
			tag: string;
			image?: string;
			title: string;
			description: string;
			cta: { url: string; title: string }[];
		};
	}[];
};

function decodeHtml(input: string): string {
	try {
		const decoded = JSON.parse(`"${input}"`);
		const div = document.createElement("div");
		div.innerHTML = decoded;
		return div.textContent || decoded;
	} catch {
		return input;
	}
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const StoriesSection = ({
	headline,
	cta,
	featured,
	stories_items,
}: StoriesProps) => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
	const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);
	const [openIndex, setOpenIndex] = React.useState<number[]>([]);

	const handleToggle = (index: number) => {
		setOpenIndex((prev) => {
			const isItemAlreadyExpanded = prev.includes(index);

			if (isItemAlreadyExpanded) {
				return prev.filter((i) => i !== index);
			}

			return [...prev, index];
		});
	};

	return (
		<Box className="section-green-gradient" sx={{ mb: { xs: "95px", lg: "150px" } }}>
			<MotionTitleBox
				ref={titleBoxRef}
				{...fadeInUp(titleBoxInView)}
				sx={{
					paddingInline: isMobile ? "16px" : "40px",
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					mt: { xs: "95px", lg: "150px" }
				}}
			>
				<ReddyTypography
					sx={{ width: isMobile ? "100%" : "60%" }}
					color="var(--neutral-100)"
					variant="H2"
				>
					{headline}
				</ReddyTypography>

				{!isMobile &&
					cta?.map((item, key) => (
						<Button
							key={key}
							sx={{ height: "fit-content", width: "fit-content" }}
							variant="primary_button"
							href={removeInternalPrefix(item.url)}
						>
							{item.title}
						</Button>
					))}
			</MotionTitleBox>

			<MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
				{/* Featured Section */}
				{featured.map((item, key) => {
					const description = decodeHtml(item.fields.description);
					return (
						<Box
							key={key}
							sx={{
								// background:
								// 	"linear-gradient(180deg, #FFFFFF 0.12%, rgba(155, 233, 213, 0.2) 44.46%, rgba(155, 233, 213, 0) 90.65%)",
								paddingTop: isMobile ? "32px" : "64px",
								paddingInline: isMobile ? "0" : "40px",
							}}
						>
							<Box
								sx={{
									backgroundImage: `url(${item.fields.image || ""})`,
									backgroundSize: "cover",
									backgroundPosition: "center",
									borderRadius: isMobile ? "0" : "8px",
									height: isMobile ? "320px" : "520px",
								}}
							>
								<Box
									sx={{
										background:
											"linear-gradient(180deg, rgba(0, 0, 0, 0) 39.56%, #000000 100%)",
										padding: "24px",
										height: "100%",
										width: "100%",
										borderRadius: isMobile ? "0" : "8px",
										position: "relative",
									}}
								>
									<ReddyTypography
										variant="Tg"
										sx={{
											padding: isMobile ? "3px 12px" : "8px",
											borderRadius: "2px",
											backgroundColor: "var(--surface-100)",
										}}
									>
										{item.fields.tag}
									</ReddyTypography>

									<Box
										sx={{
											color: "var(--surface-100)",
											position: "absolute",
											bottom: isMobile ? "0px" : "22px",
											width: isMobile ? "calc(100% - 32px)" : "40%",
											paddingRight: isMobile ? "32px" : 0,
										}}
									>
										{isMobile ? (
											<>
												<ReddyTypography variant="H3" sx={{ mb: "4px" }}>
													{item.fields.title}
												</ReddyTypography>
												<ReddyTypography
													variant="B2"
													sx={{
														mb: isMobile ? "16px" : "24px",
														display: "-webkit-box",
														overflow: "hidden",
														textOverflow: "ellipsis",
														width: "100%",
													}}
												>
													{description}
												</ReddyTypography>
												{item.fields.cta?.map((cta, i) => (
													<Link
														key={i}
														href={cta.url}
														style={{
															color: "var(--surface-100)",
															textDecoration: "none",
															display: "flex",
															gap: "10px",
														}}
													>
														<ReddyTypography variant="H3" sx={{ mb: "4px" }}>
															{cta.title}
														</ReddyTypography>
														<img
															src={right.src}
															alt={cta.title}
															width="24"
															height="24"
														/>
													</Link>
												))}
											</>
										) : (
											<>
												<ReddyTypography variant="H3" sx={{ mb: "4px" }}>
													{item.fields.title}
												</ReddyTypography>
												<ReddyTypography
													variant="B2"
													sx={{
														mb: "24px",
														display: "-webkit-box",
														overflow: "hidden",
														textOverflow: "ellipsis",
													}}
												>
													{description}
												</ReddyTypography>
												{item.fields.cta?.map((cta, i) => (
													<Button
														key={i}
														href={cta.url}
														sx={{ width: "fit-content" }}
														variant="link_cta_bright_purple"
													>
														{cta.title}
													</Button>
												))}
											</>
										)}
									</Box>
								</Box>
							</Box>
						</Box>
					);
				})}

				{/* Stories Section */}
				{isMobile ? (
					<Box sx={{ mt: "32px", paddingInline: "16px" }}>
						{stories_items.map((item, index) => {
							const isItemExpanded = openIndex.includes(index);
							const id = `stories-accordion-${index}`;
							return (
								<Accordion
									key={index}
									disableGutters
									elevation={0}
									expanded={isItemExpanded}
									id={id}
									onChange={() => handleToggle(index)}
									sx={{
										borderRadius: "8px",
										mb: 2,
										"&:before": { display: "none" },
									}}
								>
									<AccordionSummary
										expandIcon={
											isItemExpanded ? (
												<RemoveIcon className="text-gray" fillColor="#6A6A6A" />
											) : (
												<AddIcon className="text-gray" fillColor="#6A6A6A" />
											)
										}
										aria-controls={`panel${index}-content`}
										id={`panel${index}-header`}
										sx={{
											flexDirection: "row",
											px: 2,
											py: 2,
											alignItems: "start",
											"& .MuiAccordionSummary-content": {
												marginLeft: 1,
												display: "flex",
												flexDirection: "column",
											},
											"& .MuiAccordionSummary-expandIconWrapper": {

												mt: "50px",
											},
										}}
									>
										<ReddyTypography
											variant="Tg"
											sx={{
												backgroundColor: "#ECEFEC",
												borderRadius: "4px",
												padding: "2px 8px",
												fontSize: "12px",
												width: "fit-content",
												fontWeight: 500,
												mb: "12px",
											}}
										>
											{item.fields.tag}
										</ReddyTypography>
										<ReddyTypography
											variant="B1"
											fontWeight={700}
											sx={{ color: "#000", fontSize: "16px" }}
										>
											{item.fields.title}
										</ReddyTypography>
									</AccordionSummary>
									<AccordionDetails sx={{ px: 2 }}>
										<img src={item.fields.image || ""} alt={item.fields.title} style={{ width: "100%" }} />
										<ReddyTypography variant="B2" sx={{ mb: 2 }}>
											{decodeHtml(item.fields.description)}
										</ReddyTypography>
									</AccordionDetails>
								</Accordion>
							);
						})}
					</Box>
				) : (
					<Box
						sx={{
							display: "flex",
							gap: "40px",
							marginTop: "48px",
							paddingInline: "40px",
						}}
						className="social-impact-wrp"
					>
						{stories_items.map((item, i) => (
							<Box sx={{ flex: "1" }} key={i} className="social-impact-box">
								<CardComponent
									title={item.fields.title}
									description={item.fields.description}
									variant="v3"
									btnText={item.fields.cta?.[0]?.title}
									link={""}
									imageSrc={item.fields.image}
									badgeText={item.fields.tag}
								/>
							</Box>
						))}
					</Box>
				)}

				{/* Bottom CTA for Mobile */}
				{isMobile &&
					cta?.map((item, key) => (
						<Button
							key={key}
							sx={{
								height: "fit-content",
								width: "fit-content",
								display: "flex",
								alignItems: "center",
								mt: 4,
								mx: "16px",
							}}
							variant="primary_button"
							href={removeInternalPrefix(item.url)}
						>
							{item.title}
						</Button>
					))}
			</MotionDescBox>
		</Box>
	);
};

export default StoriesSection;
