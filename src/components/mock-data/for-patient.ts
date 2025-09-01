export const data = {
  title: "For Patients",
  slug: "/for-patients",
  sections: [
    {
      type: "hero_banner",
      fields: {
        title: "For Patients",
        sub_title: "We aim to reach over 1.5 billion patients by 2030",
        banner_image: '/patientBanner.png',
        identifier: "hero_banner_for_patients",
      },
    },

    {
      type: "empowering_patient",
      fields: {
        headline: 'Empowering patients through dedicated programs',
        cta: [
          {
            url: "#",
            title: "Browse All Programs"
          }
        ],
        cards: [
          {
            image: '/patient1.jpg',
            title: "SPARSH",
            description: "Sparsh is a patient assistance program to help economically challenged patients complete chemotherapy treatment. The program serves those who suffer not only from the disease, but also from the burden of high-cost treatment. Having benefited over 6,000 patients, Sparsh has truly brought hope and health to underprivileged cancer patients."
          },
          {
            image: '/patient2.jpg',
            title: "CHEER - Compliance program for CKD patients",
            description: "Committed to Help, Educate and Encourage Renal patients (CHEER) is a support program to improve adherence to therapy for Chronic Kidney Disease (CKD) patients. The initiative touches every minor aspect of patients’ lives, and helps them understand and manage the condition better. Enrolled patients are advocated positive lifestyle changes related to nutrition and diet, to help them cope with emotional stress that often overwhelms them."
          },
          {
            image: '/patient3.jpg',
            title: "MITR - Lifestyle support program for cancer patients",
            description: "Committed to Help, Educate and Encourage Renal patients (CHEER) is a support program to improve adherence to therapy for Chronic Kidney Disease (CKD) patients. The initiative touches every minor aspect of patients’ lives, and helps them understand and manage the condition better. Enrolled patients are advocated positive lifestyle changes related to nutrition and diet, to help them cope with emotional stress that often overwhelms them."
          }
        ],
        identifier: "empowering_patient_for_patients"
      }
    },

    {
      type: "offer_range",
      fields: {
        title: "We offer a range of solutions across 9 therapeutic areas",
        labels: [
          {
            title: "Gastrointestinal"
          },
          {
            title: "Pain Management"
          },
          {
            title: "Oncology"
          },
          {
            title: "Cardiovascular"
          },
          {
            title: "Dermatology"
          },
          {
            title: "Diabetes"
          },
          {
            title: "Nephrology"
          },
          {
            title: "Urology"
          },
          {
            title: "Dental"
          }
        ],
        image: "/offer_range.png",
        identifier: "offer_range_for_patient"
      }
    },

    {
      type: "footer_card",
      fields: {
        headline: "Experiencing adverse effects?",
        description:
          "Report to our pharmacovigilance department for any allergic reactions or adverse effects that you might be facing. We’re here to assist you.",
        ctas: [
          {
            url: "#",
            title: "Report an effect",
          },
        ],
        identifier: "footer_card_for_patient",
      },
    },

    {
      type: 'learn_more',
      fields: {
        headline: "Learn more about what we do",
        lm_items: [
          {
            fields: {
              title: "Our businesses",
              description: "Explore how our businesses are shaping the future with innovation and impact.",
              cta: [
                {
                  title: "Learn More",
                  url: "#"
                }
              ]
            }
          },
          {
            fields: {
              title: "Work with us",
              description: "Join us to innovate, grow, and make a difference together.",
              cta: [
                {
                  title: "Learn More",
                  url: "#"
                }
              ]
            }
          }
        ],
        identifier: "learn_more_for_patient",
      }
    }
  ]
};
