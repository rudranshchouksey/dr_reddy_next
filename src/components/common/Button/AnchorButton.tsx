/* eslint-disable @next/next/no-img-element */
import React from "react";
import { styles } from "./styles";
import { Link } from "@mui/material";

import arrowRight from "@/assets/images/arrow-right-solid.svg";

type AnchorButton = {
    url_text: string,
    url_link: string
};

const AnchorButton = ({ url_link, url_text }: AnchorButton) => {
    return (
        <Link href={url_link} sx={styles.AnchorBtnStyle}>
            {url_text} <img src={arrowRight.src} height="20" alt="Button" />
        </Link>
    );
};

export default AnchorButton;
