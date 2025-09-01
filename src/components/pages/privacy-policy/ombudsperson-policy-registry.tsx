"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import "@/components/pages/terms-of-use/style.scss";

type SocialLinkParagraph = {
    type: "social_link_paragraph";
    fields: {
        identifier: string;
    };
};

type ListItem = {
    type: "list_items";
    fields: {
        title: string;
        description: string;
        identifier: string;
        social_links?: SocialLinkParagraph[];
    };
};

type ContentSectionBlock = {
    type: "content_section_block";
    fields: {
        headline: string;
        description: string;
        identifier: string;
        lists: ListItem[];
    };
};

export type OmbudspersonPolicyProps = {
    content_sections: ContentSectionBlock[];
};

export default function OmbudspersonPolicyPage({ content_sections }: OmbudspersonPolicyProps) {
    if (!content_sections?.length) return null;

    const [mainSection, ...sections] = content_sections;

    return (
        <Box className="ombudsperson-policy">
            <Box className="terms-title">
                <Typography
                    variant="h1"
                    dangerouslySetInnerHTML={{ __html: mainSection.fields.headline }}
                />
            </Box>

            <Box className="term-condition-detail">
                {sections.map((section, index) => (
                    <Box key={index} className="term-condition-information">
                        {section.fields.headline && (
                            <Typography
                                variant="h2"
                                dangerouslySetInnerHTML={{ __html: section.fields.headline }}
                            />
                        )}

                        {section.fields.description && (
                            <Typography
                                dangerouslySetInnerHTML={{ __html: section.fields.description }}
                            />
                        )}

                        {section.fields.lists?.length > 0 && (
                            <Box>
                                {section.fields.lists.map((item, key) => (
                                    <Box key={key} className="general-protection">
                                        {item.fields.title && (
                                            <Typography variant="h3">{item.fields.title}</Typography>
                                        )}
                                        {item.fields.description && (
                                            <p
                                                className="p-tag-style"
                                                dangerouslySetInnerHTML={{ __html: item.fields.description }}
                                            />
                                        )}
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Box>
                ))}
            </Box>
        </Box>
    );
}