/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
import React, { Ref, useEffect, useRef, useState } from 'react';
import { Box, Drawer, Grid, Skeleton, Typography } from '@mui/material';
import { useIsMobile } from '@/lib/hooks/useMobile';
import { LeadershipTabInfo } from './page-wrapper';
import { CancelIcon } from '@/assets/images/svg/icons';
import './Management.scss';
import { LeadershipProfile } from './Management';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

const MotionBoardDirectorBox = motion(Box);
const ITEMS_PER_PAGE = 12;

const BoardDirector: React.FC<LeadershipTabInfo> = ({ fields }) => {

    const isMobile = useIsMobile(575);
    const gridRef = useRef<HTMLDivElement>(null);
    const [profiles, setProfiles] = useState<LeadershipProfile[]>([]);
    const [loading, setLoading] = useState(false);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [isDrawerOpen, setDrawerOpen] = useState(false);

    const [popupStyle, setPopupStyle] = useState<{
        index: number;
        top: number;
        left: number;
        opacity: number | string;
        height: number | string;
        popupWidth: number | string;
    } | null>(null);

    const activeProfile = activeIndex !== null ? profiles[activeIndex] : null;

    // Fetch Profiles
    useEffect(() => {
        const fetchProfiles = async () => {
            setLoading(true);
            try {
                let allProfiles: LeadershipProfile[] = [];
                let page = 1;

                while (true) {
                    const apiUrl = `/api/board-of-directors?tab=${fields.tab}&page=${page}`;
                    const res = await fetch(
                        `/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`,
                        {
                            method: "GET",
                            headers: { "Content-Type": "application/json" },
                            cache: "no-store",
                        }
                    );

                    if (!res.ok) {
                        console.error(`Error fetching page ${page}:`, res.statusText);
                        break;
                    }

                    const json = await res.json();
                    const pageData: LeadershipProfile[] = json.data || [];
                    const perPage = json.per_page || ITEMS_PER_PAGE;

                    allProfiles = [...allProfiles, ...pageData];

                    if (pageData.length < perPage) {
                        break; // No more pages
                    }

                    page++;
                }

                setProfiles(allProfiles);
            } catch (err) {
                console.error("Failed to fetch Board Directors:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProfiles();
    }, [fields?.tab]);

    const handleProfileClick = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
        const newIndex = index === activeIndex ? null : index;
        setActiveIndex(newIndex);

        // Scroll the card to 95px from top (only on desktop)
        if (!isMobile && newIndex !== null) {
            const cardEl = e.currentTarget;
            const cardTop = cardEl.getBoundingClientRect().top + window.scrollY;
            const scrollTo = cardTop - 95; // offset of 50px from top

            window.scrollTo({
                top: scrollTo,
                behavior: 'smooth',
            });
        }

        if (!isMobile && newIndex !== null) {
            const grid = gridRef.current;
            if (!grid) return;

            const card = e.currentTarget;
            const columnCount = 4;
            const gap = 24;
            const gridRect = grid.getBoundingClientRect();
            const columnWidth = (gridRect.width - gap * (columnCount - 1)) / columnCount;
            const columnIndex = index % columnCount;
            const correctedColumn = Math.min(columnIndex, columnCount - 2);
            const leftOffset = correctedColumn * (columnWidth + gap);

            setPopupStyle({
                popupWidth: `${(2 * columnWidth) + gap}px`,
                index,
                left: leftOffset + 36,
                top: card.offsetTop + card.offsetHeight + 10,
                opacity: 1,
                height: 'auto',
            });
        } else {
            setDrawerOpen(newIndex !== null);
        }
    };

    const handleCloseDetails = () => {
        setActiveIndex(null);
        setDrawerOpen(false);
        setPopupStyle(null);
    };

    useEffect(() => {
        const handleResize = () => {
            if (popupStyle && activeIndex !== null && gridRef.current) {
                const card = gridRef.current.querySelectorAll('.management-member')[activeIndex] as HTMLElement;
                if (card) {
                    handleProfileClick(activeIndex, { currentTarget: card } as React.MouseEvent<HTMLDivElement>);
                }
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [popupStyle, activeIndex]);

    const { ref: boxRef, inView: boxInView } = useInViewOnce(0.1);

    return (
        <MotionBoardDirectorBox ref={boxRef as Ref<HTMLHeadingElement>} {...fadeInUp(boxInView)}>
            <Grid container spacing={3} ref={gridRef}>
                {loading ?
                    Array.from({ length: 10 }).map((_, idx) => (
                        <Grid key={idx} size={{ lg: 3, md: 4, xs: 12 }}>
                            <Skeleton variant="rounded" height={316} sx={{ borderRadius: 1.5 }} />
                        </Grid>
                    ))
                    : profiles.map((profile, index) => (
                        <Grid key={index} size={{ lg: 3, md: 4, xs: 12 }}>
                            <Box
                                className={`management-member ${activeIndex === index ? "member-active-card" : ""} ${activeIndex === null ? "member-active-card" : ""}`}
                                onClick={(e) => handleProfileClick(index, e)}
                                sx={{ cursor: "pointer" }}
                            >
                                <img src={profile.image} alt={`${profile.title}-image`} />
                                <Box className="member-information pointer-none">
                                    <Typography variant="h3" className="para-1 text-white font-weight-400" mb="2px">
                                        {profile.title}
                                    </Typography>
                                    <Typography className="para-4 text-neutral-400 font-weight-400">{profile.designation}</Typography>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
            </Grid>

            {popupStyle && activeProfile && (
                <Box
                    className="popup"
                    style={{
                        top: popupStyle.top,
                        left: popupStyle.left,
                        opacity: popupStyle.opacity,
                        height: popupStyle.height,
                        width: popupStyle.popupWidth,
                        position: 'absolute',
                        transition: 'all 0.3s ease',
                    }}
                >
                    <Box>
                        <Box display="flex" justifyContent="space-between" alignItems="center" position="relative">
                            <Typography className="para-1 font-weight-400 text-secondary">{activeProfile.title}</Typography>
                            <CancelIcon style={{ cursor: 'pointer', position: "absolute", top: "-12px", right: "-12px" }} onClick={handleCloseDetails} />
                        </Box>

                        <Typography
                            className="para-2 font-weight-400"
                            sx={{
                                color: "#000",
                                // overflow: "hidden",
                                // display: "-webkit-box",
                                // WebkitLineClamp: 8,
                                // WebkitBoxOrient: "vertical",
                            }}
                            my={2}
                            dangerouslySetInnerHTML={{ __html: activeProfile.bio }}
                        />

                        {/* <Button variant="link_cta" onClick={() => handleVideoOpen(activeProfile.video)}>
                            Watch Leader’s POV Video
                        </Button> */}
                    </Box>
                </Box>
            )}

            <Drawer
                anchor="bottom"
                open={isDrawerOpen}
                onClose={handleCloseDetails}
                className="member-profile-wrap"
                slotProps={{
                    paper: {
                        sx: {
                            top: "16px",
                        },
                    },
                }}
            >
                {activeProfile && (
                    <Box>
                        <Box className="member-close-icon" onClick={handleCloseDetails}>
                            <CancelIcon />
                        </Box>
                        <Box className="member-profile">
                            {/* <Box sx={{
                                borderRadius: "50%",
                                height: "32px",
                                width: "32px",
                                padding: "3px",
                                background: "#94949480;"
                            }}> */}
                            <img src={activeProfile.image} alt={`${activeProfile.title}-image`} />
                            {/* </Box> */}
                        </Box>
                        <Box className="member-personal-detail">
                            <Typography variant="h3" className="para-1 text-secondary font-weight-700">
                                {activeProfile.title}
                            </Typography>
                            <Typography component="span" className="text-global para-4 font-weight-400">
                                {activeProfile.designation}
                            </Typography>
                            <Typography
                                variant="h6"
                                className="para-3 text-global font-weight-700"
                                dangerouslySetInnerHTML={{ __html: activeProfile.bio }}
                            />
                        </Box>
                        <Box className="member-video tabs-mobile-spacing" pb="24px !important">
                            {/* <Button variant="link_cta" onClick={() => handleVideoOpen(activeProfile.video)}>
                                Watch Leader’s POV Video
                            </Button> */}
                        </Box>
                    </Box>
                )}
            </Drawer>

        </MotionBoardDirectorBox>
    );
};

export default BoardDirector;