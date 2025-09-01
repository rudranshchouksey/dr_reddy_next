/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";
import "@/assets/styles/cards.scss";


type ContactDetailCardProps = {
  imageSrc: string;
  description: string;
  title: string;
  btnText: string;
  btnUrl: string;
  className?: string;
};

const ContactDetailCard: React.FC<ContactDetailCardProps> = ({
  imageSrc,
  title,
  description,
  btnText,
  btnUrl,
  className = "",
}) => {

  return (
    <div className={`image-card contact-detail ${className}`}>
      {imageSrc && (
        <div className="image-card__image-wrapper">
          <img src={imageSrc} alt={title} className="image-card__img" />
        </div>
      )}

      <div className="image-card__content">

        <ReddyTypography variant="B1" fontWeight={700}>
          {title}
        </ReddyTypography>

        <ReddyTypography variant="B2">
          {description}
        </ReddyTypography>

        <Button variant="primary_button" href={btnUrl}>{btnText}</Button>
      </div>
    </div>
  );
};

export default ContactDetailCard;
