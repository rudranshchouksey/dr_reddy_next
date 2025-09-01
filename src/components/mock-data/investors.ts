import latestNewsOne from "../../../public/temp/patient-needs/latest-new-one.png"
import latestNewsTwo from "../../../public/temp/patient-needs/latest-news-two.png"


export const data = {
  title: "Investors",
  slug: "/investors",
  sections: [
    {
      type: "banner",
      fields: {
        image: 'investors.jpg',
        eyeborw: {
          event_type: 'Upcoming Event',
          date: '30 May, 2025'
        },
        title: "Annual General Meeting 2025",
        decription: "Join us on our annual investors meeting with Mr. G V Prasad leading this year’s processions. Get a look at what we did achieved in last fiscal year and what’s next on the horizon.",
        cta: [
          {
            url: "#",
            title: "Register"
          },
          {
            url: "#",
            title: "Know More"
          }
        ],
        identifier: "banner_investor"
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

    {
      type: "financials",
      fields: {
        headline: "Financials",
        cta: {
          link: "/investors/financials",
          title: "Know More"
        },
        therapybox: {
          image: "/investors-home.jpg",
          title: "Quarterly Reports",
          description: "Our integrated annual report for the FY 2024 - 2025, giving you a holistic view into our performance and impact this year and what we look forward to for the next fis...",
          cta: {
            link: "/investors/financials#quarterly-reports",
            title: "View Reports"
          }
        },
        link_cards: [
          {
            cta: {
              url: "/investors/financials#annual-reports",
              title: "Annual Reports"
            }
          },
          {
            cta: {
              url: "/investors/financials#sec-filings",
              title: "SEC Filings"
            }
          },
          {
            cta: {
              url: "/investors/financials#investor-decks",
              title: "Investor Decks"
            }
          }
        ],
        identifier: "financials_investors"
      }
    },

    {
      type: "shareholder_services",
      fields: {
        headline: "Shareholder Services",
        cta: {
          url: "/investors/shareholder-services",
          title: "Know More",
        },
        data_card: {
          description: "Dr. Reddy’s is a publicly listed pharmaceutical company traded on BSE, NSE and NYSE",
          data: [
            {
              title: "BSE",
              data: "500124",
              url: "https://www.nseindia.com/get-quotes/equity?symbol=DRREDDY"
            },
            {
              title: "NSE",
              data: "DRREDDY-EQ",
              url: "https://www.bseindia.com/stock-share-price/dr-reddys-laboratories-ltd/DRREDDY/500124/"
            },
            {
              title: "NYSE",
              data: "RDY",
              url: "https://www.nyse.com/quote/XNYS:RDY"
            }
          ]
        },
        link_cards: [
          {
            link: "#",
            title: "Disclosures under Reg 46 of SEBI LODR"
          },
          {
            link: "#",
            title: "Analyst Coverage"
          }
        ],
        identifier: "shareholder_services_investors"
      }
    },

    {
      type: "governance",
      fields: {
        headline: "Governance",
        cta: {
          url: "/investors/governance",
          title: "Know More"
        },
        cards: [
          {
            desc: "Company disclosures as per SEBI Regulation 46",
            cta: {
              href: "/investors/governance#reg-46-disclosures-",
            title: "Disclosures under Reg 46 of SEBI LODR",
            }
          },
          {
            desc: "Get in detail view at the annual general shareholder meeting, EGM and more",
            cta: {
              href: "/investors/governance#shareholder-meeting",
              title: "Shareholder Meeting",
            }
          },
          {
            desc: "Meet the board of directors and management team guiding our organisation.",
            cta: {
              href: "#",
              title: "Committees of the board",
            }
          },
          {
            desc: "Read and download policies and documents related to our Governance, ESG and other",
            cta: {
              href: "/investors/governance#policies--documents",
              title: "Policies & Documents",
            }
          },
          {
            desc: "A note of information for our shareholders and investors",
            cta: {
              href: "/investors/governance#information-to-stakeholders",
              title: "Information to the Stakeholders",
            }
          },
          {
            desc: "Read how we are complying to the New York Stock Exchange guidelines",
            cta: {
              href: "#",
              title: "NYSE Compliance",
            }
          },
        ],
        identifier: "governance_investor"
      }
    },

    {
      type: "investors_static",
      fields: {
        title: "Annual General Meeting 2025",
        identifier: "investors_static_fe"
      },
    },
    {
      type: "contact_team",
      fields: {
        headline: "Contact our Investor Relations Team",
        content: {
          sectionOne: {
            headline: "For Institutional Investors and Financial Analysts",
            cards: [
              {
                image: "/contact-two.jpg",
                name: "Richa Periwal",
                position: "Head of Corporate Analytics, Corporate Strategy & Investor Relations",
                phone: '+91 - 9836955288',
                email: "richaperiwal@drreddys.com"
              },
              {
                image: "/contact-one.jpg",
                name: "Aishwarya Sitharam",
                position: "Director & Investor Relations Lead",
                phone: "+91 - 9323648143",
                email: "aishwaryasitharam@drreddys.com"
              }
            ]
          },
          sectionTwo: {
            headline: "For Retail Investors and Shareholders",
            cards: [
              {
                title: "Secretarial Team Office",
                address: "8-2-337, Road No 3, Banjara Hills, Hyderabad, Telanagana - 500034",
                phone: "+91 040 4900 2222",
                Fax: '+91 040 4900 2999',
                Email: 'shares@drreddys.com'
              }
            ]
          }
        },
        identifier: "investors_contact_team"
      }
    },
    {
      type: "footer_form",
      fields: {
        identifier: "investors_footer_form"
      }
    }
  ]
};
