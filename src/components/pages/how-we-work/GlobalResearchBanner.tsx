'use client'

import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, Container, useTheme, useMediaQuery } from "@mui/material";
import React from "react";
import Stats from "@/components/common/Stats";

export type GlobalResearchBannerProps = {
	number: number;
	headline: string;
	countries: string[];
	description: string;
	// ctas: [
	// 	{
	// 		url: string;
	// 		title: string;
	// 	}
	// ];
	banner_image: string;
	map_image: string;
	stats: {
		fields: {
			stat_label: string;
			stat_value: string;
		}
	}[];
};

const GlobalResearchBanner = ({
	number,
	headline,
	countries,
	description,
	map_image,
	stats,
}: GlobalResearchBannerProps) => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
	const ismediumScreen = useMediaQuery(theme.breakpoints.down("md"));
	return (
		<>
			<Box sx={{ position: "relative", mt: "120px", height: isSmallScreen || ismediumScreen ? "550px" : "310px" }}>
				<Box
					sx={{
						position: "absolute",
						top: 0,
						right: 0,
						background: {
							xs: "linear-gradient(180deg, #5225B5 0%, rgba(176, 144, 248, 0.813456) 35.58%, rgba(176, 144, 248, 0) 75.48%)",
							md: "linear-gradient(90deg, #5225B5 0%, rgba(176, 144, 248, 0.813456) 35.58%, rgba(176, 144, 248, 0) 75.48%)"
						},
						width: "100vw",
						height: "100%",
					}}
				/>
				{/* <Box
					sx={{
						position: "absolute",
						top: 0,
						right: 0,
						bgcolor: "var(--brand-100)",
						width: "100vw",
						height: "100%",
					}}
				/> */}
				{/* <Box
					sx={{
						position: "absolute",
						top: 0,
						right: 0,
						backgroundImage:
							"linear-gradient(to right, rgba(82, 37, 181, 0.2), rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 1))",
						width: "100vw",
						height: "100%",
					}}
				/> */}
				<Box
					component="img"
					src={map_image}
					sx={{
						position: "absolute",
						top: {
							xs: "unset",
							md: 0,
						},
						bottom: {
							xs: "0",
							md: "unset",
						},
						right: 0,
						height: {
							
							xs: "50%",
							md: "100%",
						},
						objectFit: {
							xs: "cover"
						},
						objectPosition: {
							xs: "top center",
							md: "10% center"
						}
					}}
					alt="map"
				/>
				<div className="main-wrp">
					<Box sx={{ position: "absolute", top: "20px", color: "#FFFFFF", height: "400px" }}>
						<ReddyTypography variant="H1" sx={{ fontWeight: 700 }}>
							{number}
						</ReddyTypography>
						<ReddyTypography variant="H4" sx={{ fontWeight: 700 }}>
							{headline}
						</ReddyTypography>
						<Box sx={{ display: "flex", alignItems: "center", gap: "10px", flexDirection: "row", mt: 2 }}>
							{countries.map((country, i) => (
								<Box
									key={country}
									sx={{ display: "flex", alignItems: "center", gap: "10px", flexDirection: "row" }}
								>
									<ReddyTypography variant="Tg" key={country} sx={{ color: "var(--neutral-500)" }}>
										{country}
									</ReddyTypography>
									{i < countries.length - 1 && (
										<Box
											sx={{
												height: "4px",
												width: "4px",
												borderRadius: "50%",
												backgroundColor: "var(--neutral-500)",
												opacity: 0.5,
											}}
										/>
									)}
								</Box>
							))}
						</Box>

						<Box sx={{ mt: 5, maxWidth: "448px" }}>
							<ReddyTypography variant="B3">{description}</ReddyTypography>
						</Box>
						{/* <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: "10px" }}>
							<Link style={{ textDecoration: "none", color: "#FFFFFF", fontWeight: 700 }} href={ctas[0].url}>
								{ctas[0].title}
							</Link>
							<img
								src={ArrowRight.src}
								alt="arrow"
								style={{ width: "24px", height: "24px", color: "#FFFFFF" }}
							/>
						</Box> */}
					</Box>
				</div>
			</Box>
			<Container maxWidth={isSmallScreen ? "sm" : "md"} sx={{ margin: "auto", marginTop: isSmallScreen? "60px" : "120px", maxWidth: "900px" }}>
				<Stats stats={stats} />
			</Container>
		</>

	);
};

export default GlobalResearchBanner;
