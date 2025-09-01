
import Img1 from '@/assets/images/top1.png';
import bevacizumab_image from '@/assets/images/bevacizumab_image.png';
import lenacapavir_image from '@/assets/images/lenacapavir_image.png';
import CoreImg from "@/assets/images/new-top-circle.png";
import helping1 from '@/assets/images/helping-1.png'
import generics_image from "@/assets/images/generics_image.png"
import branded_generics_image from "@/assets/images/branded_generics_image.png"
import biosimilars_image from "@/assets/images/biosimilars_image.png"
import apis_image from "@/assets/images/apis_image.png"
import novel_molecules_image from "@/assets/images/novel_molecules_image.png"
import consumer_health_image from "@/assets/images/consumer_health_image.png"
import leaders_image from "@/assets/images/leaders_image.png"
import MenImg1 from "@/assets/images/men-cancer-min.png"
import evenity_image from "@/assets/images/evenity_image.png"
import vonoparazan_image from "@/assets/images/vonoparazan_image.png"
import bixibat_image from "@/assets/images/bixibat_image.png"
import nestle_Image from "@/assets/images/nestle_Image.png"
import sanofi_Image from "@/assets/images/sanofi_Image.png"
import bell_media_image from "@/assets/images/bell_media_image.png"
import ceo_bg_image from "@/assets/images/ceo_bg_image.png"
import slide_image_1 from "@/assets/images/slide_image_1.png"
import slide_image_2 from "@/assets/images/slide_image_2.png"
import slide_image_3 from "@/assets/images/slide_image_3.png"
import banner_image_3 from "@/assets/images/banner_image_3.png"
import environment_bg_image from "@/assets/images/environment_bg_image.png"
import hub_image_1 from "@/assets/images/hub_image_1-min.png"
import hub_image_2 from "@/assets/images/hub_image_2-min.png"
import hub_image_3 from "@/assets/images/hub_image_3-min.png"

const homepageData = {
  SECTION_1: {
    title: "Good Health Can't Wait.",
    Image_Video: "/intro_video.mp4",
  },
  SECTION_2: {
    title: "Accelerating access to <br /> <span>affordable</span> and <span>innovative</span> medicines",
    listItems: [
      {
        imgPosition: "top",
        imgUrl: Img1.src,
        title: "Toripalimab",
        subTitle: "A new biological entity (NBE) for Nasopharyngeal carcinoma (NPC), in India.",
        subList: []
      },
      {
        subList: [
          {
            imgPosition: "left",
            imgUrl: bevacizumab_image.src,
            title: "Bevacizumab",
            subTitle: "Dr. Reddy's first approved and launched biosimilar in the UK.",
          },
          {
            imgPosition: "left",
            imgUrl: lenacapavir_image.src,
            title: "Lenacapavir",
            subTitle: "A long-acting injectable for HIV Prevention, in 120 low & middle income countries including India.",
          },
        ]
      }
    ],
  },
  SECTION_3: {
    title: "Our <span>Core Businesses </span>",
    subTitle1: `Our core businesses are Global Generics, Pharmaceutical Services & Active Ingredients (PSAI), OTC Products, and Biosimilars.`,
    subTitle2: `We are investing in innovation through Novel Molecules and in-licensing, and are building future drivers of growth with Consumer Healthcare.`,
    listItems: [
      {
        url: generics_image.src,
        name: "Generics",
        riv_file_url: "/animations/generic_medicine.riv"
      },
      {
        url: branded_generics_image.src,
        name: "Branded Generics",
        riv_file_url: "/animations/branded_generics.riv"
      },
      {
        url: apis_image.src,
        name: "APIs",
        riv_file_url: "/animations/api.riv"
      },
      {
        url: biosimilars_image.src,
        name: "Biosimilars",
        riv_file_url: "/animations/biosimilar.riv"
      },
      {
        url: novel_molecules_image.src,
        name: "Novel Molecules",
        riv_file_url: "/animations/novel_molecules.riv"
      },
      {
        url: consumer_health_image.src,
        name: "Consumer Health",
        riv_file_url: "/animations/consumer_health.riv"
      },
    ],
    image: CoreImg.src
  },
  SECTION_4: {
    title: "<span>Helping patients</span> navigate their treatment journey",
    listItems: [
      {
        image: helping1.src,
        title: "Vega Club",
        description: "Educates IBD patients through healthcare professionals on nutrition, exercise, and stress management, for symptom management.",
      },
      {
        image: helping1.src,
        title: "M-Free",
        description: "A comprehensive support system for patients using Nerviva, including onboarding to dedicated customer support.",
      },
      {
        image: helping1.src,
        title: "betaCare",
        description: "A Betapharm initiative offering free guidance to help patients and families navigate therapies and the healthcare system.",
      }
    ],
  },
  SECTION_5: {
    title: `Our efforts in the <span > fight against Cancer</span>`,
    card: {
      title: `Leader’s POV`,
      subTitle: `We continue to fight against cancer and making treatment accessible for all.`,
      desc: `Dr. Akhil Kumar, Chief Scientific Officer, Aurigene Oncology`,
      // bgImage: "/leaders_banner.mp4"
      bgImage: leaders_image.src
    },
  },
  SECTION_6: {
    listItems: [
      {
        url: MenImg1.src,
        title: "Aurigene Oncology",
        subTitle: "A drug discovery arm focussed on Cancer and Inflammatory Diseases",
        link: "/",
      },
      {
        url: "",
        title: "CAR-T Cell Therapy",
        subTitle: `India’s first BCMA CAR T-cell therapy trials for Multiple Myeloma.`,
        link: "",
      },
      {
        url: "",
        title: "Rituximab",
        subTitle: `World’s 1st Biosimilar for Non-Hodgkin Lymphoma and Rheumatoid Arthritis.`,
        link: "",
      },
      {
        url: "",
        title: "Imatinib",
        subTitle: "A small molecule inhibitor for Chronic Myelogenous Leukemia.",
        link: "",
      },
    ],
  },
  SECTION_7: {
    title: "We aim to touch over <span>1.5 Billion</span> <br />patients lives by 2030",
    learn_more_link: "",
    listItems: [
      {
        key: "Patients Reached (FY 24)",
        pre_counter_text: "~",
        value: "704",
        post_counter_text: "Mn",
      },
      {
        key: "Countries",
        pre_counter_text: "",
        value: "76",
        post_counter_text: ""
      },
      {
        key: "ANDAs",
        pre_counter_text: "",
        value: "325",
        post_counter_text: ""
      },
      {
        key: "DMFs Filed",
        pre_counter_text: "",
        value: "133",
        post_counter_text: ""
      },

    ],
  },
  SECTION_8: {
    title: "Our pioneering spirit <br /> drives us to bring products <span>First-to-Market</span>",
    listItems: [
      {
        url: evenity_image.src,
        title: "Evenity",
        subTitle: "A sclerostin inhibitor in India, for treating osteoporosis in postmenopausal women at high risk of fractures.",
        link: ""
      },
      {
        url: vonoparazan_image.src,
        title: "Vonoparazan (Vono)",
        subTitle: "A noval oral potassium competitive acid blocker (PCAB) for treating reflux esophagitis and other acid-related disorders, commercialised in India",
        link: ""
      },
      {
        url: bixibat_image.src,
        title: "Bixibat",
        subTitle: "A first-in-class drug for chronic constipation, launched in India",
        link: ""
      },
    ],
  },
  SECTION_9: {
    title: "Partnering to bring <span>accessible medicine</span>",
    listItems: [
      {
        url: nestle_Image.src,
        title: "A joint venture to bring nutraceutical brands to consumers in India.",
        link: ""
      },
      {
        url: sanofi_Image.src,
        title: "Distribution agreement for paediatric and adult vaccine brands in India.",
        link: ""
      },
      {
        url: bell_media_image.src,
        title: "Developing an injectable contraceptive for low-income regions in Asia and Africa.",
        link: ""
      }
    ],
  },
  SECTION_10: {
    card: {
      title: `Leader’s POV`,
      subTitle: `We continue to fight against cancer and making treatment accessible for all.`,
      desc: `Dr. Akhil Kumar, Chief Scientific Officer, Aurigene Oncology`,
      // bgImage: "/ceo_video.mp4",
      bgImage: ceo_bg_image.src
    },
  },
  SECTION_11: {
    title: "Innovating through <span>Deep Science</span> capabilities",
    subTitle1: `Our core businesses are Global Generics, Pharmaceutical Services & Active Ingredients (PSAI), OTC Products, and Biosimilars.`,
    subTitle2: `We are investing in innovation through Novel Molecules and in-licensing, and are building future drivers of growth with Consumer Healthcare.`,
    listItems: [
      {
        url: slide_image_1.src,
        title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
        subTitle: "Biologics are transforming patient centric treatment"
      },
      {
        url: slide_image_2.src,
        title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
        subTitle: "Innovate to deliver quality treatments faster & cheaper"
      },
      {
        url: slide_image_3.src,
        title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
        subTitle: "Limited treatment options are driving us towards CAR T-cell therapies for cancer"
      },
      {
        url: slide_image_2.src,
        title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
        subTitle: "Innovate to deliver quality treatments faster & cheaper"
      },
      {
        url: slide_image_3.src,
        title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
        subTitle: "Limited treatment options are driving us towards CAR T-cell therapies for cancer"
      },
      {
        url: slide_image_2.src,
        title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
        subTitle: "Innovate to deliver quality treatments faster & cheaper"
      },
      {
        url: slide_image_3.src,
        title: "Scientist in Spotlight with Dr. Nirmala Raju, Biologics",
        subTitle: "Limited treatment options are driving us towards CAR T-cell therapies for cancer"
      },
    ],
  },
  SECTION_12: {
    title: `Beyond Compliance: Our <span>Commitment to Quality</span>`,
    subTitle: `Our approach to quality is rooted in science, using strong systems, skilled teams, and advanced automation to ensure excellence from development to manufacturing.`,
    card: {
      title: `Leader’s POV`,
      subTitle: `We strive to make the best medications in the world accessible to our patients`,
      desc: `Phanimitra B, Chief Information Officer`,
      bgImage: banner_image_3.src
    },
  },
  SECTION_13: {
    title: `Sustainability, the path to <span className="text-green">maximal good</span>`,
    card: {
      badgeTitle: "Environment",
      imageSrc: environment_bg_image.src,
      title: "Water",
      subTitle: "By implementing initiatives such as wastewater recovery, grey water use, treated rainwater, raw water recycling, and air cleaning of AHU filters, we reduced freshwater consumption by ~70,000 KL from April to September 2023.",
    },
    listItems: [
      {
        badgeTitle: "Social Impact",
        title: "School Improvement Program",
        subTitle: "Jaswanth, a 10th grader at KARV, faced anxiety after his father's death. His mother turned to tailoring for support, inspiring him to improve his grades and pursue coding.",
        link: ""
      },
      {
        badgeTitle: "Social Impact",
        title: "Community Health Intervention Program",
        subTitle: "Bankapalli Anjalli, 23, improved her health during pregnancy with CHIP. Despite anemia, regular visits helped her blood pressure. She finds CHIP invaluable for pregnant women.",
        link: ""
      },
      {
        badgeTitle: "Social Impact",
        title: "GROW for people with disabilities",
        subTitle: "Trishna dreamed of the airline industry. At GROW PwD, she honed her skills and was hired by InterGlobe Aviation as a Customer Support Executive, earning ₹14,584 monthly.",
        link: ""
      },
    ],
  },
  SECTION_14: {
    title: "Content Hub",
    listItems: [
      {
        url: hub_image_1.src,
        title: "Deepdive | PDF",
        subTitle: "Peptides",
        desc: "Tiny proteins with big potential!",
      },
      {
        url: hub_image_2.src,
        title: "Molecules that matter | PDF",
        subTitle: "Bixibat",
        desc: "Targeted therapy for gut health",
      },
      {
        url: hub_image_3.src,
        title: "Deepdive | PDF",
        subTitle: "Migraine",
        desc: "Tiny proteins with big potential!",
      },
      {
        url: hub_image_1.src,
        title: "Deepdive | PDF",
        subTitle: "Peptides",
        desc: "Tiny proteins with big potential!",
      },
      {
        url: hub_image_2.src,
        title: "Molecules that matter | PDF",
        subTitle: "Bixibat",
        desc: "Targeted therapy for gut health",
      },
      {
        url: hub_image_3.src,
        title: "Deepdive | PDF",
        subTitle: "Migraine",
        desc: "Tiny proteins with big potential!",
      }
    ],
    view_more_link: "/content-hub"
  }
};

export default homepageData;
