'use client';

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material"
import ReddyTypography from "@/components/common/ReddyTypography";
import phone from '@/assets/images/phone.svg'
import mail from '@/assets/images/email.png'


export type contactTeamProps = {
  headline: string,
  content: {
    sectionOne: {
      headline: string,
      cards: {
        image: string,
        name: string,
        position: string,
        phone: string,
        email: string
      }[]
    },
    sectionTwo: {
      headline: string,
      cards: {
        title: string,
        address: string,
        phone: string,
        Fax: string,
        Email: string
      }[]
    }
  }
}

const ContactTeam = ({ headline, content }: contactTeamProps) => {
  console.log(content)
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))
  return (
    <Box sx={{
      px: isSmallScreen ? "16px" : "64px",
      marginTop: isSmallScreen ? "120px" : "160px",
      marginBottom: isSmallScreen ? "120px" : "160px"
    }} >
      <ReddyTypography sx={{ mb: "64px" }} variant="H2">{headline}</ReddyTypography>
      <Box sx={{
        display: "flex",
        justifyContent: "space-between",
        flexDirection: isSmallScreen ? "column" : "row"
      }}>
        <Box>
          <ReddyTypography sx={{ mb: "72px", width: isSmallScreen ? "100%" : "60%" }} variant="H3">{content?.sectionOne?.headline}</ReddyTypography>
          {
            content?.sectionOne?.cards.map((item, key) => (
              <Box sx={{
                display: "flex",
                flexDirection: isSmallScreen ? "column" : "row",
                gap: "32px",
                mb: "97px",
              }} key={key}>
                <img src={item.image} alt={item.name} width='140px' height='140px' style={{ borderRadius: "100%", objectFit: "cover" }} />
                <Box>
                  <ReddyTypography sx={{ mb: "6px" }} variant="B1" fontWeight={700}>{item.name}</ReddyTypography>
                  <ReddyTypography sx={{ mb: "14px" }} variant="B3">{item.position}</ReddyTypography>
                  <Box sx={{
                    display: "flex",
                    flexDirection: isSmallScreen ? "column" : "row",
                    gap: "26px"
                  }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "3px" }}><img src={phone.src} alt={item.name} />{item.phone}</Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "3px" }}><img src={mail.src} alt={item.name} />{item.email}</Box>
                  </Box>
                </Box>
              </Box>
            ))
          }
        </Box>
        <Box>
          <ReddyTypography sx={{ mb: "64px", width: isSmallScreen ? "100%" : "60%" }} variant="H3">{content?.sectionTwo?.headline}</ReddyTypography>
          <Box>
            {
              content?.sectionTwo?.cards.map((item, key) => (
                <Box sx={{
                  backgroundColor: "#F5F5F5",
                  padding: "16px",
                  borderRadius: "8px"
                }} key={key}>
                  <ReddyTypography sx={{ mb: "24px" }} variant="B1" fontWeight={700}>{item.title}</ReddyTypography>
                  <ReddyTypography sx={{ mb: "18px" }} variant="B2">{item.address}</ReddyTypography>
                  <ReddyTypography sx={{ mb: "18px" }} variant="B2">Ph: {item.phone}</ReddyTypography>
                  <ReddyTypography sx={{ mb: "18px" }} variant="B2">Fax: {item.Fax}</ReddyTypography>
                  <ReddyTypography variant="B2">Email: {item.Email}</ReddyTypography>
                </Box>
              ))
            }
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default ContactTeam