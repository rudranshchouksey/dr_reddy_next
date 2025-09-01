import bannerImage from "../../../public/temp/one.png";
import blueBanner from "../../../public/temp/blue_banner.png";
import mapImage from "../../../public/temp/blue_banner_map.png";

export const data = {
	title: "Research & Development",
	slug: "/research-and-development",
	sections: [
		{
			type: "hero_banner",
			fields: {
				title: "Our Capabilities",
				headline: "Research & Development",
				sub_headline:
					"We are a science-driven pharmaceutical company focused on accelerating access to healthcare solutions. Our 22 manufacturing units meet patient needs globally, while our 8 R&D centres develop innovative cures. We invest in technologies to improve the environmental and social impact of our products.",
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
						value: "Patents Filed (FY 22)",
					},
					{
						label: "1000+",
						value: "Paper Published",
					},
					{
						label: "150+",
						value: "Doctorates in R&D",
					},
				],
			},
		},

		{
			type: "paragraph",
			fields: {
				items : [
					{
						headline: "Our R&D Focus",
						description: "At the core of our R&D prowess is the Integrated Product Development Organisation (IPDO), at Bachupally, Hyderabad, India. The expansive campus of IPDO houses several laboratories with the most recent being the Nutraceutical R&D centre. These labs, powered by a diverse talent pool of scientists from leading institutions around the world. \n\nOur product development efforts drive a portfolio of more than 1,000 products enabled by our robust R&D team consisting of more than 150 doctorates."
					},
					{
						headline: "Future Focus",
						description: "We run pioneering projects at the cutting edge of drug development across all technologies and dosage forms. Our team has expertise across therapeutic areas and geographies for generics as well as APIs, biosimilars, OTC drugs and other differentiated products.\n\nAlong with our deep and diverse expertise across chemistry, engineering, biology and formulations, we are also exploring advanced manufacturing technologies, measurement, analytics & controls, modelling & simulation and digital innovation.\n\nIn short, our R&D capabilities play a key role in fulfilling our promise of addressing unmet patient needs, bringing expensive medicines within reach and helping patients manage disease better."
					},
					{
						headline: "Digital Science",
						description: "Our Digital science initiative helps give impetus to our Research and Development effort with data and analytics use cases across the development cycle. These use cases are aimed at achieving significant reduction in drug development cycle time, improvement of bio study success rate, cost savings to enable First-to-Market products, accelerating the R&D timeline, etc."
					}
				],
				identifier: "paragraph_content_how_we_work",
			}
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
}