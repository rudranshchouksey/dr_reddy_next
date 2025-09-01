import React from "react";
import { Box, Typography } from "@mui/material";
import Grid2 from '@mui/material/Grid';


type StatItem = {
  value: string;
  label: string;
};

type StatBannerProps = {
  title: string;
  subtitle: string;
  stats: StatItem[];
  backgroundImageUrl?: string;
};

const StatBanner: React.FC<StatBannerProps> = ({
  title,
  subtitle,
  stats,
  backgroundImageUrl,
}) => {

  return (
    <Box
      sx={{
        position: "relative",
        backgroundImage: backgroundImageUrl
          ? `url(${backgroundImageUrl})`
          : "linear-gradient(to right, #7f00ff, #e100ff)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: 2,
        p: 4,
        color: "white",
        overflow: "hidden",
        minHeight: 200,
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.3)",
        }}
      />

      <Grid2
        container
        spacing={4}
        alignItems="center"
        justifyContent="space-between"
        sx={{ position: "relative", zIndex: 1 }}
      >
        <Grid2 size={{ xs: 12, md: 4 }}>
          <Typography variant="h3" component="div" fontWeight="bold">
            {title}
          </Typography>
          <Typography variant="subtitle1">{subtitle}</Typography>
        </Grid2>

        <Grid2
          size={{ xs: 12, md: 8 }}
          container
          spacing={4}
          justifyContent="flex-start"
        >
          {stats.map((stat, index) => (
            <Grid2 key={index}>
              <Typography variant="h4" fontWeight="bold">
                {stat.value}
              </Typography>
              <Typography variant="body2">{stat.label}</Typography>
            </Grid2>
          ))}
        </Grid2>
      </Grid2>
    </Box>
  );
};

export default StatBanner;
