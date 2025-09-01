"use client";

import React, { useEffect, useState } from "react";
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

interface TableRowItem {
	serial?: string; // Only for TOP 10 table
	particulars: string;
	numberOfShares: string;
	percentageOfShare: string;
}

interface TableData {
	caption: string;
	isTop10: boolean;
	rows: TableRowItem[];
}

interface DrupalShareholdingItem {
	attributes: {
		title?: string;
		field_table_shareholding?: {
			value?: Record<string, string[]>;
		};
	};
}

const ShareholdingPattern = () => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

	const [tables, setTables] = useState<TableData[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(
						"/jsonapi/node/shareholding_pattern?page[limit]=1000&sort=created"
					)}`,
					{
						method: "GET",
						headers: { "Content-Type": "application/json" },
						cache: "no-store",
					}
				);

				if (!response.ok) throw new Error("Failed to fetch data");

				const data = await response.json();
				const items: DrupalShareholdingItem[] = data.data || [];

				const parsedTables: TableData[] = items.map((item) => {
					const caption = item.attributes.title || "Untitled Table";
					const rowsData =
						item.attributes.field_table_shareholding?.value || {};

					const headerRow = rowsData?.["0"] || [];
					const isTop10 =
						headerRow.includes("S. NO.") ||
						caption.toLowerCase().includes("top 10");

					const rows: TableRowItem[] = Object.entries(rowsData)
						.filter(([key]) => key !== "0" && key !== "caption")
						.map(([, value]) => {
							if (isTop10) {
								const [
									serial = "",
									particulars = "",
									numberOfShares = "",
									percentageOfShare = "",
								] = value;
								return {
									serial,
									particulars,
									numberOfShares,
									percentageOfShare,
								};
							} else {
								const [
									particulars = "",
									numberOfShares = "",
									percentageOfShare = "",
								] = value;
								return {
									particulars,
									numberOfShares,
									percentageOfShare,
								};
							}
						})
						.filter((row) =>
							Object.values(row).some((cell) => cell.trim() !== "")
						);

					return { caption, isTop10, rows };
				});

				setTables(parsedTables);
			} catch (error) {
				console.error("Error fetching shareholding data:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, []);

	if (loading) {
		return <Skeleton variant="rectangular" width="100%" height={200} />;
	}

	return (
		<Box
			sx={{
				maxWidth: "1920px",
				mx: "auto",
				paddingInline: isSmallScreen ? "16px" : "0",
				mb: "80px",
			}}
		>
			{tables.map((table, i) => (
				<Box key={i} sx={{ mb: "48px" }}>
					<Box
						display="flex"
						flexDirection={isSmallScreen ? "column" : "row"}
						alignItems={isSmallScreen ? "left" : "center"}
						justifyContent="space-between"
						pb="60px"
						pt={i === 0 ? 0 : 3}
					>
						<ReddyTypography variant="H2">{table.caption}</ReddyTypography>
					</Box>

					{isSmallScreen ? (
						<Box>
							{table.rows.map((item, index) => (
								<Box
									key={index}
									sx={{ py: "24px", borderBottom: "1px solid #EAEAEA" }}
								>
									<ReddyTypography
										sx={{ pb: "8px" }}
										fontWeight={700}
										variant="B3"
									>
										{item.particulars || "Total"}
									</ReddyTypography>
									{item.numberOfShares && (
										<ReddyTypography
											sx={{ pb: "8px", display: "block" }}
											variant="Tg"
										>
											<span>No. of Shares:</span> {item.numberOfShares}
										</ReddyTypography>
									)}
									{item.percentageOfShare && (
										<ReddyTypography
											sx={{ pb: "8px", display: "block" }}
											variant="Tg"
										>
											<span>% of Shares:</span> {item.percentageOfShare}
										</ReddyTypography>
									)}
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
										{table.isTop10 && (
											<TableCell>
												<ReddyTypography variant="B1">
													<strong>S. No.</strong>
												</ReddyTypography>
											</TableCell>
										)}
										<TableCell>
											<ReddyTypography variant="B1">
												<strong>Particulars</strong>
											</ReddyTypography>
										</TableCell>
										<TableCell>
											<ReddyTypography variant="B1">
												<strong>No. of Shares</strong>
											</ReddyTypography>
										</TableCell>
										<TableCell>
											<ReddyTypography variant="B1">
												<strong>% of Shares</strong>
											</ReddyTypography>
										</TableCell>
									</TableRow>
								</TableHead>

								<TableBody>
									{table.rows.map((item, index) => (
										<TableRow key={index}>
											{table.isTop10 && (
												<TableCell>
													<ReddyTypography variant="B3">
														{item.serial}
													</ReddyTypography>
												</TableCell>
											)}
											<TableCell>
												<ReddyTypography variant="B3">
													{item.particulars}
												</ReddyTypography>
											</TableCell>
											<TableCell>
												<ReddyTypography variant="B3">
													{item.numberOfShares}
												</ReddyTypography>
											</TableCell>
											<TableCell>
												<ReddyTypography variant="B3">
													{item.percentageOfShare}
												</ReddyTypography>
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</TableContainer>
					)}
				</Box>
			))}
		</Box>
	);
};

export default ShareholdingPattern;
