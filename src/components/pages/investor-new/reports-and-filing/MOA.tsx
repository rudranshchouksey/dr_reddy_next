"use client";

import React, { useEffect, useState } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from "@/assets/images/arrow-right-solid.svg";

interface ReportItem {
	id?: string;
	attributes: {
		title?: string;
		status: boolean;
		promote: boolean;
		field_inventoryfiletype: string;
		changed: string;
		field_academicyear: string;
	};
	relationships?: {
		field_file_moa?: {
			data?: {
				id: string;
				type: string;
			};
		};
	};
	fileUrl?: string;
}

const MOAList = () => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

	const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchAnnualReports = async () => {
			try {
				const response = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(
						"/jsonapi/node/moa_and_aoa?include=field_file_moa&page[limit]=1000&sort=-created"
					)}`,
					{
						method: "GET",
						headers: { "Content-Type": "application/json" },
						cache: "no-store",
					}
				);

				if (!response.ok) throw new Error("Failed to fetch reports");

				const data = await response.json();
				const reports: ReportItem[] = data.data || [];
				const included = data.included || [];

				// Map file IDs to URLs
				const fileUrlMap = new Map<string, string>();
				included.forEach(
					(file: {
						id: string;
						type: string;
						attributes?: { uri?: { url?: string } };
					}) => {
						if (file.type === "file--file") {
							fileUrlMap.set(file.id, file.attributes?.uri?.url || "");
						}
					}
				);

				const reportsWithFiles = reports
					.filter((report) => report.attributes.status === true) // ✅ only status:true
					.map((report) => {
						const fileId = report.relationships?.field_file_moa?.data?.id;
						const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
						return { ...report, fileUrl };
					});

				setAnnualReports(reportsWithFiles);
			} catch (error) {
				console.error("Error fetching annual reports:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchAnnualReports();
	}, []);

	// const formatDate = (dateStr: string) => {
	//   return new Date(dateStr).toLocaleDateString("en-GB", {
	//     day: "2-digit",
	//     month: "short",
	//     year: "numeric",
	//   });
	// };

	if (loading) {
		return <Skeleton variant="rectangular" width="100%" height={200} />;
	}

	return (
		<Box
			sx={{
				maxWidth: "1920px",
				mx: "auto",
				paddingInline: isSmallScreen ? "16px" : "0",
			}}
		>
			<Box
				display="flex"
				flexDirection={isSmallScreen ? "column" : "row"}
				alignItems={isSmallScreen ? "left" : "center"}
				justifyContent="space-between"
				pb="64px"
			>
				<ReddyTypography variant="H2">MoA and AoA</ReddyTypography>
			</Box>

			<Box sx={{ mb: "80px" }}>
				<Box
					sx={{
						display: "grid",
						gridTemplateColumns: isSmallScreen
							? "repeat(1, 1fr)"
							: "repeat(3, 1fr)",
						gap: 3,
					}}
				>
					{annualReports.map((item, index) => (
						<a
							href={item.fileUrl}
							target="_blank"
							key={index}
							rel="noopener noreferrer"
							style={{
								color: "initial",
								display: "inline-block",
								minHeight: "80px",
								height: "100%",
							}}
						>
							<Box
								key={index}
								sx={{
									padding: "16px",
									backgroundColor: "#EAEAEA",
									borderRadius: "8px",
									height: "100%",
									display: "flex",
									flexDirection: "column",
									justifyContent: "space-between",
								}}
							>
								<ReddyTypography
									sx={{
										display: "flex",
										alignItems: "start",
										justifyContent: "space-between",
									}}
									variant="B2"
									fontWeight={700}
								>
									{item.attributes.title}{" "}
									<img
										src={arrowRight.src}
										alt={item.attributes.title}
										width="24px"
										height="24px"
										style={{ marginLeft: "24px" }}
									/>{" "}
								</ReddyTypography>
								{/* <ReddyTypography variant="Tg">
                    PDF | {formatDate(item.attributes.changed)}
                  </ReddyTypography> */}
							</Box>
						</a>
					))}
				</Box>
			</Box>
		</Box>
	);
};

export default MOAList;
