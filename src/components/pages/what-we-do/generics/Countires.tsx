/* eslint-disable @next/next/no-img-element */
'use client'

import ReddyAccordion from "@/components/common/accordion";
import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, useTheme, useMediaQuery, Typography } from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import Link from "next/link";
import '@/assets/styles/countries_generic.scss';

export type CountriesProps = {
  title: string;
  subtitle: string;
  flag_item: {
    fields: {
      flag: string,
      country_name: string,
      country_redirect_url: string,
    }
  }[]
}

const Countries = ({ title, subtitle, flag_item }: CountriesProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ mt: { xs: "95px", lg: "48px" }, paddingX: isSmallScreen ? "16px" : "40px" }}>
      <Box className="countries_generic" sx={{ width: "100%", backgroundColor: "var(--surface-500)" }}>
        <ReddyAccordion
          key={1}
          expandIcon={<></>}
          title={<>
            <Typography variant="h4" className={`${isSmallScreen ? "para-1" : "h4"} text-secondary font-weight-700`} sx={{ mb: 1 }} dangerouslySetInnerHTML={{ __html: title }} />
            <Typography variant="body1" className={`${isSmallScreen ? "para-3" : "para-2"} text-gray font-weight-400`} dangerouslySetInnerHTML={{ __html: subtitle }} />
          </>}
          index={1}
          expanded={true}
          onChange={() => { }}
          direction="down"
          style={{
            ".MuiAccordionSummary-content": {
              cursor: "default"
            }
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: isSmallScreen ? "1fr" : "repeat(4, 1fr)",
              gap: "16px",
              mt: { xs: "32px", lg: "24px" },
            }}
          >
            {flag_item.map((item, index) => {
              return (
                <Link href={item.fields.country_redirect_url} target="_blank" key={index} style={{
                  textDecoration: "none",
                  fontWeight: "bold",
                  color: "var(--brand-100)",
                  display: "flex",
                  gap: "8px",
                  alignItems: "center"
                }}>
                  <img src={item.fields.flag} alt={item.fields.country_name} width="32px" height="32px" style={{
                    borderRadius: "50%",
                    objectFit: "cover"
                  }} />
                  <ReddyTypography variant="B3" fontWeight={600}>{item.fields.country_name}</ReddyTypography>
                  {isSmallScreen && <ArrowOutwardRoundedIcon />}
                  {/* {isSmallScreen && <img src={ArrowOutwardRoundedIcon?.src} alt="arrow-icon" />} */}
                </Link>
              );
            })}
          </Box>
        </ReddyAccordion>
      </Box>
    </Box>
  )
}

export default Countries;