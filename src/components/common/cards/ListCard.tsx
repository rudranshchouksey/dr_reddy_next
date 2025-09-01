import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, useTheme, useMediaQuery, SxProps, Theme } from "@mui/material";
import Button from "../Button/Button";
import '@/assets/styles/cards.scss'

type ListCardProps = {
  title: string;
  image?: string;
  description?: string;
  cta?: {
    text: string,
    url: string
  };
  sx?: SxProps<Theme>;
}

const ListCard = ({ title, description, cta, sx = {}, image }: ListCardProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box className="list-card" sx={{ borderRadius: "8px", padding: "16px", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: isSmallScreen ? "560px" : "328px", ...sx }}>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {image && (
          <Box sx={{ height: { xs: "200px", lg: "280px" }, width: "100%", borderRadius: 2, overflow: "hidden", mb: 2 }}>
            <img
              src={image}
              alt={title}
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover", marginBottom: 0 }}
            />
          </Box>
        )}
        <ReddyTypography sx={{ marginBottom: "6px" }} variant="B1" fontWeight={700}>{title}</ReddyTypography>
        <ReddyTypography sx={{ marginBottom: "16px" }} variant="B3" color="var(--neutral-200)">{description}</ReddyTypography>
        {cta && (
          <Button sx={{ width: "fit-content" }} variant="link_cta" href={cta?.url}>{cta?.text}</Button>
        )}
      </Box>
    </Box>
  )
}

export default ListCard;