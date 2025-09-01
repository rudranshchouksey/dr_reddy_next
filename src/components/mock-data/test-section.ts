export const data = {
  title: "Test Section",
  slug: "/test-section",
  sections: [
    {
      type: "hero_banner",
      fields: {
        title: "Our Buisnessess",
        headline: "Page Title",
        sub_title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        sub_headline:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
        banner_image: '/branded-generic.png',
        identifier: "hero_banner_generics",
      },
    },

    {
      type: "paragraph",
      fields: {
        item: [
          {
            fields: {
              headline: "Section Title",
              description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. \n\nLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`
            }
          },
          {
            fields: {
              headline: "Section Title",
              description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. \n\nLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <img src="/test.png" alt="test"/> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`
            }
          },
        ],
        identifier: "paragraph_generics",
      }
    },

    {
      type: "learn_more",
      fields: {
        headline: "Learn more about our Biologics business",
        cta: {
          url: "#",
          text: "Biologics Website (USA)"
        },
        identifier: "learn_more_pharma"
      }
    },

    {
      type: "footer_card",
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
          identifier: "footer_card_our_buisnesses",
      },
  },
  ]
};
