/* eslint-disable @next/next/no-img-element */
import {
  Box,
  // Link, 
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
// import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { ReadMoreButtonProps } from "@/components/common/ui/ReadMoreBtn";
import Button from "../Button/Button";
// import NextLink from "next/link";

interface HelpingCardProps extends Partial<ReadMoreButtonProps> {
  image: string;
  title: string;
  description: string;
};

const HelpingCard: React.FC<HelpingCardProps> = ({ image, title, description, btnText, link }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    // <Box className="helping-box" sx={{ display: "flex"}}>
    <Box className="helping-box" sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      {image && (
        <Box sx={{ height: { xs: "200px", lg: "320px" }, width: "100%", borderRadius: 2, overflow: "hidden" }}>
          <img
            src={image}
            alt={title}
            loading="lazy"
            style={{ height: "100%", width: "100%", objectFit: "cover", marginBottom: 0 }}
          />
        </Box>
      )}
      <Box className="helping-box-text" sx={{ marginTop: isMobile ? "16px" : "20px" }}>
        {/* <Link component={NextLink} href={link as string} className="helping-box-link title_link" sx={{ pb: 1 }} style={{ textDecoration: "none", color: "inherit" }}> */}
        <Typography variant="h4" className="h4 text-global font-weight-700" sx={{ mb: { sm: "6px !important", lg: "8px" } }}>
          {title}
          {/* <KeyboardArrowRightIcon /> */}
        </Typography>
        {/* </Link> */}
        <Typography className="para-2 text-secondary font-weight-400">{description}</Typography>
        {(btnText) && <Button variant="link_cta" hideOnMobile={true} href={link}>{btnText}</Button>}
      </Box>
    </Box>
  );
};

export default HelpingCard;
