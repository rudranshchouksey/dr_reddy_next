import { Box, Typography } from '@mui/material';
import React from 'react';
import '../../pages/terms-of-use/style.scss';

export interface ListItemFields {
  description: string;
  title: string;
  identifier: string;
}

export interface ListItemBlock {
  type: "list_items";
  fields: ListItemFields;
}

export interface ContentSectionFields {
  description: string;
  headline: string;
  lists: ListItemBlock[];
  identifier: string;
}

export interface ContentSectionBlock {
  type: "content_section_block";
  fields: ContentSectionFields;
}

export interface AccessibilityPageProps {
  content_sections: ContentSectionBlock[];
}

export default function AccessibilityPageWrapper({ content_sections }: AccessibilityPageProps) {
  return (<>
    <Box className='privacy-policy'>
      <Box className='terms-title'>
        <Typography variant='h1'>{content_sections?.[0]?.fields?.headline}</Typography>
      </Box>
      <Box className='term-condition-detail'>
        <Typography variant='h3'>{content_sections?.[0]?.fields?.description}</Typography>
        {content_sections?.[0]?.fields?.lists?.map((item, index) => (
          <Box key={index} className='term-condition-information'>
            <Typography variant='h2'>{item.fields.title}</Typography>
            <Typography>{item.fields.description}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  </>);
};