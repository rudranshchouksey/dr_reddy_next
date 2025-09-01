/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Box, Grid, Typography, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";
import Desktop_Logo from "@/assets/images/Logo/desktop_logo.png";
// import Mobile_Logo from "@/assets/images/Logo/mobile_logo.png";
// import IndFlag from "@/assets/images/ind-flag.png";
import ArrowDropDownRoundedIcon from "@mui/icons-material/ArrowDropDownRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import "./Header.scss";
// import { countrySites } from "@/components/mock-data/header-data";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowMobile from '@/assets/images/Chevron- Down.png';
import { ArrowBackIosNew } from "@mui/icons-material";
import contryIcon from "@/assets/images/right-disable.png";
import { GlobeIcon, MenuIcon, SearchIcon, CancelIcon, YouTubeIcon, InstagramIcon, FacebookIcon, LinkedInIcon, TwitterIcon } from "@/assets/images/svg/icons";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import SearchPopup from "@/components/common/search/SearchPopup";

type NavItem = {
  title: string;
  url: string;
  children: NavItem[];
};

type CountriesItem = {
  title: string;
  flag_image: string;
  url: string;
}

type NavbarProps = {
  globalMenuData?: NavItem[];
  countrySitesData?: CountriesItem[];
  sidebarMenuData?: NavItem[];
};


export default function Navbar({
  globalMenuData = [],
  sidebarMenuData = [],
  countrySitesData = [],
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const path = usePathname();
  const [menuData, setMenuData] = useState<NavItem[]>(globalMenuData);
  const [sideBarData, setSideBarData] = useState<NavItem[]>(sidebarMenuData);
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [countriesData, setcountriesData] = useState<CountriesItem[]>(countrySitesData);
  const [isCountrySitesOpen, setIsCountrySitesOpen] = useState(false);

  // sticky scroll based header
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [headerClass, setHeaderClass] = useState('');

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  // const [menuData, setMenuData] = useState<NavItem[]>(globalMenuData);

  useEffect(() => {
    const shouldFetchGlobal = !globalMenuData?.length;
    const shouldFetchSidebar = !sideBarData?.length;
    const shouldFetchCountries = !countrySitesData?.length;

    if (shouldFetchGlobal || shouldFetchSidebar || shouldFetchCountries) {
      const fetchMenus = async () => {
        try {
          const [globalRes, sidebarRes, countryRes] = await Promise.all([
            shouldFetchGlobal
              ? fetch("/api/server-api-call?apiEndpoint=/api/global-navigation").then(res => res.json())
              : Promise.resolve(globalMenuData),
            shouldFetchSidebar
              ? fetch("/api/server-api-call?apiEndpoint=/api/side-bar-menu").then(res => res.json())
              : Promise.resolve(sideBarData),
            shouldFetchCountries
              ? fetch("/api/server-api-call?apiEndpoint=/api/country-sites").then(res => res.json())
              : Promise.resolve(countrySitesData),
          ]);

          if (shouldFetchGlobal) setMenuData(Object.values(globalRes));
          if (shouldFetchSidebar) setSideBarData(Object.values(sidebarRes));
          if (shouldFetchCountries) setcountriesData(Object.values(countryRes));
        } catch (error) {
          console.error("Failed to fetch one or more menus:", error);
        }
      };

      fetchMenus();
    } else {
      // hydrate with props if already available
      setMenuData(globalMenuData);
      setSideBarData(sideBarData);
      setcountriesData(countrySitesData);
    }
  }, []);

  // useEffect(() => {
  //   const fetchMenu = async () => {
  //     try {
  //       const res = await fetch(`/api/server-api-call?apiEndpoint=${"/api/global-navigation"}`, {
  //         method: "GET",
  //         headers: { "Content-Type": "application/json" },
  //         cache: "no-store",
  //       })

  //       const sideBarMenu = await fetch(`/api/server-api-call?apiEndpoint=${"/api/side-bar-menu"}`, {
  //         method: "GET",
  //         headers: { "Content-Type": "application/json" },
  //         cache: "no-store",
  //       })

  //       const countires = await fetch(`/api/server-api-call?apiEndpoint=${"/api/country-sites"}`, {
  //         method: "GET",
  //         headers: { "Content-Type": "application/json" },
  //         cache: "no-store",
  //       })


  //       if (!res.ok) throw new Error("Failed to fetch navigation data");

  //       const rawData = await res.json();
  //       const sideBarRawData = await sideBarMenu.json()
  //       const countriesRawData = await countires.json()
  //       const dataArray = Object.values(rawData) as NavItem[];
  //       const sideBarData = Object.values(sideBarRawData) as NavItem[]
  //       const countriesData = Object.values(countriesRawData) as CountriesItem[]

  //       setMenuData(dataArray);
  //       setSideBarData(sideBarData);
  //       setcountriesData(countriesData)
  //     } catch (err) {
  //       console.error("Navigation fetch error:", err);
  //     }
  //   };

  //   fetchMenu();

  // }, []);

  useEffect(() => {

    let ticking = false;

    const handleScroll = () => {
      const currentScrollTop = window.scrollY;

      if (currentScrollTop < 10)
        setHeaderClass('header-transparent')
      else
        setHeaderClass('header-bg')

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (currentScrollTop > lastScrollTop && currentScrollTop > 100) {
            // Scrolling down
            if (!isDesktopMenuOpen)
              setIsVisible(false);
          } else {
            // Scrolling up
            setIsVisible(true);
          }
          setLastScrollTop(currentScrollTop <= 0 ? 0 : currentScrollTop);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, [lastScrollTop, isDesktopMenuOpen]);

  useEffect(() => {
    setIsDesktopMenuOpen(false)
    const timeout = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);

    return () => clearTimeout(timeout);
  }, [path]);

  return (
    <>
      {path === "/" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.99, duration: 0.5 }}
          className="bg-pattern"
        ></motion.div>
      )}
      <header className={`header ${!isVisible ? "hide-navbar" : ""} ${headerClass}`}>
        <Box className="navbar-wrp">
          <Link className="logo" href="/">
            {/* <Image src={Logo} alt="My photo" /> */}
            {/* Mobile Logo */}
            {/* <div className="block md:hidden">
            <Image
              src={Mobile_Logo}
              alt="Mobile Logo"
              width={111}
              height={24}
              priority
            />
          </div> */}

            {/* Desktop Logo */}
            <div>
              <Image
                src={Desktop_Logo}
                alt="Desktop Logo"
                width={148}
                height={32}
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation Manu */}
          <nav className="menu-bar">
            {menuData.map((item, index) => (
              <Box key={index} className="menu-bar-item">
                <Link
                  href={(item?.children.length === 0) ? item.url : "#"}
                  onClick={(e) => {
                    if (item?.children.length > 0) e.preventDefault();
                  }}
                  className="dropdown-menu"
                >
                  {item.title}
                  {(item?.children.length > 0) ? <ArrowDropDownRoundedIcon /> : null}
                </Link>
                {(item?.children.length > 0) && (
                  <Box className="sub-menu">
                    {item.children.map((subMenu, key) => (
                      <Link
                        key={key}
                        className="dropdown-menu active"
                        href={subMenu.url}
                        // {...getFileLinkProps(subMenu.url)}
                      >
                        {subMenu.title}
                        {(subMenu.title === 'Careers') ? <ArrowOutwardRoundedIcon style={{ marginTop: "4px", marginLeft: "4px" }} className="no__rotation" /> : ''}
                      </Link>
                    ))}
                  </Box>
                )}
              </Box>
            ))}
          </nav>

          <Box className="menu-icons-wrp">
          <Box className="search" onClick={() => setIsSearchOpen(true)}>
  <SearchIcon />
</Box>
            <Box className="map">
              <GlobeIcon className="globe-icon-btn" />
              <Box className="language-menu">
                <Typography variant="h3">Country Sites</Typography>
                <Box className="language-menu-list">
                  <Grid container rowSpacing={2.5} columnSpacing={6}>
                    {countriesData.map((country, index) => (
                      <Grid key={index} size={{ xs: 4, sm: 4, md: 4, lg: 4 }}>
                        <Link
                          className="country-menu-link"
                          href={country.url}
                          target="_blank"
                          style={{ whiteSpace: "nowrap", color: "#5225B5" }}
                        >
                          <Box sx={{
                            padding: "2px"
                          }}>
                            <Image
                              src={country.flag_image}
                              alt="Ind Flag"
                              height={30}
                              width={30}
                              unoptimized
                              style={{ borderRadius: "50%" }}
                              className="desktop-flag-img"
                            />
                          </Box>
                          {country.title}
                          <ArrowOutwardRoundedIcon className="arrow-svg" />
                        </Link>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Box>
            </Box>
            <button aria-label="Menu" className="toggle-menu mobile-none" onClick={() => setIsDesktopMenuOpen(true)}>
              <MenuIcon className="w- h-" />
            </button>

            {isDesktopMenuOpen && (
              <AnimatePresence>
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "tween", duration: 0.3 }}
                  style={{
                    position: "fixed",
                    top: 0,
                    right: 0,
                    height: "100vh",
                    width: "100%",
                    maxWidth: "350px",
                    backgroundColor: "#5225B5",
                    color: "#fff",
                    zIndex: 1300,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "2rem 1.5rem",
                  }}
                >
                  {/* Close Button */}
                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Box
                      onClick={() => setIsDesktopMenuOpen(false)} style={{ cursor: "pointer" }}
                    >
                      <CancelIcon color="var(--neutral-500)" />
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 4, height: "100%" }}>
                    {sideBarData.map((item, key) => (
                      (item.title != 'Social Media') && (
                        <Link
                          key={key}
                          className="drawerItem"
                          href={removeInternalPrefix(item.url)}
                          onClick={() => setIsDesktopMenuOpen(false)}
                          style={{
                            color: "#fff",
                            fontSize: "1.2rem",
                            textDecoration: "none",
                            textAlign: "center"
                          }}
                        >

                          <ReddyTypography variant={isMobile ? "B3" : "H4"} sx={{ maxWidth: "388px", lineHeight: "120%", my: 2 }} color="var(--neutral-500)">
                            {item.title}
                          </ReddyTypography>
                        </Link>
                      )
                    ))}
                  </Box>

                  {sideBarData.map((item, index) =>
                    item.children && item.children.length === 5 ? (
                      <Box key={index} sx={{ display: "flex", gap: 3.5, pt: 4, alignItems: "center", borderTop: "1px solid #6B45C0", justifyContent: "center" }}>
                        {item.children.map((child, idx) => (
                          <Box key={idx}>
                            {child.title === "Youtube" ? (
                              <Link target="_blank" href={child.url} aria-label="YouTube">
                                <YouTubeIcon color='#B090F8' />
                              </Link>
                            ) : child.title === "Facebook" ? (
                              <Link target="_blank" href={child.url} aria-label="Facebook">
                                <FacebookIcon color='#B090F8' />
                              </Link>
                            ) : child.title === "X" ? (
                              <Link target="_blank" href={child.url} aria-label="Twitter">
                                <TwitterIcon color='#B090F8' />
                              </Link>
                            ) : child.title === "Instagram" ? (
                              <Link target="_blank" href={child.url} aria-label="Instagram">
                                <InstagramIcon color='#B090F8' />
                              </Link>
                            ) : child.title === "Linkedin" ? (
                              <Link target="_blank" href={child.url} aria-label="LinkedIn">
                                <LinkedInIcon color='#B090F8' />
                              </Link>
                            ) : null}
                          </Box>
                        ))}
                      </Box>
                    ) : null
                  )}



                </motion.div>
              </AnimatePresence>
            )}

            <button
              aria-label="Menu"
              className="toggle-menu desktop-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </Box>
        </Box>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              style={{
                position: "fixed",
                inset: 0,                  // top/right/bottom/left:0
                backgroundColor: "#5225B5",
                maxWidth: "100vw",
                zIndex: 1300,
              }}
            >
              <Box
                sx={{
                  paddingTop: "68px",
                  height: "100dvh",
                  overflowY: "auto",
                  WebkitOverflowScrolling: "touch",
                }}
                className="mobile-menu"
              >
                <nav>
                  <Box sx={{
                    borderBottom: "1px solid #8666CB",
                  }}>
                    {menuData.map((item, index) => {
                      const isOpen = activeIndex === index;

                      return (
                        <Box key={index} className="menu-bar-item">
                          <Box>
                            <Box
                              className="dropdown-menu"
                              onClick={() => setActiveIndex(isOpen ? null : index)}
                              sx={{
                                display: "flex",
                                justifyContent: "start",
                                alignItems: "center",
                                cursor: "pointer",
                                color: "#EAEAEA",
                                py: 1,
                                marginBottom: "15px"
                              }}
                            >
                              {item?.children?.length > 0 && (
                                <>
                                  <ReddyTypography variant="H4">{item.title}</ReddyTypography>

                                  <svg width="28" height="28" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", opacity: "80%", marginLeft: "5px" }}>
                                    <g clipPath="url(#clip0_7800_4516)">
                                      <path d="M9.40483 12.9504L4.6965 8.23377C4.61839 8.1563 4.55639 8.06413 4.51409 7.96258C4.47178 7.86103 4.45 7.75211 4.45 7.6421C4.45 7.53209 4.47178 7.42317 4.51409 7.32162C4.55639 7.22007 4.61839 7.1279 4.6965 7.05043C4.85263 6.89522 5.06384 6.80811 5.284 6.80811C5.50415 6.80811 5.71536 6.89522 5.8715 7.05043L10.0382 11.1754L14.1632 7.05043C14.3193 6.89522 14.5305 6.80811 14.7507 6.80811C14.9708 6.80811 15.182 6.89522 15.3382 7.05043C15.4169 7.12761 15.4795 7.21965 15.5225 7.32121C15.5654 7.42277 15.5877 7.53184 15.5882 7.6421C15.5877 7.75236 15.5654 7.86142 15.5225 7.96299C15.4795 8.06455 15.4169 8.15659 15.3382 8.23377L10.6298 12.9504C10.5518 13.035 10.4571 13.1025 10.3517 13.1487C10.2463 13.1949 10.1324 13.2187 10.0173 13.2187C9.90224 13.2187 9.78841 13.1949 9.68299 13.1487C9.57757 13.1025 9.48286 13.035 9.40483 12.9504Z" fill="#EAEAEA" />
                                    </g>
                                    <defs>
                                      <clipPath id="clip0_7800_4516">
                                        <rect width="20" height="20" fill="white" />
                                      </clipPath>
                                    </defs>
                                  </svg>
                                  {/* <ChevronUpArrowIcon style={{ transform: isOpen ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.2s", opacity: "80%" }} /> */}
                                </>
                              )}
                              {item?.children?.length <= 0 && (
                                <Link
                                  key={index}
                                  className="dropdown-menu active"
                                  href={item?.children?.length > 0 ? "#" : removeInternalPrefix(item.url)}
                                  onClick={() => setIsMenuOpen(false)}
                                  style={{
                                    display: "flex",
                                    flexDirection: "row"
                                  }}
                                >
                                  <ReddyTypography variant="H4" color="#eaeaea">{item.title}</ReddyTypography>
                                  {item?.children?.length > 0 && (
                                    <Image
                                      src={arrowMobile.src}
                                      alt="Toggle Dropdown"
                                      width={24}
                                      height={24}
                                      style={{
                                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                        transition: "transform 0.2s",
                                      }}
                                    />
                                  )}
                                </Link>
                              )}
                            </Box>

                            {isOpen && item?.children?.length > 0 && (
                              <Box className="sub-menu" sx={{ pl: 0, py: 0, pb: 2 }}>
                                {item.children.map((subMenu, key) => (
                                  <Link
                                    key={key}
                                    className="dropdown-menu active"
                                    href={subMenu.url}
                                    onClick={() => setIsMenuOpen(false)}
                                    style={{
                                      display: "block",
                                      marginBottom: "16px",
                                      color: "#EAEAEA",
                                      textDecoration: "none",
                                    }}
                                  >
                                    {subMenu.title}
                                  </Link>
                                ))}
                              </Box>
                            )}
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>

                  <Box sx={{
                    paddingY: "12px",
                    borderBottom: "1px solid #8666CB",
                    paddingTop: '12px',
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px"
                  }}>
                    {sideBarData.map((item, i) => (
                      <Link style={{
                        color: "#EAEAEA",
                      }} key={i} onClick={() => setIsMenuOpen(false)} href={removeInternalPrefix(item.url)}>
                        {(item.title != 'Social Media') && (
                          <ReddyTypography variant="B2" color="var(--neutral-500)">{item.title}</ReddyTypography>
                        )}
                      </Link>
                    ))}
                  </Box>

                  {/* Country Sites Trigger */}
                  <Box onClick={() => setIsCountrySitesOpen(true)} sx={{ cursor: "pointer", paddingTop: "12px" }}>
                    <ReddyTypography sx={{ color: "#EAEAEA", display: "flex", gap: "10px" }} variant="B3">Country Sites <img src={contryIcon.src} width="20" /> </ReddyTypography>
                  </Box>

                  {/* Country Sites Panel */}
                  <AnimatePresence>
                    {isCountrySitesOpen && (
                      <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        style={{
                          position: "fixed",
                          top: 0,
                          right: 0,
                          height: "100vh",
                          width: "100%",
                          backgroundColor: "#5225B5",
                          color: "#EAEAEA",
                          zIndex: 2000, // Higher than mobile menu
                          padding: "2rem 1.5rem",
                          overflowY: "auto",
                        }}
                      >
                        <Box sx={{ display: "flex", mb: 2, flexDirection: "column" }}>
                          <ArrowBackIosNew
                            onClick={() => setIsCountrySitesOpen(false)}
                            sx={{ cursor: "pointer", mb: 2 }}
                          />
                          <Typography variant="h6" sx={{ cursor: "pointer", mb: 2 }}>Country Sites</Typography>
                        </Box>

                        <Box>
                          {countriesData.map((country, index) => (

                            <Link
                              key={index}
                              href=""
                              target="_blank"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "25px",
                                textDecoration: "none",
                                color: "#fff",
                              }}
                            >
                              {country.flag_image && (
                                <Box style={{ marginRight: "1rem", borderRadius: "50%", background: "#fff", padding: "1px", display: "flex", alignItems: "center", justifyContent: "center" }}>

                                  <img
                                    src={country.flag_image}
                                    alt={country.title}
                                    height={24}
                                    width={24}
                                  // style={{ marginRight: "1rem", borderRadius: "50%" }}
                                  />
                                </Box>
                              )}
                              {country.title}
                            </Link>
                          ))}
                        </Box>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </nav>

                <Box className="nav-footer-mob" sx={{
                  mt: {
                    xs: 0,
                    md: 4
                  },
                  display: "flex",
                  gap: 2,
                  opacity: {
                    xs: 0,
                    md: 1
                  },
                  height: {
                    xs: 0,     // height for extra-small screens
                    sm: 0,     // small screens
                    md: "auto",     // medium screens
                  },
                }}>
                  <Link href="/" aria-label="YouTube"><YouTubeIcon /></Link>
                  <Link href="/" aria-label="Facebook"><FacebookIcon /></Link>
                  <Link href="/" aria-label="Twitter"><TwitterIcon /></Link>
                  <Link href="/" aria-label="Instagram"><InstagramIcon /></Link>
                  <Link href="/" aria-label="LinkedIn"><LinkedInIcon /></Link>
                </Box>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>

      </header>
      <SearchPopup isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
