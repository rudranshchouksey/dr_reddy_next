import bannerImage from "../../../public/temp/manufacturing-banner.png";
import blueBanner from "../../../public/temp/blue_banner.png";
import mapImage from "../../../public/temp/blue_banner_map.png";


export const data = {
  title: "Research & Development",
  slug: "/manufacturing-and-supply",
  sections: [
    {
      type: "hero_banner",
      fields: {
        title: "Our Capabilities",
        headline: "Manufacturing & Global Supply",
        sub_headline:
          "We manufacture complex APIs and 1,150+ drug master files across key areas like Oncology, Cardio-vascular, and Anti-Diabetes. Our teams ensure quality output from 22 facilities globally, providing timely supplies. Our API capability is based in 8 units, operated under cGMP and audited by bodies like the US FDA.",
        banner_image: bannerImage.src,
        identifier: "hero_banner_how_we_work",
      },
    },
    {
      type: "stats",
      fields: {
        number: 8,
        headline: "Global R&D Sites across 4 countries",
        countries: ["India", "USA", "Netherlands", "UK"],
        description:
          "Our research sites host top scientific minds working to make health accessible worldwide.",
        ctas: [
          {
            url: "#",
            title: "View Scientist videos",
          },
        ],
        identifier: "stats_how_we_work",
        banner_image: blueBanner.src,
        map_image: mapImage.src,
        stats: [
          {
            label: "1071",
            value: "Drug Master Files",
          },
          {
            label: "41%",
            value: "Reduced Energy Consumption",
          },
          {
            label: "30%",
            value: "Reduced Production Lead Time",
          },
        ],
      },
    },
    {
      type: "paragraph",
      fields: {
        identifier: "paragraph_content_how_we_work",
        items: [
          {
            headline: "Smart Operations",
            description:
              "The World Economic Forum has recognised our largest manufacturing facility in Bachupally, Hyderabad, as part of its Global Lighthouse Network.\n\nThe successful inclusion of our 25-year-old site in Hyderabad as a ‘Digital Lighthouse’ factory is a big milestone in our productivity improvement journey. We have seen significant financial and operational impact from the journey (From 2017 to 2021, we have seen a 56% increase in our factory output and a 30% reduction in production lead time). We are in the process of scaling and replicating this to the rest of our manufacturing network. We aspire to be the most efficient pharma operations in the world. Our productivity improvement and digitalisation efforts are key to staying competitive, meeting business imperatives, and meeting our ambitious ESG goals.\n\nBuilding such ‘factories of the future’ is integral to innovation and to build healthcare of the future.\n\nWe began our digitalisation journey four years ago with an ambitious programme to digitise our core. This involved upgrade of infrastructure and digitisation of processes for robust and comprehensive data capture. Real-time data and insights laid the foundation for Project ‘OpsNext’ which was initiated two years ago to transform the plant into an Industry 4.0-driven ‘Lighthouse’ factory as defined by the WEF. The site saw the deployment of six of the eight technologies of 4IR – Advanced Analytics, Digital Twins, Robotic Process Automation, Augmented/Virtual/Mixed Reality, Digital Performance Management and Industrial Internet of Things (IIoT). The OpsNext team identified 40+ business results linked use cases impacting various aspects of productivity such as customer service, quality, energy consumption, sustainability, equipment efficiency and people productivity. The company also invested heavily in building people capabilities such as digital and analytics translators, data scientists and data engineers. Our DnA business translators have become experts at identifying what needs improvement in the physical world, taking it to the digital world, solving it in the digital world, and bringing those recommendations back into the physical world for implementation. Our smart autonomous factories, managed with data and machine learning, are lowering pharma manufacturing costs, improving quality and increasing productivity.\n\nAs of October '22, our journey has already yielded significant results at the site – 43% manufacturing cost improvement, 30% reduction in production lead time, 41% energy consumption reduction, and significant dip in quality deviations.",
          },
        ],
      },
    },
    {
      type: "medicine_future",
      fields: {
        identifier: "footer_card",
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
      },
    },
  ],
};
