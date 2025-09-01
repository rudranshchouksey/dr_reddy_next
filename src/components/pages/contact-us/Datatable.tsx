import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Box, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import { useIsMobile } from "@/lib/hooks/useMobile";
import Link from "next/link";
import { CountryList } from "./Eventtab";

const Datatable = ({ rows }: { rows: CountryList[] }) => {
	const isMobile = useIsMobile();

	// Mobile View
	if (isMobile) {
		return (
			<div className="tabs-mobile-spacing">
				{rows.length > 0 ? (
					rows.map((row, index) => (
						<Box key={index} className="reporting-mobile-table">
							<Typography className="para-2 text-secondary">
								{row.name}
								{row.country_redirect_url && (
									<Link
										className="hide-link-style"
										href={row.country_redirect_url ?? ""}
										target="_blank"
									>
										<OpenInNewIcon />
									</Link>
								)}
							</Typography>
							{row.email && (
								<Link className="hide-link-style" href={`mailto:${row.email}`}>
									<EmailOutlinedIcon /> {row.email}
								</Link>
							)}
							{row.phone && (
								<Link className="hide-link-style" href={`tel:${row.phone}`}>
									<CallOutlinedIcon /> {row.phone}
								</Link>
							)}

							{row.time && (
								<Typography
									className="para-3 text-secondary"
									sx={{ opacity: "80%" }}
								>
									{row.time}
								</Typography>
							)}
						</Box>
					))
				) : (
					<Box
						display={"flex"}
						justifyContent={"center"}
						textAlign={"center"}
						py={2}
					>
						<Typography
							className="para-2 text-secondary font-weight-400"
							sx={{ opacity: "50%" }}
							variant="h6"
							display={"flex"}
							justifyContent={"center"}
							alignItems={"center"}
						>{`No records found.`}</Typography>
					</Box>
				)}
			</div>
		);
	}

	// Desktop View
	return (
		<Box className="reporting-table">
			<TableContainer>
				<Table aria-label="country-table">
					<TableHead>
						<TableRow>
							<TableCell>Country</TableCell>
							<TableCell align="right">Email</TableCell>
							<TableCell align="right">Phone</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{rows.length === 0 ? (
							<TableRow>
								<TableCell colSpan={3} align="center">
									<Typography
										className="para-3 text-secondary font-weight-400"
										sx={{ opacity: "50%" }}
										variant="inherit"
										display={"flex"}
										justifyContent={"center"}
										alignItems={"center"}
									>{`No records found.`}</Typography>
								</TableCell>
							</TableRow>
						) : (
							rows.map((row, index) => (
								<TableRow key={index}>
									<TableCell>
										<Box display="flex" alignItems="center" gap={1}>
											{row.name}
											{row.country_redirect_url && (
												<Link
													className="hide-link-style"
													href={row.country_redirect_url ?? ""}
													target="_blank"
												>
													<OpenInNewIcon />
												</Link>
											)}
										</Box>
									</TableCell>
									<TableCell align="right">
										{row.email ? (
											<Link
												className="hide-link-style"
												href={`mailto:${row.email}`}
											>
												{row.email}
											</Link>
										) : (
											<Typography
												className="para-3 text-secondary font-weight-400"
												sx={{ opacity: "80%" }}
											>{`No Email Available`}</Typography>
										)}
									</TableCell>
									<TableCell align="right">
										{row.phone ? (
											<Box display={"flex"} gap={"10px"}>
												<Link
													className="hide-link-style"
													href={`tel:${row.phone}`}
												>
													{row.phone}
												</Link>
												<Typography
													className="para-3 text-secondary"
													sx={{ opacity: "80%" }}
												>
													{row.time}
												</Typography>
											</Box>
										) : (
											<Typography
												className="para-3 text-secondary font-weight-400"
												sx={{ opacity: "50%" }}
											>{`No Contact Available`}</Typography>
										)}
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</TableContainer>
		</Box>
	);
};

export default Datatable;
