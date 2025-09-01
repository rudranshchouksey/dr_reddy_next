"use client";

import React, { useEffect } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import TabListComponent from '@/components/common/TabListComponent';
import '@/components/pages/contact-us/style.scss';
import '@/components/pages/contact-us/style.scss';
import '@/components/pages/who-we-are/journey-timeline.scss';
import { replaceImageSrc } from '@/utils/normalizeUrls';
import { useIsMobile } from '@/lib/hooks/useMobile';

interface TimelineEntry {
    type: "timeline_data";
    fields: {
        td_cards: TimelineCard[];
        year: string;
        identifier: string;
    };
}

interface TimelineCard {
    type: "td_cards";
    fields: {
        detail: string;
        identifier: string;
    };
}

interface YearRange {
    type: "years_data";
    fields: {
        start_year: string;
        end_year: string;
        identifier: string;
    };
}

export type JourneyTimelineSectionProps = {
    timeline_data: TimelineEntry[];
    years_data: YearRange[];
};
const JourneyTimelineSection: React.FC<JourneyTimelineSectionProps> = ({ years_data, timeline_data }) => {

    const YEARS_LIST = years_data?.map((item) => ({ label: `${item.fields.start_year}-${item.fields.end_year}`, value: item.fields.start_year }))
    const [activeYear, setActiveYear] = React.useState<string>(YEARS_LIST[0].value);
    const isManualChangeRef = React.useRef(false);
    const isMobile = useIsMobile();

    const handleYearChange = (value: string) => {
        isManualChangeRef.current = true;
        setActiveYear(value);

        const section = document.getElementById(`timeline-${value}`);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        setTimeout(() => {
            isManualChangeRef.current = false;
        }, 1000);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (isMobile || isManualChangeRef.current) return;

            let closestYear = '';
            let closestOffset = Number.POSITIVE_INFINITY;

            timeline_data?.forEach((entry) => {
                const section = document.getElementById(`timeline-${entry.fields.year}`);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    const offset = Math.abs(rect.top);

                    if (rect.top >= 0 && offset < closestOffset) {
                        closestOffset = offset;
                        closestYear = entry.fields.year;
                    }
                }
            });

            const isValidYear = YEARS_LIST.some(({ value }) => value === closestYear);

            if (closestYear && closestYear !== activeYear && isValidYear) {
                setActiveYear(closestYear);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [timeline_data, activeYear, YEARS_LIST, isMobile]);

    return (<>
        <Box className='location-tab show-only-in-mobile years-menu'>
            <TabListComponent
                value={activeYear}
                list={YEARS_LIST}
                onChange={handleYearChange}
            />
        </Box>

        <Box className='main-wrp'>
            <Box className='our-journey-history'>
                <Box className='journey-year'>
                    {YEARS_LIST.map(({ label, value }, index) => {
                        const isActive = value === activeYear;

                        return (
                            <Box
                                key={index}
                                onClick={() => !isActive && handleYearChange(value)}
                                sx={{ cursor: isActive ? 'default' : 'pointer' }}
                            >
                                {isActive ? (
                                    <Box className="timeline-active-number">
                                        <Typography variant="h1" className="display-text font-weight-700">
                                            {label}
                                        </Typography>
                                        <Typography variant="h2" className="h2 font-weight-700">
                                            {label}
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Typography variant="h3" className="para-1 font-weight-700">
                                        {label}
                                    </Typography>
                                )}
                            </Box>
                        );
                    })}
                </Box>

                <Box>
                    {timeline_data.map((ele, index) => (
                        <Box key={index} className='journey-information' id={`timeline-${ele.fields.year}`} sx={{ paddingTop: { xs: "48px", lg: "100px" } }}>
                            <Box className='journey-timeline'>
                                <span></span>
                            </Box>
                            <Box className='journey-information-card'>
                                <hr />
                                <Typography variant='h4' className='h4 font-weight-700'>{ele.fields.year}</Typography>
                            </Box>
                            <Box className='journey-timeline-content-container'>
                                {/* for desktop */}
                                <Grid className="show-only-in-desktop" container spacing={2}>
                                    {ele.fields.td_cards.map((item, key) => (
                                        <Grid key={key} size={{ lg: 6 }}>
                                            <Box className='journey-timeline-content'>
                                                <div dangerouslySetInnerHTML={{ __html: replaceImageSrc(item.fields.detail) }} />
                                            </Box>
                                        </Grid>
                                    ))}
                                </Grid>

                                {/* for mobile */}
                                <Box className="show-only-in-mobile" sx={{ background: "#ffffff", paddingBottom: "10px" }}>
                                    <Box sx={{ overflowX: 'auto', display: 'flex', gap: 4, scrollSnapType: 'x mandatory', px: 1, width: "100%", paddingBottom: isMobile ? "10px" : "25px" }}>
                                        {ele.fields.td_cards.map((item, key) => (
                                            <Box key={key} className='journey-timeline-content' sx={{ minWidth: "90%" }}>
                                                <div dangerouslySetInnerHTML={{ __html: replaceImageSrc(item.fields.detail) }} />
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    </>);
};

export default JourneyTimelineSection;