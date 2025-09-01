'use client';

import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { Container } from "@mui/material";

export type LearnMoreProps = {
  headline: string,
  cta: {
    url: string,
    title: string
  }[]
}

const LearnMore = ({ headline, cta }: LearnMoreProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Container maxWidth="md" sx={{
      my: { xs: "95px", lg: "150px" },
      mx: "auto",
      marginTop: "120px", maxWidth: "900px",

    }}>
      <Box sx={{
        padding: isSmallScreen ? "40px 16px" : "36px 40px",
        display: "flex",
        alignItems: "center",
        flexDirection: isSmallScreen ? "column" : "row",
        justifyContent: "space-between",
        backgroundColor: "var(--surface-500)",
        borderRadius: "8px",
      }}>
        <ReddyTypography sx={{ width: isSmallScreen ? "100%" : "50%", marginBottom: isSmallScreen ? "32px" : "0", textAlign: isSmallScreen ? "center" : "left" }} variant="B2">{headline}</ReddyTypography>
        {
          cta.map((item, i) => (
            <Button key={i} variant="primary_button" href={removeInternalPrefix(item.url)}>{item.title}</Button>
          ))
        }
      </Box>
    </Container>
  )
}

export default LearnMore;