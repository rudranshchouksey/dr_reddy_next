import bannerImage from "../../../public/temp/our_capabilities.png";
import research from "../../../public/temp/research.jpg";
import one from "../../../public/temp/patient-needs/one.png"
import two from "../../../public/temp/patient-needs/two.png"
import three from "../../../public/temp/patient-needs/three.png"
import four from "../../../public/temp/patient-needs/four.png"
import resourceTwo from "../../../public/temp/patient-needs/resource-two.jpg"
import resourceThree from "../../../public/temp/patient-needs/resource-three.jpg"
import latestNewsOne from "../../../public/temp/patient-needs/latest-new-one.png"
import latestNewsTwo from "../../../public/temp/patient-needs/latest-news-two.png"

export const data = {
    title: "Who We Are",
    slug: "/who-we-are",
    sections: [
        {
            type: "hero_banner",
            fields: {
                headline: "Our Capabilities",
                sub_headline: "One-liner about this page",
                banner_image: bannerImage.src,
                identifier: "hero_banner_who_we_are",
            },
        },
        {
            type: "capabilities",
            fields: {
                headline: "Leveraging our capabilities to improve patient outcomes globally",
                link_text: "Partner with us",
                link_url: "#",
                identifier: "capabilities_who_we_are",
            },
        },
        {
            type: "key_pillars",
            fields: {
                headline: "Our Key Pillars",
                items: [
                    {
                        background_image: research.src,
                        headline: "Research & Development",
                        description:
                            "We integrate deep science and technology to develop innovative, accessible, and affordable therapies for patients worldwide.",
                        cta: {
                            url: "/research-and-development",
                            title: "Learn More",
                        },
                    },
                    {
                        background_image: resourceTwo.src,
                        headline: "Manufacturing & Supply Chain",
                        description:
                            "Our commitment to operational excellence and rigorous benchmarking drives our ability to deliver high-quality medicines to patients across 76 countries.",
                        cta: {
                            url: "/manufacturing-and-supply-chain",
                            title: "Learn More",
                        },
                    },
                    {
                        background_image: resourceThree.src,
                        headline: "Digitalisation",
                        description:
                            "We use advanced digital technologies to improve how we develop and produce medicines. This enhances our ability to deliver and promote them with greater speed, precision, and reach.",
                        cta: {
                            url: "/digitalisation",
                            title: "Learn More",
                        },
                    },
                ],
                identifier: "key_pillars_who_we_are",
            },
        },

        {
            type: "quality",
            fields: {
                headline: "Quality sets us apart",
                description: `Driven by science. Built on precision.
We are committed to quality at every stage, from development to manufacturing. Our skilled teams and advanced automation uphold the highest standards with consistency and care.`,
                video_url: "",
                video_title_text: "Leader’s POV",
                video_lead_text: `We strive to make the best
medications in the world accessible
to our patients`,
                video_author_info: "Phanimitra B, Chief Information Officer",
                identifier: "quality_who_we_are",
            },
        },
        {
            type: "patient_needs",
            fields: {
                headline: "Driven to bridge unmet patient needs",
                items: [
                    {
                        icon: one.src,
                        title: "Generics",
                        cta_url: "#",
                        cta_text: "Read More",
                    },
                    {
                        icon: two.src,
                        title: "Branded Generics",
                        cta_url: "#",
                        cta_text: "Read More",
                    },
                    {
                        icon: three.src,
                        title: "Biosimilars",
                        cta_url: "#",
                        cta_text: "Read More",
                    },
                    {
                        icon: four.src,
                        title: "Active Pharmaceutical Ingredients",
                        cta_url: "#",
                        cta_text: "Read More",
                    },
                ],
                identifier: "patient_needs_who_we_are",
            },
        },
        {
            type: "latest_news",
            fields: {
                headline: "Latest News",
                items: [
                    {
                        headline: `Dr. Reddy's Labs Switzerland Incorporates New Wholly-Owned Subsidiary in Finland`,
                        image_url: latestNewsTwo.src,
                        cta_text: "Read More",
                        cta_url: "#",
                    },
                    {
                        headline: `Dr. Reddy’s collaborates with Henlius to commercialize HLX15, a biosimilar to Darzalex® in the U.S. and Europe.`,
                        image_url: latestNewsOne.src,
                        cta_text: "Read More",
                        cta_url: "#",
                    },
                    {
                        headline: `Dr Reddy's Unit Ties Up With Shanghai Henlius Biotech`,
                        image_url: latestNewsTwo.src,
                        cta_text: "Read More",
                        cta_url: "#",
                    },
                ],
                identifier: "latest_news_who_we_are",
            },
        },
        {
            type: "medicine_future",
            fields: {
                headline: "Invest in the future of medicine",
                description:
                    "Be a part of our long-term growth strategy as we work to improve access, drive innovation, and reach 1.5 billion patients by 2030.",
                ctas: [
                    {
                        url: "#",
                        title: "Investors Page",
                    },
                    {
                        url: "#",
                        title: "Financial Reports",
                    },
                ],
                identifier: "footer_card",
            },
        },
    ],
};
