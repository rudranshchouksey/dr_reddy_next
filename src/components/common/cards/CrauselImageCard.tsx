/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import "@/assets/styles/cards.scss";
import { Box } from "@mui/material";
import ReddyTypography from "../ReddyTypography";
import Button from "../Button/Button";


type Variant = "vertical" | "horizontal" | "fullWidth";

type ImageCardProps = {
  imageSrc: string;
  description?: string;
  title: string;
  label?: string;
  btnText1?: string;
  btnText2?: string;
  btnUrl1?: string;
  btnUrl2?: string;
  arrowBtnUrl?: string;
  variant?: Variant;
  className?: string;
  date?: string;
};

const VerticalCard: React.FC<ImageCardProps> = ({ imageSrc, label, title, arrowBtnUrl }) => {
  return (
    <Box className="vertical-crausel-card">
      <div style={{ backgroundImage: `url(${imageSrc})`, width: "100%", height:"100%", backgroundPosition: "center", backgroundSize: "cover", borderRadius: "8px" }}>
        <div className="overlay">
        <div className="content">
          <Box>
            {label && <ReddyTypography variant="Tg">{label}</ReddyTypography>}
            <ReddyTypography variant="B1">{title}</ReddyTypography>
          </Box>
          {arrowBtnUrl && <Button variant="icon_button" direction="right"  href={arrowBtnUrl}/>}
        </div>
        </div>
      </div>
    </Box>
  );
};

const HorizontalCard: React.FC<ImageCardProps> = ({
  imageSrc,
  label,
  title,
  description,
  btnText1,
  btnText2,
  btnUrl1,
  btnUrl2,
  date,
}) => {
  return (
    <Box className="horizontal-crausel-card">
      <img src={imageSrc} alt={title} />
      <Box className="content">
      <ReddyTypography variant="Tg">
        {label} {date && `| ${date}`}
        </ReddyTypography>
        <ReddyTypography variant="H3">{title}</ReddyTypography>
        {description && <ReddyTypography variant="H3">{description}</ReddyTypography>}
        <Box className="button-wrapper">
        {btnUrl1 && btnText1 && (
          <Button href={btnUrl1} variant="primary_button">
          {btnText1}
        </Button>
        )}
        {btnUrl2 && btnText2 && (
          <Button variant="secondary_button" href={btnUrl2}>{btnText2}</Button>
        )}
        </Box>
      </Box>
    </Box>
  );
};

const FullWidthCard: React.FC<ImageCardProps> = ({ imageSrc, title }) => {
  return (
    <Box className="full-crausel-card">
      <img src={imageSrc} alt={title} />
    </Box>
  );
};

const CrauselImageCard: React.FC<ImageCardProps> = (props) => {
  const { variant = "vertical" } = props;

  switch (variant) {
    case "horizontal":
      return <HorizontalCard {...props} />;
    case "fullWidth":
      return <FullWidthCard {...props} />;
    default:
      return <VerticalCard {...props} />;
  }
};

export default CrauselImageCard;
