export const data = {
  title: "Governance",
  slug: "/governance",

  sections: [
    {
      type: "banner",
      fields: {
        sub_headline: "Investors",
        title: "Governance",
        identifier: "banner_governance"
      }
    },

    {
      type: "tab_section",
      fields: {
        tabs: [
          {
            type: "tab_item",
            fields: {
              label: "Reg 46 Disclosures",
            }
          },
          {
            fields: {
              label: "Shareholder Meeting",
              data: [
                {
                  type: "banner",
                  fields: {
                    banner: [
                      {
                        fields: {
                          image: "/finance.jpg",
                        eyebrow: {
                          event_type: "PDF",
                          date: "30 May, 2025"
                        },
                        title: "Annual Report 2025",
                        decription: "Our integrated annual report for the FY 2024 - 2025, giving you a holistic view into our performance and impact this year and what we look forward to for the next fiscal year.",
                        cta: [
                          {
                            url: "#",
                            title: "View Report"
                          }
                        ],
                        }
                      }
                    ],
                    identifier: "banner_annual_report"
                  }
                },
                {
                  type: "tab_content",
                  title: "All Reports",
                  identifier: "tab_content_annual_reports"
                }
              ]
            }
          },
          {
            fields: {
              label: "Information to Stakeholders",
              data: [
               {
                type: "modal",
                fields: {
                  modal: [
                    {
                      fields: {
                        headline: "Information to Stakeholders",
                      description: "We have established several systems and procedures to disseminate relevant information to our stakeholders, including shareholders, analysts, suppliers, customers, employees and the society at large. The primary source of information is our corporate website www.drreddys.com. All official news releases and presentations made to institutional investors and analysts are posted on the website. Our quarterly and annual results are published in widely circulated national newspapers and local dailies. These updates are also released internationally through media and wires. In addition, we also maintain other electronic platforms through which we interface with customers, suppliers, field and non-field employees."
                      }
                    }
                  ],
                  fields: "modal_sec_filings"
                }
               }
              ],
            }
          },
          {
            fields: {
              label: "Committees of the Board",
              data: [
                {
                 type: "modal",
                 fields: {
                   modal: [
                     {
                       fields: {
                         headline: "Committees of the Board",
                       description: "Committees appointed by the Board focus on specific areas and take informed decisions within the framework of delegated authority, and make specific recommendations to the Board on matters in their areas or purview. All decisions and recommendations of the committees are placed before the Board for information or for approval."
                       }
                     }
                   ],
                   fields: "modal_sec_filings"
                 }
                },

                {
                  type: "accordion",
                  fields: {
                    accordion: [
                      {
                        fields: {
                          headline: "Board of Directors",
                        }
                      },
                      {
                        fields: {
                          headline: "Sustainability & Corporate Social Responsibility Committee",
                        }
                      },
                      {
                        fields: {
                          headline: "Audit Committee",
                        }
                      },
                      {
                        fields: {
                          headline: "Nomination, Governance and Compensation Committee",
                        }
                      },
                      {
                        fields: {
                          headline: "Risk Management Committee",
                        }
                      },
                      {
                        fields: {
                          headline: "Science, Technology and Operation Committee",
                        }
                      },
                      {
                        fields: {
                          headline: "Stakeholders’ Relationship Committee",
                        }
                      },
                      {
                        fields: {
                          headline: "Banking, Authorisation and Allotment Committee",
                        }
                      }
                    ],
                    fields: "modal_sec_filings"
                  }
                 }
               ],
            }
          },

          {
            fields: {
              label: "Policies & Documents",
              sub_tabs: [
                { fields: { label: "Policies" } },
                { fields: { label: "Documents" } },
                { fields: { label: "Certificate" } }
              ]
            }
          },
          {
            fields: {
              label: "Ombudsperson",
              data: [
                {
                  type: "modal",
                  fields: {
                    modal: [
                      {
                        fields: {
                          headline: "Ombudsperson",
                          description: "The Ombudsperson policy outlines the procedures and responsibilities of the Ombudsperson in addressing concerns and complaints within the organization. This policy ensures that all employees have access to a neutral party who can facilitate discussions and resolve conflicts in a fair and confidential manner. It emphasizes the importance of open communication and provides a structured approach for individuals to voice their issues without fear of retaliation."
                        }
                      }
                    ]
                  }
                },
                {
                  type: "cards",
                  fields: {
                    cards: [
                      {
                        fields: {
                          headline: "Ombudsperson Policy",
                          type: "pdf",
                          date: "30 May, 2025",
                          file_link: "https://www.drreddys.com/cms/cms/sites/default/files/2021-12/Ombudsperson.pdf"
                        }
                      },
                      {
                        fields: {
                          headline: "Ombudsperson Reporting",
                          type: "Outlink",
                          date: "",
                          file_link: "https://secure.ethicspoint.eu/domain/media/en/gui/107510/index.html"
                        }
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            fields: {
              label: "Compliance with NYSE"
            }
          },
          {
            fields: {
              label: "Stock Exchange Intimation"
            }
          },
          {
            fields: {
              label: "Internal Control Systems",
              data: [
                {
                 type: "modal",
                 fields: {
                   modal: [
                     {
                       fields: {
                         headline: "Internal Control Systems",
                       description: "Dr. Reddy's has robust internal systems and processes in place for the smooth conduct of our businesses. Our internal control systems are regularly checked by both external and internal auditors, who have access to all records and information about our company. The Board and the management review the findings and recommendations of the auditors and take corrective actions wherever necessary.We have appointed S R Batliboi & Associates as independent auditors for financials under Indian GAAP (Generally Accepted Accounting Principles) and the International Financial Reporting Standards (IFRS). We also maintain a system of internal controls designed to provide reasonable assurance regarding the effectiveness and efficiency of operations, the adequacy of safeguards for assets, the reliability of financial and non-financial reporting, and compliance with applicable laws and regulations.Dr. Reddy’s is the first manufacturing company in India, and one of the first in Asia, to be Sarbanes-Oxley certified on June 1 2006."
                       }
                     }
                   ],
                   fields: "modal_sec_filings"
                 }
                }
               ],
            }
          },
        ],
        identifier: "tabs_governance"
      }
    }
  ]
}