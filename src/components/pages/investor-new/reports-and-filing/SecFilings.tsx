"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";
import arrowRight from "@/assets/images/arrow-right-solid.svg";

interface ReportItem {
	id?: string;
	attributes: {
		title?: string;
		field_inventoryfiletype: string;
		changed: string;
		field_year_secfillings: string;
	};
	relationships?: {
		field_file_secfillings?: {
			data?: {
				id: string;
				type: string;
			};
		};
	};
	fileUrl?: string;
}

const SecFilings = () => {
	const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [yearFilter, setYearFilter] = useState<string>("All");
	const [hasConsent, setHasConsent] = useState(false);

	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

	useEffect(() => {
		const fetchAnnualReports = async () => {
			try {
				const response = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(
						"/jsonapi/node/sec_filings?include=field_file_secfillings&page[limit]=1000&sort=-created"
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

				const reportsWithFiles = reports.map((report) => {
					const fileId = report.relationships?.field_file_secfillings?.data?.id;
					const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
					return { ...report, fileUrl };
				});

				setAnnualReports(reportsWithFiles);
			} catch (error) {
				console.error("Error fetching SEC filings:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchAnnualReports();
	}, []);

const academicYears = useMemo(() => {
  const yearsSet = new Set<string>();

  annualReports.forEach((report) => {
    const raw = report.attributes.field_year_secfillings?.trim();
    if (raw) yearsSet.add(raw);
  });

  const parseFiscalYear = (yearStr: string) => {
    // Normalize: remove non-digit/fy/hy characters, like spaces or underscores
    const normalized = yearStr.replace(/\s+/g, '').toUpperCase();

    // Match "2025-26", "FY2025-26", "FY25", "FY26", "2024"
    const match =
      normalized.match(/(\d{4})-(\d{2})/) ||     // e.g. 2023-24
      normalized.match(/FY?(\d{2})/) ||          // e.g. FY26
      normalized.match(/(\d{4})/);               // e.g. 2024

    if (!match) return 0;

    // Return a number to sort by — use full year if found, else fallback
    if (match[1].length === 4) return parseInt(match[1], 10);
    if (match[1].length === 2) return 2000 + parseInt(match[1], 10);
    return 0;
  };

  return Array.from(yearsSet).sort((a, b) => {
    return parseFiscalYear(b) - parseFiscalYear(a); // Descending
  });
}, [annualReports]);


	useEffect(() => {
		if (annualReports.length === 0) return;

		const sortedYears = Array.from(
			new Set(
				annualReports
					.map((r) => r.attributes.field_year_secfillings?.trim())
					.filter(Boolean)
			)
		).sort((a, b) => {
			const aStart = parseInt(a.split("-")[0]);
			const bStart = parseInt(b.split("-")[0]);
			return bStart - aStart;
		});

		if (sortedYears.length > 0) {
			setYearFilter(sortedYears[0]); // Set to latest year
		}
	}, [annualReports]);

	useEffect(() => {
		if (academicYears.length > 0 && !yearFilter) {
			setYearFilter(academicYears[0]);
		}
	}, [academicYears, yearFilter]);

	const filteredReports = useMemo(() => {
		return annualReports.filter((item) => {
			const titleMatch = item.attributes.title?.toLowerCase() ?? true;
			const year = item.attributes.field_year_secfillings?.trim();
			const yearMatch = year === yearFilter;
			return titleMatch && yearMatch;
		});
	}, [annualReports, yearFilter]);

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
		<Box className="main-wrp">
			{!hasConsent ? (
				<Box>
					<ReddyTypography variant="H2" sx={{ mb: "59px" }}>
						SEC Filings
					</ReddyTypography>
					<Box mb="40px">
						<ReddyTypography variant="B2">
							The documents contain forward-looking statements, as defined in
							the U.S. Private Securities Litigation Reform Act of 1995 . We
							have based these forward-looking statements on our current
							expectations and projections about future events.
						</ReddyTypography>
						<br />
						<ReddyTypography variant="B2">
							Such statements involve known and unknown risks, uncertainties and
							other factors that may cause actual result to differ materially.
							Such factors include, but are not limited to, changes in general
							economic conditions, our ability to successfully implement our
							strategy, the market acceptance of and demand for our products,
							our growth and expansion, technological change and our exposure to
							market risks.
						</ReddyTypography>
						<br />
						<ReddyTypography variant="B2">
							By their nature, these expectations and projections are only
							estimates and could be materially different from actual results in
							the future.
						</ReddyTypography>
						<br />
						<ReddyTypography variant="B2">
							This communication is not an offer to sell or the solicitation of
							an offer to buy securities
						</ReddyTypography>
					</Box>
					<Button variant="primary_button" onClick={() => setHasConsent(true)}>
						I Accept these conditions
					</Button>
				</Box>
			) : (
				<>
					<Box
						display="flex"
						flexDirection={isSmallScreen ? "column" : "row"}
						alignItems={isSmallScreen ? "left" : "center"}
						justifyContent="space-between"
						pb="64px"
					>
						<ReddyTypography
							variant="H2"
							sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}
						>
							SEC Filings
						</ReddyTypography>
						<Box
							display="flex"
							alignItems="center"
							justifyContent="flex-end"
							gap={2}
						>
							<FilterDropdown
								menuOptions={academicYears.map((year) => ({
									label: year,
									value: year,
								}))}
								defaultValue={yearFilter}
								onSelect={(value: React.SetStateAction<string>) =>
									setYearFilter(value)
								}
							/>
						</Box>
					</Box>

					<Box
						sx={{
							display: "grid",
							gridTemplateColumns: isSmallScreen
								? "repeat(1, 1fr)"
								: "repeat(3, 1fr)",
							gap: 3,
						}}
					>
						{filteredReports.map((item, index) => (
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
										{item.attributes.title}
										<img
											src={arrowRight.src}
											alt={item.attributes.title}
											width="24px"
											height="24px"
											style={{ marginLeft: "16px" }}
										/>
									</ReddyTypography>
									{/* <ReddyTypography variant="Tg">
                    PDF | {formatDate(item.attributes.changed)}
                  </ReddyTypography> */}
								</Box>
							</a>
						))}
					</Box>

					<Box mt={5}>
						{/* <a
              href="https://www.drreddys.com/cms/cms/sites/default/files/2025-06/rdy-20250331.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "initial", display: "inline-block", height: "100%", marginTop: "32px", marginBottom: "16px" }}
            >
              <Box sx={{ padding: "16px", backgroundColor: "#EAEAEA", borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <ReddyTypography sx={{ display: "flex", alignItems: "start", justifyContent: "space-between"}} variant="B2" fontWeight={700}>
                  Form 20 F for 2025
                  <img src={arrowRight.src} alt="Form 20 F for 2025" width="24px" height="24px" style={{marginLeft : "16px"}}/>
                </ReddyTypography>
                <ReddyTypography variant="Tg">
                  PDF
                </ReddyTypography>
              </Box>
            </a> */}
						<ReddyTypography variant="B1">
							ADS holders may also obtain a hard copy of the Annual Report on
							Form 20-F at no cost, by sending a written request to the
							Company’s registered office or by sending an e-mail to
							shares@drreddys.com.
						</ReddyTypography>
					</Box>
				</>
			)}
		</Box>
	);
};

export default SecFilings;
