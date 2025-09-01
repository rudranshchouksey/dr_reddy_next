"use client";

import React, { useEffect, useState } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from "@/assets/images/arrow-right-solid.svg";

interface ReportItem {
	id?: string;
	attributes: {
		title?: string;
		status?: boolean; // ✅ Add this line
		field_inventoryfiletype: string;
		changed: string;
		field_academicyear: string;
	};
	relationships?: {
		field_file?: {
			data?: {
				id: string;
				type: string;
			};
		};
	};
	fileUrl?: string;
}

type IncludedFile = {
	id: string;
	type: string;
	attributes?: {
		uri?: {
			url?: string;
		};
	};
};

const OtherInvestorCalls = () => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

	const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
	const [loading, setLoading] = useState(true);

	// const getFileUrl = async (fileLink?: string): Promise<string> => {
	// 	if (!fileLink) return "";
	// 	try {
	// 		const res = await fetch(
	// 			`/api/server-api-call?apiEndpoint=${encodeURIComponent(fileLink)}`
	// 		);
	// 		const json = await res.json();
	// 		return json?.data?.attributes?.uri?.url || "";
	// 	} catch (err) {
	// 		console.error("Error fetching file:", fileLink, err);
	// 		return "";
	// 	}
	// };

	useEffect(() => {
		const fetchReports = async () => {
			try {
				const res = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(
						"/jsonapi/node/investordayreports?include=field_file&sort=-field_date_for_order2&page[limit]=1000&sort=-created"
					)}`,
					{
						method: "GET",
						headers: { "Content-Type": "application/json" },
						cache: "no-store",
					}
				);

				if (!res.ok) throw new Error("Failed to fetch reports");

				const json = await res.json();
				const reports: ReportItem[] = json.data || [];
				const included = json.included || [];

				// Build file ID to URL map
				const fileUrlMap = new Map<string, string>();
				included.forEach((file: IncludedFile) => {
					if (file.type === "file--file") {
						fileUrlMap.set(file.id, file.attributes?.uri?.url || "");
					}
				});

				// Attach fileUrl to each report
				const enrichedReports = reports
					.filter((report) => report.attributes?.status === true)
					.map((report) => {
						const fileId = report.relationships?.field_file?.data?.id;
						const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
						return { ...report, fileUrl };
					});

				setAnnualReports(enrichedReports);
			} catch (err) {
				console.error("Error loading investor calls:", err);
			} finally {
				setLoading(false);
			}
		};

		fetchReports();
	}, []);

	// const formatDate = (dateStr: string) =>
	//   new Date(dateStr).toLocaleDateString("en-GB", {
	//     day: "2-digit",
	//     month: "short",
	//     year: "numeric",
	//   });

	if (loading) {
		return <Skeleton variant="rectangular" width="100%" height={200} />;
	}

	return (
		<Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? 2 : 0 }}>
			<Box
				display="flex"
				flexDirection={isSmallScreen ? "column" : "row"}
				alignItems={isSmallScreen ? "left" : "center"}
				justifyContent="space-between"
				pb="64px"
			>
				<ReddyTypography variant="H2">{`Other Investor Calls`}</ReddyTypography>
			</Box>

			<Box sx={{ mb: 10 }}>
				<Box
					sx={{
						display: "grid",
						gridTemplateColumns: isSmallScreen ? "1fr" : "repeat(3, 1fr)",
						gap: 3,
					}}
				>
					{annualReports.map((item, index) => {
						const fileUrl = item.fileUrl
							? `${item.fileUrl.replace(/^\//, "")}`
							: "#";

						return (
							<a
								key={index}
								href={fileUrl}
								target="_blank"
								rel="noopener noreferrer"
								style={{
									color: "initial",
									display: "inline-block",
									minHeight: "80px",
									height: "100%",
								}}
							>
								<Box
									sx={{
										p: 2,
										backgroundColor: "#EAEAEA",
										borderRadius: "8px",
										height: "100%",
										display: "flex",
										flexDirection: "column",
										justifyContent: "space-between",
										":hover": { backgroundColor: "#FAF7FF" },
									}}
								>
									<ReddyTypography
										variant="B2"
										fontWeight={700}
										sx={{
											display: "flex",
											alignItems: "start",
											justifyContent: "space-between",
										}}
									>
										{item.attributes.title}
										<img
											src={arrowRight.src}
											alt="Arrow"
											width="24"
											height="24"
											style={{ marginLeft: "24px" }}
										/>
									</ReddyTypography>
									{/* <ReddyTypography variant="Tg" color="#6A6A6A">
                    PDF | {formatDate(item.attributes.changed)}
                  </ReddyTypography> */}
								</Box>
							</a>
						);
					})}
				</Box>
			</Box>
		</Box>
	);
};

export default OtherInvestorCalls;
