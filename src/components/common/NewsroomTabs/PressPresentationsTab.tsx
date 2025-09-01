import React, { Fragment, useEffect, useRef, useState } from "react";
import { Box, Grid, Skeleton, Typography } from "@mui/material";
import { NewsTab } from "../NewsroomSectionTabs";
import FilterDropdown from "../Dropdown/FilterDropdown";
import { PressReleasesTypes } from "./PressReleasesTab";
import Button from "../Button/Button";
import CustomPagination from "../Button/Pagination";
import Link from "next/link";
import { RightArrowIcon } from "@/assets/images/svg/icons";

const PressPresentationsTab = ({ fields }: NewsTab) => {
	const [pressPresentationsList, setPressPresentationsList] = useState<
		PressReleasesTypes[]
	>([]);
	const [availableFilterYears, setAvailableFilterYears] = useState<string[]>(
		[]
	);
	const [totalPaginationPages, setTotalPaginationPages] = useState(1);
	const [totalPressPresentationCount, setTotalPressPresentationCount] =
		useState(0);
	const [selectedFilterYear, setSelectedFilterYear] = useState<string>("");
	const [currentPaginationPage, setCurrentPaginationPage] = useState(1);
	const [isPressPresentationsLoading, setIsPressPresentationsLoading] =
		useState(false);

	const yearDropdownOptions = [
		...availableFilterYears.map((year) => ({ label: year, value: year })),
	];
	const isFirstLoad = useRef(true);

	useEffect(() => {
		if (availableFilterYears.length > 0 && isFirstLoad.current) {
			const latestYear = [...availableFilterYears].sort(
				(a, b) => parseInt(b) - parseInt(a)
			)[0];
			setSelectedFilterYear(latestYear);
			setCurrentPaginationPage(1);
			isFirstLoad.current = false;
		}
	}, [availableFilterYears]);

	useEffect(() => {
		const fetchMediaNotes = async () => {
			setIsPressPresentationsLoading(true);
			try {
				const apiUrl = `api/content-listing?type=${fields.tab}&page=${currentPaginationPage}&year=${selectedFilterYear}`;
				const res = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`,
					{
						method: "GET",
						headers: { "Content-Type": "application/json" },
						cache: "no-store",
					}
				);
				const json = await res.json();

				setPressPresentationsList(json.data || []);
				setAvailableFilterYears(json.available_years || []);
				setTotalPaginationPages(json.total_pages || 1);
				setTotalPressPresentationCount(json.total_count || 0);
			} catch (error) {
				console.error("Error fetching media notes:", error);
			} finally {
				setIsPressPresentationsLoading(false);
				const timeout = setTimeout(() => {
					window.scrollTo({ top: 0, behavior: "smooth" });
				}, 0);
				return () => clearTimeout(timeout);
			}
		};

		fetchMediaNotes();
	}, [selectedFilterYear, currentPaginationPage, fields.tab]);

	const handleYearFilterChange = (year: string) => {
		if (year !== selectedFilterYear) {
			setSelectedFilterYear(year);
			setCurrentPaginationPage(1);
		}
	};

	return (
		<>
			<Box
				className="tabs-mobile-spacing"
				display={"flex"}
				justifyContent={"space-between"}
				alignItems={"center"}
			>
				<Typography
					className="para-3 text-gray font-weight-700"
					variant="body1"
				>{`All Presentations (${totalPressPresentationCount})`}</Typography>
				{yearDropdownOptions?.length > 0 && (
					<FilterDropdown
						menuOptions={yearDropdownOptions}
						onSelect={handleYearFilterChange}
						defaultValue={selectedFilterYear}
					/>
				)}
			</Box>

			<Grid
				container
				spacing={3}
				className="presentations-section tabs-mobile-spacing"
			>
				{isPressPresentationsLoading
					? Array.from({ length: 5 }).map((_, index) => (
							<Grid key={index} size={{ lg: 3, md: 3, xs: 12 }}>
								<Skeleton
									variant="rounded"
									sx={{
										borderRadius: 1.5,
										width: "100%",
										height: { xs: 80, lg: 150 },
									}}
								/>
							</Grid>
					  ))
					: pressPresentationsList.map((item, index) => (
							<Grid key={index} size={{ lg: 3, md: 3, xs: 12 }}>
								<Box className="quater-result-card">
									<Link
										className="mobile-link-arrow press-presentations-list-card"
										href={item.link}
										target="_blank"
									>
										<Box className="quater-result-card-title">
											<h3
												className="para-1 text-global"
												dangerouslySetInnerHTML={{ __html: item.title }}
											/>
											{/* <ArrowForwardIcon /> */}
											<RightArrowIcon
												height={25}
												width={25}
												fill_color="#5225B5"
											/>
										</Box>
										<Button
											variant="link_cta"
											hideOnMobile
											sx={{ maxWidth: "fit-content" }}
										>
											{"View"}
										</Button>
									</Link>
								</Box>
							</Grid>
					  ))}
			</Grid>

			{!isPressPresentationsLoading && totalPaginationPages > 1 && (
				<Box
					className="pagination-card"
					mb={8}
					display={"flex"}
					justifyContent={"end"}
				>
					<CustomPagination
						count={totalPaginationPages}
						boundaryCount={2}
						page={currentPaginationPage}
						onChange={(event, value) => setCurrentPaginationPage(value)}
					/>
				</Box>
			)}
		</>
	);
};

export default PressPresentationsTab;
