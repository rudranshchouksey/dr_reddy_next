export const data = {
  title: "Finances",
  slug: "/finances",

  sections: [
    {
      type: "banner",
      fields: {
        sub_headline: "Investors",
        title: "Financials",
        identifier: "banner_finances"
      }
    },

    {
      type: "tab_section",
      fields: {
        tabs: [
          {
            type: "tab_item",
            fields: {
              label: "Annual Reports",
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
              label: "Quarterly Reports"
            }
          },
          {
            fields: {
              label: "SEC Filings",
              data: [
               {
                type: "modal",
                fields: {
                  modal: [
                    {
                      fields: {
                        headline: "Safe Harbour Statement",
                      description: "The documents contain forward-looking statements, as defined in the U.S. Private Securities Litigation Reform Act of 1995 . We have based these forward-looking statements on our current expectations and projections about future events.\n\n Such statements involve known and unknown risks, uncertainties and other factors that may cause actual result to differ materially. Such factors include, but are not limited to, changes in general economic conditions, our ability to successfully implement our strategy, the market acceptance of and demand for our products, our growth and expansion, technological change and our exposure to market risks.\n\nBy their nature, these expectations and projections are only estimates and could be materially different from actual results in the future.\n\nThis communication is not an offer to sell or the solicitation of an offer to buy securities"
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
              label: "Investor Decks"
            }
          }
        ],
        identifier: "tabs_financies"
      }
    },

    {
      type: "footer_form",
      fields: {
        identifier: "investors_footer_form"
      }
    }
  ]
}