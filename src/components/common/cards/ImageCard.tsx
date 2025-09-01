/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
// import AnchorButton from "@/components/common/Button/AnchorButton";
import "@/assets/styles/cards.scss";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import Button from "../Button/Button";

type Variant = "small" | "medium" | "large";

type ImageCardProps = {
  imageSrc?: string;
  description?: string;
  title?: string;
  label?: string[];
  btnText?: string;
  btnUrl?: string;
  variant?: Variant;
  className?: string;
};

const ImageCard: React.FC<ImageCardProps> = ({
  imageSrc,
  title,
  description,
  btnText,
  btnUrl,
  label,
  variant = "medium",
  className = "",
}) => {
  const classMap: Record<Variant, string> = {
    small: "image-card--small",
    medium: "image-card--medium",
    large: "image-card--large",
  };

  const isBtnUrl = removeInternalPrefix(btnUrl as string);

  return (
    <div className={`image-card ${classMap[variant]} ${className}`}>
      {imageSrc && (
        <div className="image-card__image-wrapper">
          <img src={imageSrc} alt={title} className="image-card__img" style={{objectPosition: "top center"}}/>
        </div>
      )}

      <div className="image-card__content">
        {Array.isArray(label) && label.length > 0 && (
          <div className="image-card__labels">
            <ReddyTypography variant="Tg">
              {label.join(" | ")}
            </ReddyTypography>
          </div>
        )}

        {title && <ReddyTypography variant="B1" fontWeight={700}>{title}</ReddyTypography>}
        {description && <ReddyTypography variant="B2" color="var(--neutral-200)">{description}</ReddyTypography>}

        {(isBtnUrl && btnText) && (
          // <AnchorButton url_link={isBtnUrl} url_text={btnText} />
          <Button variant="link_cta" href={isBtnUrl}>{btnText}</Button>
        )}
      </div>
    </div>
  );
};

export default ImageCard;
