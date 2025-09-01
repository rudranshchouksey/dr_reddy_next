import Accordion from "@/components/common/Accordion/Accordion";
import Button from "@/components/common/Button/Button";
import CustomPagination from "@/components/common/Button/Pagination";
import PlayButton from "@/components/common/Button/PlayButton";
import Callouts from "@/components/common/Headers/Callouts";
import FooterCard from "@/components/common/Headers/FooterCard";
import PageHeader from "@/components/common/Headers/PageHeader";
import SectionHeader from "@/components/common/Headers/SectionHeader";
import { SampleFooterForm1, SampleFooterForm2 } from "@/components/SampleFooterForm";
import { Grid, Typography } from "@mui/material";
import { Box } from "@mui/system";
import Link from "next/link";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import VideoOverlayTextBlock from "@/components/common/VideoOverlayText/VideoOverlayTextCard";
import CarouselVideoTextBlock from "@/components/common/CarouselVideoTextBlock/CarouselVideoTextBlock";
import SummaryChart from "@/components/pages/shareholding-pattern/SummaryTabChart";
import UnpaidUnclaimedDividendTab from "../../components/pages/shareholding-pattern/UnpaidUnclaimedDividendTab";

export default function TestPage() {

    const LIST = [
        {
            "coutry_name": "India",
            "list": [
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "8-2-337, Road No. 3, Banjara Hills, Hyderabad - 500034",
                    "phone": "+91 40 4900 2900"
                },
                {
                    "office_type": "Registered Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "7-1-27, Ameerpet, Hyderabad - 500016",
                    "phone": "+91 40 2373 0888"
                },
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "Survey No. 42, APIIC, Industrial Area, Bachupally, Hyderabad - 500090",
                    "phone": "+91 40 2345 6789"
                },
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "Plot No. 110, Road No. 2, Banjara Hills, Hyderabad - 500034",
                    "phone": "+91 40 4900 2929"
                },
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "Plot No. 2, Survey No. 62, Phase III, IDA Jeedimetla, Hyderabad - 500055",
                    "phone": "+91 40 2783 4567"
                }
            ]
        },
        {
            "coutry_name": "Pakistan",
            "list": [
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "8-2-337, Road No. 3, Banjara Hills, Hyderabad - 500034",
                    "phone": "+91 40 4900 2900"
                },
                {
                    "office_type": "Registered Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "7-1-27, Ameerpet, Hyderabad - 500016",
                    "phone": "+91 40 2373 0888"
                },
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "Survey No. 42, APIIC, Industrial Area, Bachupally, Hyderabad - 500090",
                    "phone": "+91 40 2345 6789"
                },
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "Plot No. 110, Road No. 2, Banjara Hills, Hyderabad - 500034",
                    "phone": "+91 40 4900 2929"
                },
                {
                    "office_type": "Corporate Office",
                    "company": "Dr. Reddy’s Laboratories Ltd.",
                    "address": "Plot No. 2, Survey No. 62, Phase III, IDA Jeedimetla, Hyderabad - 500055",
                    "phone": "+91 40 2783 4567"
                }
            ]
        }
    ];

    return (<main>

        <UnpaidUnclaimedDividendTab />

        <Box sx={{ my: 5 }}>
            <SummaryChart />
        </Box>

        <Box sx={{ my: 5, display: "flex", justifyContent: "center", width: "100%" }}>
            <Button variant="primary_button">{"Add Text"}</Button>
        </Box>

        <Box sx={{ my: 5, display: "flex", justifyContent: "center", width: "100%" }}>
            <Button variant="secondary_button">{"Add Text"}</Button>
        </Box>

        <Box sx={{ my: 5, display: "flex", justifyContent: "center", width: "100%" }}>
            <Button mode="light" variant="link_cta">{"Link cta"}</Button>
            <Button mode="dark" variant="link_cta">{"Link cta"}</Button>
        </Box>

        <Box sx={{ my: 5, display: "flex", justifyContent: "center", width: "100%" }}>
            <Button variant="icon_button" direction="left" />
        </Box>
        <Box sx={{ my: 5, display: "flex", justifyContent: "center", width: "100%" }}>
            <Button variant="icon_button" direction="right" />
        </Box>

        <Box sx={{ my: 5, display: "flex", justifyContent: "center", width: "100%" }}>
            <PlayButton />
        </Box>

        <Box sx={{ my: 5, display: "flex", justifyContent: "center", width: "100%" }}>
            <CustomPagination
                count={5}
                boundaryCount={2}
            />
        </Box>

        <Box sx={{ my: 5 }}>
            <SectionHeader
                containerClass="main-wrp"
                title="Articles & Case Studies"
                description="Hear about Dr.Reddy’s work and culture from our Leadership"
                buttonText="View All"
            />
        </Box>

        <Box sx={{ my: 5 }}>
            <PageHeader
                header_type="desktop_main_left_aligned"
                containerClass="main-wrp"
                heroHeading="Content Hub"
                subtitle="Learn more about Dr.Reddy’s and the science behind our medicines"
            />
        </Box>

        <Box sx={{ my: 5 }}>
            <PageHeader
                header_type="desktop_inner"
                containerClass="main-wrp"
                title="Content Hub"
                heroHeading="Videos & Podcasts"
                subtitle="Hear the inner workings straight from our leaders and scientists"
            />
        </Box>

        <Box sx={{ my: 5 }}>
            <PageHeader
                header_type="desktop_main_center_aligned"
                containerClass="main-wrp"
                heroHeading="About Us"
            />
        </Box>

        <Box sx={{ my: 5 }}>
            <PageHeader
                header_type="desktop_investors"
                containerClass="main-wrp"
                title="Investors"
                heroHeading="Shareholder Services"
            />
        </Box>

        <Box className="main-wrp" sx={{ py: 5 }}>
            <Callouts
                variant="desktop_callout_purple"
                imageSrc="handshake.svg"
                title="Want more content?"
                subTitle="Stay in touch with the latest happenings at Dr.Reddy’s through our Newsroom"
                buttonText="Learn More"
                buttonLink="/"
            // mobileSize="mobile_large"
            />
        </Box>

        <Box className="main-wrp" sx={{ my: 5 }}>
            <Callouts
                variant="desktop_callout_grey"
                imageSrc="handshake.svg"
                title="Want more content?"
                subTitle="Stay in touch with the latest happenings at Dr.Reddy’s through our Newsroom"
                buttonText="Learn More"
                buttonLink="/"
            />
        </Box>

        <Box className="main-wrp" sx={{ my: 5 }}>
            <FooterCard>
                <SampleFooterForm1 />
            </FooterCard>
        </Box>

        <Box className="main-wrp" sx={{ my: 5 }}>
            <FooterCard>
                <SampleFooterForm2 />
            </FooterCard>
        </Box>

        <Box className="main-wrp" sx={{ my: 5 }}>
            {LIST.map((country, index) => (
                <Accordion
                    key={index}
                    accordionTitle={<Typography component="span">{country.coutry_name}</Typography>}
                    accordionBody={<Box>
                        <Grid container spacing={2}>
                            {country.list?.map((location, locIndex) => (
                                <Grid key={locIndex} size={{ lg: 4, xs: 12 }}>
                                    <Box className='india-office-location'>
                                        <Box className='india-corporate-office'>
                                            <Typography className='para-4 text-secondary'>{location.office_type}</Typography>
                                            <ContentCopyIcon />
                                        </Box>
                                        <Typography className='para-1 text-global'>{location.company}</Typography>
                                        <Typography variant='h4' className='para-3 text-gray'>{location.address}</Typography>
                                        <Link className='para-3 text-primary font-weight-700' href={`tel:${location.phone}`}>
                                            <CallOutlinedIcon /> {location.phone}
                                        </Link>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>}
                />
            ))}
        </Box>

        <Box className="main-wrp" sx={{ my: 5, bgcolor: "#000" }}>
            <VideoOverlayTextBlock
                titleTag="Leader’s POV"
                headingBody="We understand that quality and safety can<br/> have significant effect on patients’"
                subText="Deepak Sapra,<br/> CEO, API and Services"
            />
        </Box>

        <Box className="main-wrp" sx={{ my: 5, bgcolor: "#000" }}>
            <CarouselVideoTextBlock
                titleTag="Scientist in Spotlight"
                headingBody="Limited treatment options are driving us towards CAR T-cell therapies for cancer"
            />
        </Box>

    </main>);
}