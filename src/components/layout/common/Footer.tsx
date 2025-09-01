"use client";

import { Typography, Box, Grid, useTheme, useMediaQuery } from "@mui/material"
import Image from "next/image"
import Link from "next/link"
import FooterLogo from '@/assets/images/footer-logo.svg'
import { routes } from "@/utils/route"
import './Footer.scss'
import { useEffect, useState } from "react"
import ReddyTypography from "@/components/common/ReddyTypography"
import { YouTubeIcon, InstagramIcon, FacebookIcon, LinkedInIcon, TwitterIcon } from "@/assets/images/svg/icons";
import { removeInternalPrefix } from "@/utils/normalizeUrls";


type footerItem = {
  title: string;
  url: string;
  children: footerItem[];
};


export default function Footer() {

  const [footerData, setFooterData] = useState<footerItem[]>([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch(`/api/server-api-call?apiEndpoint=${"/api/global-footer"}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        })


        if (!res.ok) throw new Error("Failed to fetch navigation data");

        const rawData = await res.json();
        const dataArray = Object.values(rawData) as footerItem[];
        setFooterData(dataArray);
      } catch (err) {
        console.error("Navigation fetch error:", err);
      }
    };

    fetchMenu();
  }, []);

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();

  const copyrightText = `© ${currentYear} Dr. Reddy’s Laboratories Ltd. <br /> All rights reserved.`;

  return (
    <Box component='footer' className={`footer`}>
      <Box className="footer-menubar">
        <Grid container spacing={{ xs: 4, sm: 4, md: 6, lg: 8 }}>
          <Grid size={{ xs: 12, sm: 12, md: 5, lg: 4, xl: 4 }} >
            <Box className="footer-logo">
              <Link href={routes.homepage}>
                <Image src={FooterLogo} alt="My photo" />
              </Link>
              <Typography className="para-3 font-weight-400 text-neutral" dangerouslySetInnerHTML={{ __html: copyrightText }} />
            </Box>
          </Grid>

          {footerData.map((item, key) => {
            if (item.title === "Our Company" || item.title === "Quick Links") {
              return (
                <Grid key={key} size={{ xs: 12, sm: 12, md: 6, lg: 4, xl: 4 }}>
                  <Box className="footer-widget">
                    <Typography variant="h3" sx={{ fontFamily: "DRL Circular Book !important" }}>
                      {item.title}
                    </Typography>
                    <Box className="footer-widget-menu">
                      <Grid container>
                        {item.children.map((child, childKey) => (
                          <Grid key={childKey} size={{ xs: 6, sm: 6, md: 6, lg: 4 }}>
                            <Box className="footer-widget-menu-list">
                              {isMobile ? (
                                <Link target={(child.title === 'Careers' || child.title === 'Oncology') ? "_blank" : ""} href={child.url}><ReddyTypography variant="B2" color="var(--neutral-500)">{child.title}</ReddyTypography></Link>
                              ) : (
                                <Link target={(child.title === 'Careers' || child.title === 'Oncology') ? "_blank" : ""} href={child.url}><ReddyTypography variant="B3" color="var(--neutral-500)">{child.title}</ReddyTypography></Link>
                              )}
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </Box>
                </Grid>
              );
            }
          })}
        </Grid>
      </Box>

      <Box className="footer-wrp">
        <Box className="show-only-in-mobile">
          <Typography className="para-3 font-weight-400 text-neutral" dangerouslySetInnerHTML={{ __html: copyrightText }} />
        </Box>
        <Box className="footer-menu">
          {footerData.map((item) => {
            if (item.title === 'Policies') {
              return (
                item.children.map((item, key) => (
                  <Link target="_blank" key={key} href={removeInternalPrefix(item.url)}>
                    <ReddyTypography variant="B3" color="var(--neutral-500)">
                      {item.title}
                    </ReddyTypography>
                  </Link>
                ))
              );
            }
          })}

          {/* <Link target="_blank" key={key} href={removeInternalPrefix(item.url)}>
            <ReddyTypography variant="B3" color="var(--neutral-500)">
              {item.title}
            </ReddyTypography>
          </Link> */}
          <button className="cmp-revoke-consent">Manage Cookie Preferences</button>
        </Box>
        <Box className='copyright'>
          <Box className='spcial-icons'>
            {footerData.map((item, key) => {
              if (item.title === 'Social Media') {
                return (
                  <Box key={key} display="flex" gap={4}>
                    {item.children.map((child, idx) => (
                      <Box key={idx}>
                        {child.title === "Youtube" ? (
                          <Link target="_blank" href={child.url} aria-label="YouTube">
                            <YouTubeIcon color='#EAEAEA' />
                          </Link>
                        ) : child.title === "Facebook" ? (
                          <Link target="_blank" href={child.url} aria-label="Facebook">
                            <FacebookIcon color='#EAEAEA' />
                          </Link>
                        ) : child.title === "X" ? (
                          <Link target="_blank" href={child.url} aria-label="Twitter">
                            <TwitterIcon color='#EAEAEA' />
                          </Link>
                        ) : child.title === "Instagram" ? (
                          <Link target="_blank" href={child.url} aria-label="Instagram">
                            <InstagramIcon color='#EAEAEA' />
                          </Link>
                        ) : child.title === "Linkedin" ? (
                          <Link target="_blank" href={child.url} aria-label="LinkedIn">
                            <LinkedInIcon color='#EAEAEA' />
                          </Link>
                        ) : null}
                      </Box>
                    ))

                      // item.children.map((child, childKey) => {
                      //   let IconComponent = null;

                      //   switch (child.title) {
                      //     case 'Facebook':
                      //       IconComponent = FacebookIcon;
                      //       break;
                      //     case 'Instagram':
                      //       IconComponent = InstagramIcon;
                      //       break;
                      //     case 'Linkedin':
                      //       IconComponent = LinkedInIcon;
                      //       break;
                      //     case 'X':
                      //       IconComponent = TwitterIcon;
                      //       break;
                      //     case 'Youtube':
                      //       IconComponent = YouTubeIcon;
                      //       break;
                      //     default:
                      //       return null;
                      //   }

                      //   return (
                      //     <Link key={childKey} href={child.url} target="_blank" rel="noopener noreferrer">
                      //       <IconComponent fontSize="medium" />
                      //     </Link>
                      //   );
                    }
                  </Box>
                );
              }
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}