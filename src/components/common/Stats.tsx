import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";

const Stats = ({ stats }: { stats: { fields: { stat_label: string; stat_value: string } }[] }) => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
	return (
		<Box
			sx={{
				display: "flex",
				flexDirection: "row",
				justifyContent: { xs: "center", md: "space-around" },
				alignItems: "center",
				gap: { xs: 4, md: 2 },
				py: { xs: 4, md: 6 },
				px: { xs: 2, md: 4 },
				textAlign: "center",
				maxWidth: "1200px",
				margin: "0 auto",
				flexWrap: "wrap",
			}}
		>
			{isSmallScreen && (
				<>
					{(stats.length > 2) && stats.map((stat, index) => (
						<Box
							key={index}
							sx={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								minWidth: { xs: isSmallScreen && index == 0 ? "100%" : "auto", md: "200px" },
								flex: { xs: isSmallScreen && index == 0 ? "2" : "1", md: 1 },
								flexBasis: isSmallScreen && index == 0 ? "100%" : "50%"
							}}
							className={`stats${index}`}
						>
							<Typography
								sx={{
									fontSize: { xs: "3rem", md: "4rem" },
									fontWeight: 700,
									color: "var(--brand-100)",
									lineHeight: 1,
									mb: 1,
								}}
							>
								{stat.fields.stat_label}
							</Typography>
							<Typography
								sx={{
									fontSize: { xs: "1rem", md: "1.1rem" },
									fontWeight: 500,
									color: "var(--neutral-200)",
									lineHeight: 1.3,
									maxWidth: "180px",
								}}
							>
								{stat.fields.stat_value}
							</Typography>
						</Box>
					))}
					{(stats.length <= 2) && stats.map((stat, index) => (
						<Box
							key={index}
							sx={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								minWidth: { xs: "auto", md: "200px" },
								flex: { xs: "1", md: 1 },
								flexBasis: isSmallScreen && index == 0 ? "100%" : "50%"
							}}
							className={`stats${index}`}
						>
							<Typography
								sx={{
									fontSize: { xs: "3rem", md: "4rem" },
									fontWeight: 700,
									color: "var(--brand-100)",
									lineHeight: 1,
									mb: 1,
								}}
							>
								{stat.fields.stat_label}
							</Typography>
							<Typography
								sx={{
									fontSize: { xs: "1rem", md: "1.1rem" },
									fontWeight: 500,
									color: "var(--neutral-200)",
									lineHeight: 1.3,
									maxWidth: "180px",
								}}
							>
								{stat.fields.stat_value}
							</Typography>
						</Box>
					))}
				</>
			)}
			{!isSmallScreen && (
				<>
					{stats.map((stat, index) => (
						<Box
							key={index}
							sx={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								minWidth: { xs: "auto", md: "200px" },
								flex: { xs: "none", md: 1 },
								flexBasis: isSmallScreen && index == 0 ? "100%" : "50%"
							}}
							className={`stats${index}`}
						>
							<Typography
								sx={{
									fontSize: { xs: "3rem", md: "4rem" },
									fontWeight: 700,
									color: "var(--brand-100)",
									lineHeight: 1,
									mb: 1,
								}}
							>
								{stat.fields.stat_label}
							</Typography>
							<Typography
								sx={{
									fontSize: { xs: "1rem", md: "1.1rem" },
									fontWeight: 500,
									color: "var(--neutral-200)",
									lineHeight: 1.3,
									maxWidth: "180px",
								}}
							>
								{stat.fields.stat_value}
							</Typography>
						</Box>
					))}
				</>
			)}
		</Box>
	);
};

export default Stats;
