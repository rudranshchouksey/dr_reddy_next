'use client';

import React, {useState} from "react";
import { ButtonProps, SxProps, Theme } from "@mui/material";
import ReddyTypography from "./ReddyTypography";
import rightArrow from "../../../public/rightArrow.svg";
import Image from "next/image";

type ReddyButtonProps = {
    sx?: SxProps<Theme>;
    children?: React.ReactNode;
} & Omit<ButtonProps, "sx" | "children">;

const ReddyButton: React.FC<ReddyButtonProps> = ({ children = "ReddyButton", ...props }) => {

    const [hover, setHover] = useState(false);

    return (
        <div>
            <button
                style={{
                    background: "#FFF",
                    color: "#5225B5",
                    fontStyle: "normal",
                    lineHeight: "160%",
                    letterSpacing: "0.032px",
                    textTransform: "capitalize",
                    backgroundColor: hover ? 'transparent' : '#fff',
                    border: hover ? '1px solid #B090F8' : '1px solid #EAEAEA',
                    cursor: 'pointer',
                    minWidth: "144px",
                    padding: "11px 20px",
                    boxShadow: "0px 0px 24px 0px rgba(82, 37, 181, 0.08)",
                    display: "inline-flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "4px",
                    borderRadius: 999,
                }}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                {...props}
            >
                <ReddyTypography variant="B3" sx={{ fontWeight: 900, color: "var(--color-primary)" }}>
                    {children}
                </ReddyTypography>
                <Image src={rightArrow.src} width="24" height="24" alt="rightArrow" />
            </button>
        </div>
    );
};

export default ReddyButton;
