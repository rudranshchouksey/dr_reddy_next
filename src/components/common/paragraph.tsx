import { Box } from "@mui/material";
import ReddyTypography from "./ReddyTypography";

type Props = {
  headline?: string;
  description: string;
  bottom_space?: boolean;
};

const Paragraph = ({ headline, description, bottom_space = true }: Props) => {
  let decoded = "";

  try {
    decoded = JSON.parse(`"${description}"`);
  } catch {
    decoded = description;
  }

  const paragraphs = decoded.split("\n\n");

  return (
    <Box
      className="static_content"
      sx={{
        maxWidth: "1200px",
        margin: "0 auto",
        marginBottom: bottom_space ? "120px" : "0px",
      }}
    >
      {headline && (
        <ReddyTypography variant="H3" sx={{ textAlign: "center", marginBottom: { xs: "24px", lg: "28px" } }}>
          {headline}
        </ReddyTypography>
      )}

      <Box>
        {paragraphs.map((para, idx) => (
          <ReddyTypography
            key={idx}
            variant="B2"
            sx={{ color: "var(--neutral-200)", marginBottom: (paragraphs.length - idx) === idx ? "0px" : "24px" }}
          >
            {para}
          </ReddyTypography>
        ))}
      </Box>
    </Box>
  );
};

export default Paragraph;
