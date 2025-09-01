import ReddyTypography from "@/components/common/ReddyTypography";
import { Box } from "@mui/material";
import RiveAnimation from "../RiveAnimation";
import Button from "../Button/Button";

type IconCardProps = {
  index?: number;
  revIcon: string,
  title: string,
  description?: string
  cta?: {
    text: string,
    url: string
  }
}

const IconCard = ({ index, revIcon, title, description, cta }: IconCardProps) => {
  return (
    <Box id={`riveAnimationCard${index}`} sx={{ borderRadius: "8px", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", backgroundColor: "var(--surface-300)" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <RiveAnimation
          src={revIcon}
          parentElementStyle={{ height: 48, width: 48 }}
          triggerId={`riveAnimationCard${index}`}
          playMode="hoverById"
        />

      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "4", marginTop: "32px" }}>
        <ReddyTypography variant="B1">{title}</ReddyTypography>
        <ReddyTypography variant="B3" color="#6A6A6A">{description}</ReddyTypography>
        {
          cta && <Button variant="link_cta" href={cta?.url}>{cta?.text}</Button>
        }
      </Box>
    </Box>
  )
}

export default IconCard;