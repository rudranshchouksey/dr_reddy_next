import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

type Styles = {
    circleButtonContainer: SxProps<Theme>
    AnchorBtnStyle: SxProps<Theme>
};

export const styles: Styles = {
    circleButtonContainer: {
        width: { sm: "44px", md: "56px" },
        height: { sm: "44px", md: "56px" },
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        border: "1px solid #EAEAEA",
        boxShadow: "0px 0px 24px 0px #EAEAEA",
        textAlign: "center",
        img: {
            width: "21px",
        }
    },

    AnchorBtnStyle: {
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        color: "#5225B5",
        textDecoration: "none",
        fontSize: "16px",
        fontWeight: "700",
        ":hover": {
            opacity: 0.7
        }
    }
};
