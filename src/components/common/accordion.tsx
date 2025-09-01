/* eslint-disable @next/next/no-img-element */

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  SxProps,
  Theme,
} from '@mui/material';

import "@/assets/styles/accordion.scss";
import ReddyTypography from './ReddyTypography';


type Props = {
  title?: React.ReactNode;
  index: number,
  expanded: boolean,
  expandIcon: string | React.ReactNode,
  direction: "up" | "down",
  children?: React.ReactNode,
  onChange: () => void,
  style?: SxProps<Theme>;
  id?: string;
}

const ReddyAccordion = ({ children, title, index, expandIcon, expanded, direction, onChange, style, id }: Props) => {

  const renderExpandIcon = () => {
    if (typeof expandIcon === 'string') {
      return (
        <img
          src={expandIcon}
          alt="Expand"
          width={30}
          height={20}
          style={{
            marginTop: '12px',
            borderRadius: '8px',
            paddingLeft: '10px',
          }}
        />
      );
    }
    return expandIcon;
  };

  return (
    <Accordion key={index} id={id} sx={{
      flexDirection: direction == "up" ? "column-reverse" : "column", display: "flex", borderBottom: "1px solid #EAEAEA", boxShadow: "none", paddingBlock: "12px", margin: "0 !important",
      '&::before': { display: 'none' },
      'svg': { marginTop: '14px' }
      , ...style
    }} expanded={expanded}
      onChange={onChange}>
      <AccordionSummary sx={{ alignItems: "flex-start" }} expandIcon={renderExpandIcon()}>
        <ReddyTypography sx={{ margin: "0" }} fontWeight={600} variant={'H4'}>{title}</ReddyTypography>
      </AccordionSummary>
      <AccordionDetails>
        {children}
      </AccordionDetails>
    </Accordion>
  )

}

export default ReddyAccordion;