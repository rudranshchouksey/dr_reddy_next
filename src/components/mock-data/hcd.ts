import latestNewsOne from "../../../public/temp/patient-needs/latest-new-one.png"
import latestNewsTwo from "../../../public/temp/patient-needs/latest-news-two.png"

export const data = {
  title: "For Health Care Professionals (HCPs)",
  slug: "/for-hcp",
  sections: [
    {
      type: "hero_banner",
      fields: {
        title: "For Health Care Professionals (HCPs)",
        sub_title: "Collaborating with healthcare professionals to advance patient care and innovation.",
        banner_image: '/hcp.png',
        identifier: "hero_banner_for_HCP",
      },
    },

    {
      type: "empowering_patient",
      fields: {
        headline: 'We are committed to help our patients through our programs',
        cta: [
          {
            url: "#",
            title: "Browse All Programs"
          }
        ],
        cards: [
          {
            image: '/patient1.jpg',
            title: "E-Hypertension Academy - Hypertension management program for CPs",
            description: "A collaboration with the Association of Physicians of India (API), the e-Hypertension Academy initiative aims to upgrade the knowledge and expertise of practicing physicians in the field of hypertension management. The modules covered in the certificate course are also webcasted in multiple locations across India."
          },
          {
            image: '/patient2.jpg',
            title: "PromOTE India - Cancer diagnosis initiative for Primary Health Physicians",
            description: "Conducted in association with the Indian Co-operative Oncology Network (ICON), PromOTE India (Promotion of Oncology Training and Education in India) is an initiative aimed at early detection and diagnosis of cancer. Primary health physicians are educated about early stage diagnosis and detection by eminent oncologists. The program also helps primary physicians understand latest treatment strategies in the field of oncology. Approved by the Ministry of Health and Family Welfare, PromOTE India is also conducted in medical colleges for MBBS and PG students."
          },
          {
            image: '/patient3.jpg',
            title: "Info-Jini - Knowledge support for doctors",
            description: "Info-jini is a unique service that provides valuable scientific information inputs to doctors. To help them keep pace with medical advancements, Info-jini gives doctors access to latest, evidence-based medical data required to make informed clinical decisions."
          }
        ],
        identifier: "empowering_patient_for_patients"
      }
    },

    {
      type: "spotlight_slider",
      fields: {
        headline: "Scientist in Spotlight",
        cta: [
          {
            url: "#",
            title: "Learn More",
          },
        ],
        slider_items: [
          {
            type: "slider_items",
            fields: {
              title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
              eyebrow: "Biologics are transforming patient centric treatment",
              background_video: "/spotlight-video.mp4",
              thumbnail: "/spotlight-thumbnil.png",
            },
          },
          {
            type: "slider_items",
            fields: {
              title: "Technology",
              eyebrow:"Innovate to deliver quality treatments faster & cheaper",
              background_video: "/spotlight-video.mp4",
              thumbnail: "/spotlight-thumbnil.png",
            },
          },
          {
            type: "slider_items",
            fields: {
              title: "Education",
              eyebrow: "Limited treatment options are driving us towards CAR T-cell therapies for cancer",
              background_video: "/spotlight-video.mp4",
              thumbnail: "/spotlight-thumbnil.png",
            },
          },
        ],
        identifier: "insight_slider_hcp"
      }
    },

    {
      type: "latest_news",
      fields: {
        headline: "Latest News",
        resources: [
          {
            fields: {
              title: `Dr. Reddy's Labs Switzerland Incorporates New Wholly-Owned Subsidiary in Finland`,
              image: latestNewsTwo.src,
              cta: [
                {
                  title: "Read More",
                  url: "#",
                }
              ]
            }
          },
          {
            fields: {
              title: `Dr. Reddy’s collaborates with Henlius to commercialize HLX15, a biosimilar to Darzalex® in the U.S. and Europe.`,
              image: latestNewsOne.src,
              cta: [
                {
                  title: "Read More",
                  url: "#",
                }
              ]
            }
          },
          {
            fields: {
              title: `Dr Reddy's Unit Ties Up With Shanghai Henlius Biotech`,
              image: latestNewsTwo.src,
              cta: [
                {
                  title: "Read More",
                  url: "#",
                }
              ]
            }
          },
        ],
        identifier: "latest_news_who_we_are",
      },
    },
  ]
};
