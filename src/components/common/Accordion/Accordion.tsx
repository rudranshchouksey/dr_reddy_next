"use client";

import React from 'react';
import { Box } from '@mui/material'
import Accordion, { AccordionProps } from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { AddIcon, RemoveIcon } from '@/assets/images/svg/icons';
import "@/assets/styles/custom-accordion.scss";

type CustomAccordionProps = {
    keyIndex?: number | string;
    accordionKey?: string;
    className?: string;
    accordionTitle?: React.ReactNode | ((open: boolean) => React.ReactNode);
    accordionBody?: React.ReactNode | ((open: boolean) => React.ReactNode);
} & Partial<AccordionProps>;

const CustomAccordion: React.FC<CustomAccordionProps> = ({ keyIndex, accordionKey = '', className = "", accordionTitle, accordionBody, sx }) => {
    const [open, setOpen] = React.useState<boolean>(false);

    const handleToggle = () => {
        setOpen(prev => !prev);
    };

    const renderTitle = typeof accordionTitle === "function" ? accordionTitle(open) : accordionTitle;
    const renderBody = typeof accordionBody === "function" ? accordionBody(open) : accordionBody;

    return (<Box className={`custom-accordion ${className}`}>
        <Accordion
            key={keyIndex}
            expanded={open}
            onChange={handleToggle}
            data-accordion-key={accordionKey}
            sx={sx}
        >
            <AccordionSummary
                expandIcon={open ? <RemoveIcon fillColor="#6A6A6A" height={24} width={24} /> : <AddIcon fillColor="#6A6A6A" height={24} width={24} />}
                aria-controls={`panel-${accordionKey}-content`}
                id={`panel-${accordionKey}-header`}
            >
                {renderTitle}
            </AccordionSummary>
            <AccordionDetails>{renderBody}</AccordionDetails>
        </Accordion>

    </Box>);
}

export default CustomAccordion;