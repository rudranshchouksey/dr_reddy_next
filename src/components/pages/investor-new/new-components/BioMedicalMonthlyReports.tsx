"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
	Box,
	Skeleton,
	useTheme,
	useMediaQuery,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableRow,
	Paper,
	TableHead,
} from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";

interface StockExchangeEntry {
	title: string;
	subTitle: string;
	link: string;
}

interface APIItem {
	id: string;
	attributes: {
		title: string;
		changed: string;
		field_month_otherstock: string;
		field_year_otherstock: string;
		field_year_bm?: string;
		field_month_bm?: string;
		field_facility_bm?: string;
		field_table_bm: {
			value: {
				[key: string]: string[] | string;
			};
		};
	};
}

const BioMedicalMonthlyReports = () => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

	const [allItems, setAllItems] = useState<APIItem[]>([]);
	const [facilityOptions, setFacilityOptions] = useState<string[]>([]);
	const [yearOptions, setYearOptions] = useState<string[]>([]);
	const [selectedFacility, setSelectedFacility] = useState<string | null>(null);
	const [selectedYear, setSelectedYear] = useState<string | null>(null);
	const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
	const [monthOptions, setMonthOptions] = useState<string[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(
						"/jsonapi/node/biomedical_monthly_reports?page[limit]=1000&sort=-created"
					)}`,
					{
						method: "GET",
						headers: { "Content-Type": "application/json" },
						cache: "no-store",
					}
				);

				if (!response.ok) throw new Error("Failed to fetch data");
				const data = await response.json();
				const items: APIItem[] = data.data || [];

				setAllItems(items);

				const facilities = Array.from(
					new Set(
						items.map((i) => i.attributes.field_facility_bm).filter(Boolean)
					)
				) as string[];
				const years = Array.from(
					new Set(items.map((i) => i.attributes.field_year_bm).filter(Boolean))
				) as string[];
				const months = Array.from(
					new Set(items.map((i) => i.attributes.field_month_bm).filter(Boolean))
				) as string[];

				setFacilityOptions(facilities);
				setYearOptions(years);
				setMonthOptions(months);

				if (facilities.length > 0) setSelectedFacility(facilities[0]);
				if (years.length > 0) setSelectedYear(years[0]);
				if (years.length > 0) setSelectedMonth(months[0]);
			} catch (error) {
				console.error("Error fetching biomedical annual reports:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, []);

	const filteredEntries = useMemo(() => {
		const entries: StockExchangeEntry[] = [];

		allItems.forEach((item) => {
			const facility = item.attributes.field_facility_bm;
			const year = item.attributes.field_year_bm;
			const month = item.attributes.field_month_bm;

			if (
				(selectedFacility && facility !== selectedFacility) ||
				(selectedYear && year !== selectedYear) ||
				(selectedMonth && month !== selectedMonth)
			) {
				return;
			}

			const rows = item.attributes.field_table_bm?.value || {};
			Object.entries(rows).forEach(([key, value]) => {
				if (key === "0" || key === "caption") return;
				if (!Array.isArray(value) || value.length < 3) return;

				const [title, subTitle, link] = value;
				entries.push({
					title: title.trim(),
					subTitle: subTitle.trim(),
					link: link.trim(),
				});
			});
		});

		return entries;
	}, [allItems, selectedFacility, selectedYear, selectedMonth]);

	// if (loading)
	// 	return <Skeleton variant="rectangular" width="100%" height={200} />;

	return (
		<Box
			sx={{
				maxWidth: "1920px",
				mx: "auto",
				px: isSmallScreen ? "16px" : "40px",
				mb: "80px",
				mt: "40px",
			}}
		>
			<Box
				display="flex"
				flexDirection={isSmallScreen ? "column" : "row"}
				alignItems={isSmallScreen ? "flex-start" : "center"}
				justifyContent="space-between"
				pb="64px"
				gap={isSmallScreen ? 2 : 0}
			>
				<ReddyTypography
					variant="B1"
					fontWeight={700}
					sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}
				>
					SELECT YEAR AND FACILITY
				</ReddyTypography>

				<Box
					display="flex"
					alignItems="center"
					justifyContent="flex-end"
					gap={2}
					flexWrap="wrap"
				>
					<FilterDropdown
						label={selectedFacility ?? "Select Facility"}
						menuOptions={facilityOptions.map((item) => ({
							label: item,
							value: item,
						}))}
						onSelect={(value) => setSelectedFacility(value)}
						defaultValue={selectedFacility ?? ""}
					/>
					<FilterDropdown
						label={selectedMonth ?? "Select Month"}
						menuOptions={monthOptions.map((item) => ({
							label: item,
							value: item,
						}))}
						onSelect={(value) => setSelectedMonth(value)}
						defaultValue={selectedMonth ?? ""}
					/>
					<FilterDropdown
						label={selectedYear ?? "Select Year"}
						menuOptions={yearOptions.map((item) => ({
							label: item,
							value: item,
						}))}
						onSelect={(value) => setSelectedYear(value)}
						defaultValue={selectedYear ?? ""}
					/>
				</Box>
			</Box>

			{isSmallScreen ? (
				<Box>
					{loading && (
						<Skeleton
							variant="rectangular"
							width="100%"
							height="100%"
							sx={{
								minHeight: "300px",
								borderRadius: "8px",
								marginBottom: "50px",
							}}
						/>
					)}
					{filteredEntries.map((item, index) => (
						<Box
							key={index}
							sx={{ py: "24px", borderBottom: "1px solid #EAEAEA" }}
						>
							<ReddyTypography sx={{ pb: "8px" }} variant="B3">
								{item.title}
							</ReddyTypography>
							<ReddyTypography sx={{ pb: "16px" }} variant="B3">
								{item.subTitle}
							</ReddyTypography>
							<ReddyTypography variant="B3">{item.link}</ReddyTypography>
						</Box>
					))}
				</Box>
			) : (
				<>
					<TableContainer
						component={Paper}
						sx={{
							overflowX: "auto",
							boxShadow: "none",
							border: "1px solid #BFBFBF",
							borderRadius: "8px",
						}}
					>
						<Table>
							<TableHead sx={{ backgroundColor: "#F5F5F5" }}>
								<TableRow>
									<TableCell sx={{ minWidth: "150px" }}>
										<ReddyTypography variant="B1">
											<strong>
												Unit Identifier ((As printed in BMW Authorization) &
												Location)
											</strong>
										</ReddyTypography>
									</TableCell>
									<TableCell>
										<ReddyTypography variant="B1">
											<strong>BMW Authorization details with validity</strong>
										</ReddyTypography>
									</TableCell>
									<TableCell sx={{ minWidth: "150px" }}>
										<ReddyTypography variant="B1">
											<strong>Download</strong>
										</ReddyTypography>
									</TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{filteredEntries.map((item, index) => (
									<TableRow key={index}>
										<TableCell>
											<ReddyTypography variant="B3">
												{item.title}
											</ReddyTypography>
										</TableCell>
										<TableCell>
											<ReddyTypography variant="B3">
												{item.subTitle}
											</ReddyTypography>
										</TableCell>
										<TableCell>
											<Button
												variant="link_cta"
												href={`${process.env.NEXT_PUBLIC_BASE_IMAGE_URL?.replace(
													/\/$/,
													""
												)}/sites/default/files/biomedicalreports/${item.link}`}
											>
												Click Here
											</Button>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</TableContainer>
					{loading && (
						<Skeleton
							variant="rectangular"
							width="100%"
							height="100%"
							sx={{
								minHeight: "300px",
								borderRadius: "8px",
								marginBottom: "50px",
							}}
						/>
					)}
				</>
			)}
		</Box>
	);
};

export default BioMedicalMonthlyReports;
