"use client";

import React from "react";
import MuiButton, { ButtonProps as MuiButtonProps } from '@mui/material/Button';
import { Box } from "@mui/material";
import "@/assets/styles/button-style.scss";
import Link from "next/link";
import { LeftArrowIcon, RightArrowIcon } from "@/assets/images/svg/icons";
import { getFileLinkProps, removeInternalPrefix } from "@/utils/normalizeUrls";

export type CustomVariant = "primary_button" | "secondary_button" | "link_cta" | "icon_button" | "link_cta_bright_purple";
type Direction = "left" | "right";
type Mode = "light" | "dark";

export type ButtonProps = {
    variant?: CustomVariant;
    direction?: Direction;
    isDisabled?: boolean;
    children?: React.ReactNode;
    className?: string;
    endIcon?: React.ReactNode;
    href?: string;
    openInNewTab?: boolean;
    hideOnMobile?: boolean;
    showOnMobile?: boolean;
    mode?: Mode;
} & Omit<MuiButtonProps, "variant" | "disabled" | "className" | "endIcon">;

const Button: React.FC<ButtonProps> = ({
    variant = "primary_button",
    isDisabled,
    direction,
    children,
    className = "",
    endIcon = <RightArrowIcon className="right-arrow-icon" />,
    href,
    openInNewTab = false,
    hideOnMobile = false,
    showOnMobile = false,
    mode = "light",
    ...props
}) => {

    const variantMap: Record<CustomVariant, MuiButtonProps["variant"]> = {
        primary_button: "contained",
        secondary_button: "text",
        link_cta: "text",
        icon_button: "text",
        link_cta_bright_purple: "text",
    };

    const classMap: Record<CustomVariant, string> = {
        primary_button: "primary-btn",
        secondary_button: "secondary-btn",
        link_cta: "link-cta-btn",
        icon_button: "icon-btn",
        link_cta_bright_purple: "link-cta-bright-purple-btn",
    };

    const directionMap: Record<Direction, React.ReactNode> = {
        left: <LeftArrowIcon className="left-arrow-icon" />,
        right: <RightArrowIcon className="right-arrow-icon" />,
    };

    const muiVariant = variantMap[variant];
    const btnClass = classMap[variant];

    const iconButtonContent = direction ? directionMap[direction] : null;

    const newHref = removeInternalPrefix(href as string);

    const linkProps = newHref
        ? {
            component: Link,
            target: openInNewTab ? "_blank" : undefined,
            rel: openInNewTab ? "noopener noreferrer" : undefined,
            ...getFileLinkProps(newHref),
        } : {};

    const showBtn = (newHref !== '/empty');

    
    return (showBtn ?
        <Box className={`default-btn-style ${hideOnMobile ? "btn-hide-on-mobile" : ""} ${showOnMobile ? "btn-show-on-mobile" : ""}`}>
            <MuiButton
                variant={muiVariant}
                disableElevation
                disableRipple
                disabled={isDisabled}
                className={`para-3 ${variant !== "link_cta_bright_purple" ? "text-primary" : ""} font-weight-700 ${btnClass} ${isDisabled ? "disabled-btn" : ""} ${className} ${mode}`}
                {...(variant !== "icon_button" ? { endIcon: endIcon ?? <RightArrowIcon className="right-arrow-icon" /> } : {})}
                {...linkProps}
                {...props}
            >
                {variant === "icon_button" ? iconButtonContent : children}
            </MuiButton>
        </Box> : null
    );
};

export default Button;