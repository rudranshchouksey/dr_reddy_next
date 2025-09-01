/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import "@/assets/styles/cards.scss";

type Variant = "small"  | "large" ;

type ShadowCardProps = {
  imageSrc: string;
  description?: string;
  title: string;
  label?: string[];
  variant?: Variant;
  className?: string;
};

const ShadowCard: React.FC<ShadowCardProps> = ({
  imageSrc,
  title,
  description,
  label,
  variant = "large",
  className = "",
}) => {
  
  const classMap: Record<Variant, string> = {
    small: "shadow-card--small",
    large: "shadow-card--large",
  };

  return (
    <div className={`shadow-card ${classMap[variant]} ${className}`}>
      <div className="shadow-card__image-wrapper shadow-card-height">
        <img src={imageSrc} alt="" className="shadow-card__img" />
      </div>
      <div className="shadow-card__content">
        {label && label.length > 0 && (
          <div className="shadow-card__labels">
            {label && label.length > 0 && (
              <div className="image-card__labels">
                <ReddyTypography variant="Tg">
                  {label.join(" | ")}
                </ReddyTypography>
              </div>
            )}
          </div>
        )}
        <ReddyTypography variant="B2" fontWeight={700}>
          {title}
        </ReddyTypography>
        <ReddyTypography variant="B3">
          {description}
        </ReddyTypography>
      </div>
    </div>
  );
};

export default ShadowCard;
