"use client";

import React, { PropsWithChildren } from "react";
import {
    Typography,
    TypographyProps,
    useTheme,
    useMediaQuery,
    SxProps,
    Theme,
} from "@mui/material";

function decodeHTMLEntities(text: string) {
    if (typeof window === "undefined" || typeof text !== "string") return text;
    const textarea = document.createElement("textarea");
    textarea.innerHTML = text;
    return textarea.value;
}

const containsHTML = (str: string) => /<\/?[a-z][\s\S]*>/i.test(str);

type VariantKey = "DisplayText" | "H1" | "H2" | "H3" | "H4" | "B1" | "B2" | "B3" | "Tg";

type TypographyMap = {
    [key in VariantKey]: {
        desktopSize: number;
        mobileSize: number;
        muiVariant?: TypographyProps["variant"];
    };
};

const variantMap: TypographyMap = {
    DisplayText: { desktopSize: 80, mobileSize: 64 },
    H1: { desktopSize: 56, mobileSize: 40, muiVariant: "h1" },
    H2: { desktopSize: 48, mobileSize: 28, muiVariant: "h2" },
    H3: { desktopSize: 32, mobileSize: 24, muiVariant: "h3" },
    H4: { desktopSize: 24, mobileSize: 20, muiVariant: "h4" },
    B1: { desktopSize: 20, mobileSize: 18, muiVariant: "body1" },
    B2: { desktopSize: 18, mobileSize: 16, muiVariant: "body2" },
    B3: { desktopSize: 16, mobileSize: 14 },
    Tg: { desktopSize: 14, mobileSize: 12, muiVariant: "caption" },
};

type ReddyTypographyProps = {
    variant: VariantKey;
    fontWeight?: number;
    color?: string;
    sx?: SxProps<Theme>;
} & PropsWithChildren;

const ReddyTypography = ({
    variant,
    fontWeight = 400,
    color,
    children,
    sx = {},
}: ReddyTypographyProps) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const { desktopSize, mobileSize, muiVariant } = variantMap[variant];
    const fontSize = isMobile ? mobileSize : desktopSize;

    const isString = typeof children === "string";
    const decodedText = isString ? decodeHTMLEntities(children) : children;
    const isHTML = isString && containsHTML(decodedText as string);

    return (
        <Typography
            variant={muiVariant ?? "body1"}
            sx={{
                fontSize: `${fontSize}px`,
                fontWeight,
                color,
                ...sx,
            }}
            {...(isString && isHTML
                ? { dangerouslySetInnerHTML: { __html: decodedText as string } }
                : { children: decodedText })}
        />
    );
};

export default ReddyTypography;
