export const data = {
  title: "Branded Generics",
  slug: "/content-hub",
  sections: [
    {
      type: "banner",
      fields: {
        title: "Content Hub",
        decription: "Learn more about Dr.Reddy’s and the science behind our medicines",
        identifier: "banner_content_hub"
      }
    },
    {
      type: "featured",
      fields: {
        image: "/content-hub.png",
        tag: [
          {
            label: "Leader’s POV",
          },
          {
            label: "S2- EP3"
          }
        ],
        title: "In Conversation with Nirmala Raju about Biologics",
        description: "In our latest episode of Scientist in Spotlight, hear from our product development head what are the latest happenings and developments in the domain of biologics. ",
        cta: [
          {
            title: "Watch Full Episode",
            url: "#"
          }
        ],
        identifier: "featured_content_hub"
      }
    },
    {
      type: "slider_video",
      fields: {
        identifier: "slider_video_content_hub"
      }
    },

    {
      type: "slider_article",
      fields: {
        identifier: "slider_article_content_hub"
      }
    },
    {
      type: "footer_cards",
      fields: {
        headline: "Want more content ?",
        description: "Stay in touch with the latest happenings at Dr.Reddy’s through our Newsroom.",
        cta: [
          {
            url: "#",
            title: "To Newsroom"
          }
        ]
      }
    }
  ]
};
