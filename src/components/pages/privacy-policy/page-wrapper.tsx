import React from "react";
import Link from "next/link";
import { Box, List, ListItem, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import data from '@/components/mock-data/privecy-pages';
import "../../pages/terms-of-use/style.scss";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

export type ContentSectionBlock = {
	type: "content_section_block";
	fields: ContentSectionFields;
};

type ContentSectionFields = {
	headline?: string;
	description?: string;
	section: string;
	lists?: ListItem[];
};

type ListItem = {
	type: "list_items";
	fields: ListItemFields;
};

type ListItemFields = {
	headline?: string;
	title: string;
	description?: string;
	social_links?: SocialLink[];
};

type SocialLink = {
	type: "social_link_paragraph";
	fields: {
		cta: {
			url: string;
			title: string;
		}[];
	};
};

export type ContentSections = {
	content_sections: ContentSectionBlock[];
};

export default function PrivacyPolicyPageWrapper({
	content_sections,
}: ContentSections) {
	return (
		<>
			<Box className="privacy-policy">
				<Box className="terms-title">
					<Typography variant="h1">
						{content_sections?.[0]?.fields?.headline}
					</Typography>
				</Box>
				<Box className="term-condition-detail">
					{content_sections?.slice(1).map((section, index) => (
						<Box key={index} className="term-condition-information">
							<Typography variant="h2">{section.fields.headline}</Typography>
							{index !== 3 && (
								<Typography>{section.fields.description}</Typography>
							)}
							{Array.isArray(section.fields.lists) &&
								section.fields.lists?.length > 0 && (
									<>
										{index === 3 ? (
											section.fields.lists.map((item, key) => (
												<Box key={key} className="general-protection">
													<Typography variant="h3">
														{item.fields.title}
													</Typography>
													{item.fields.description && (
														<div
															className="p-tag-style"
															dangerouslySetInnerHTML={{
																__html: item.fields.description as string,
															}}
														/>
													)}
												</Box>
											))
										) : (
											<List>
												{section.fields.lists.map((item, key) => (
													<ListItem key={key}>
														{index > 1 ? (
															<>
																<Box className="privacy-notice-information">
																	<span>{item.fields.title}</span>
																	{item.fields.headline && (
																		<>
																			{index === 2 && (
																				<Link
																					target="_blank"
																					href={item.fields.headline}
																				>
																					<OpenInNewIcon />
																				</Link>
																			)}
																			{/* <Link target='_blank' href={item.fields.headline}><OpenInNewIcon /></Link>} */}
																		</>
																	)}
																</Box>
																<p
																	dangerouslySetInnerHTML={{
																		__html: item.fields.description as string,
																	}}
																/>
																{Array.isArray(item?.fields.social_links) &&
																	item?.fields.social_links?.length > 0 && (
																		<Box className="privacy-social-community">
																			{item?.fields?.social_links?.map(
																				(ele, key) => {
																					const cta = ele?.fields?.cta?.[0];
																					if (!cta?.url) return null;

																					return (
																						<React.Fragment key={key}>
																							<Link
																								target="_blank"
																								href={removeInternalPrefix(cta.url)}
																							>
																								{cta.title} <ChevronRightIcon />
																							</Link>
																						</React.Fragment>
																					);
																				}
																			)}
																		</Box>
																	)}
															</>
														) : (
															<>
																<span>{item.fields.title}</span>{" "}
																{item.fields.description}
															</>
														)}
													</ListItem>
												))}
											</List>
										)}
									</>
								)}
						</Box>
					))}
				</Box>
			</Box>
		</>
	);
}
