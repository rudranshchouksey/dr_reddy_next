import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";

const Cobe = () => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
	return (
		<>
			<Box
				display="flex"
				flexDirection={{ xs: "column", lg: "row" }}
				alignItems={{ xs: "left", lg: "center" }}
				justifyContent="space-between"
				pb="60px"
				mx={{ xs: 2, lg: 0 }}
			>
				<ReddyTypography variant="H2">
					{"Code of Business Conduct and Ethics (COBE)"}
				</ReddyTypography>
			</Box>
			<Box
				display="flex"
				gap={"50px"}
				flexDirection={isSmallScreen ? "column" : "row"}
				className="main-wrp"
			>
				<Box sx={{ flex: "1" }}>
					<img
						src="/cobe.png"
						alt="COBE"
						style={{
							objectFit: "contain",
							width: "100%",
							objectPosition: "top center",
						}}
					/>
				</Box>
				<Box sx={{ flex: "1" }}>
					<ReddyTypography variant="B2">
						Dr. Reddy’s Code of Business Conduct and Ethics serves as a guiding
						framework for ethical behavior, reflecting the organization’s
						purpose, values, and principles. The Code evolves with best
						practices while maintaining a steadfast commitment to integrity and
						sound judgment. Oversight of compliance is managed by the Chief
						Compliance Officer, who ensures the Code is communicated and adhered
						to, while senior management handles its day-to-day implementation.
						Dr. Reddy’s has additional and more detailed policies on several
						topics that are covered by the Code and are available on the
						Company’s Intranet portal, emphasizing the importance of good
						judgment, open communication, and shared responsibility across all
						levels of the organization. This Code applies to Dr. Reddy’s
						Laboratories Limited and its subsidiaries and affiliates and all
						members of the Board of Directors, full and part-time employees,
						Contractors, Third parties and Consultants of Dr. Reddy’s.
					</ReddyTypography>

					<Button
						variant="link_cta"
						// href="https://www.drreddys.com/media/983676/cobe-booklet-v40.pdf"
						href="https://www.drreddys.com/cms/sites/default/files/media-library/docs/cobe-booklet-v40.pdf"
						openInNewTab={true}
						sx={{ marginTop: "32px" }}
					>
						<ReddyTypography variant="B1">
							Code of Business Conduct and Ethics
						</ReddyTypography>
					</Button>
				</Box>
			</Box>
		</>
	);
};

export default Cobe;
