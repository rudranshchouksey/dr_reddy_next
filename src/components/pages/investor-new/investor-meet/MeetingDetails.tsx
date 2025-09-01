"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
	Box,
	Skeleton,
	useTheme,
	useMediaQuery,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
} from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";

interface StockExchangeEntry {
	name: string;
	date: string;
	type: string;
	month?: string;
	year?: string;
}

interface APIItem {
	id: string;
	attributes: {
		field_table: {
			value: {
				[key: string]: string[];
			};
		};
		field_month_stockexchange: string;
		field_year_investormeeting: string;
	};
}

const MeetingDetails = () => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

	const [entries, setEntries] = useState<StockExchangeEntry[]>([]);
	const [loading, setLoading] = useState(true);
	const [selectedMonth, setSelectedMonth] = useState<string>("");
	const [selectedFY, setSelectedFY] = useState<string>("");

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(
						"/jsonapi/node/investor_services_tables?page[limit]=1000&sort=-created"
					)}`,
					{
						method: "GET",
						headers: { "Content-Type": "application/json" },
						cache: "no-store",
					}
				);

				if (!response.ok) throw new Error("Failed to fetch");

				const data = await response.json();
				const items: APIItem[] = data.data || [];

				const result: StockExchangeEntry[] = [];

				items.forEach((item) => {
					const rows = item.attributes.field_table?.value || {};
					const month = item.attributes.field_month_stockexchange?.trim();
					const year = item.attributes.field_year_investormeeting?.trim();

					Object.entries(rows).forEach(([key, row]) => {
						if (key === "0" || key === "caption") return;

						let parsedRow: string[] = [];

						if (Array.isArray(row)) {
							parsedRow = row;
						} else if (typeof row === "object" && row !== null) {
							parsedRow = [row["0"], row["1"], row["2"]];
						}

						if (parsedRow.length >= 3) {
							const [name, date, type] = parsedRow;

							if (/^\d{2}-[a-zA-Z]{3}-\d{2}$/.test(date)) {
								result.push({
									name: name?.trim() || "",
									date: date?.trim() || "",
									type: type?.trim() || "",
									month,
									year,
								});
							}
						}
					});
				});

				setEntries(result);

				const sorted = result
					.filter((e) => e.year && e.month)
					.sort((a, b) => {
						const fyA = parseInt(a.year!);
						const fyB = parseInt(b.year!);
						return fyB - fyA;
					});

				if (sorted.length > 0) {
					setSelectedMonth(sorted[0].month!);
					setSelectedFY(sorted[0].year!);
				}
			} catch (err) {
				console.error("Error:", err);
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, []);

	const uniqueMonths = useMemo(() => {
		const monthOrder = [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December",
		];

		const set = new Set<string>();
		entries.forEach((entry) => {
			if (entry.month) set.add(entry.month);
		});

		const sorted = Array.from(set).sort(
			(a, b) => monthOrder.indexOf(a) - monthOrder.indexOf(b)
		);

		return sorted;
	}, [entries]);

	const uniqueFYs = useMemo(() => {
		const set = new Set<string>();
		entries.forEach((entry) => entry.year && set.add(entry.year));
		return Array.from(set).sort((a, b) => parseInt(b) - parseInt(a));
	}, [entries]);

	const filteredEntries = useMemo(() => {
		return entries.filter(
			(e) => e.month === selectedMonth && e.year === selectedFY
		);
	}, [entries, selectedMonth, selectedFY]);

	if (loading)
		return <Skeleton variant="rectangular" width="100%" height={200} />;

	return (
		<Box
			sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? 2 : 0, mb: 10 }}
		>
			<Box
				sx={{
					display: "flex",
					gap: 2,
					mb: 8,
					flexWrap: "wrap",
					alignItems: "center",
					flexDirection: { xs: "column", lg: "row" },
					justifyContent: isSmallScreen ? "initial" : "space-between",
				}}
			>
				<ReddyTypography variant="H2">{`Investor Meeting Details`}</ReddyTypography>
				<Box
					display="flex"
					alignItems="center"
					justifyContent="center"
					gap={2}
					width={{ xs: "100%", lg: "fit-content" }}
				>
					<FilterDropdown
						menuOptions={uniqueMonths.map((m) => ({ label: m, value: m }))}
						onSelect={setSelectedMonth}
						defaultValue={selectedMonth}
					/>

					<FilterDropdown
						menuOptions={uniqueFYs.map((fy) => ({ label: fy, value: fy }))}
						onSelect={setSelectedFY}
						defaultValue={selectedFY}
					/>
				</Box>
			</Box>

			{isSmallScreen ? (
				<Box>
					{filteredEntries.map((item, i) => (
						<Box key={i} sx={{ py: 3, borderBottom: "1px solid #EAEAEA" }}>
							<ReddyTypography variant="B3" sx={{ pb: 1 }} color="#6A6A6A">
								{item.date}
							</ReddyTypography>
							<ReddyTypography variant="B2" sx={{ pb: 1 }}>
								{" "}
								{item.name}
							</ReddyTypography>
							<ReddyTypography variant="B3" color="#6A6A6A">
								{item.type}
							</ReddyTypography>
						</Box>
					))}
				</Box>
			) : (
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
								<TableCell>
									<ReddyTypography variant="B1">
										<strong>Date</strong>
									</ReddyTypography>
								</TableCell>
								<TableCell>
									<ReddyTypography variant="B1">
										<strong>Name</strong>
									</ReddyTypography>
								</TableCell>
								<TableCell>
									<ReddyTypography variant="B1">
										<strong>Type of Call</strong>
									</ReddyTypography>
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{filteredEntries.map((item, i) => (
								<TableRow key={i}>
									<TableCell>
										<ReddyTypography variant="B3">{item.date}</ReddyTypography>
									</TableCell>
									<TableCell>
										<ReddyTypography variant="B3">{item.name}</ReddyTypography>
									</TableCell>
									<TableCell>
										<ReddyTypography variant="B3">{item.type}</ReddyTypography>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>
			)}
		</Box>
	);
};

export default MeetingDetails;
