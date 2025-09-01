'use client'

import ParagraphComponent from "@/components/common/paragraph";
import { Container, useTheme, useMediaQuery } from "@mui/material";

export type StaticContentProps = {
  item: {
    fields: {
      headline?: string;
      description?: string;
    }
  }[];
};

const StaticContent = ({ item }: StaticContentProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Container maxWidth="md" sx={{ paddingInline: isSmallScreen ? "16px" : "64px", mt: { xs: "95px", lg: "76px" }, mb: { xs: "95px", lg: "150px" }, maxWidth: "900px" }}>
      {item.map((ele, index) => (
        <ParagraphComponent
          key={index}
          headline={ele.fields.headline ?? ""}
          description={ele.fields.description ?? ""}
          bottom_space={(item.length - 1) === index ? false : true}
        />
      ))}
    </Container>
  );
};

export default StaticContent;
