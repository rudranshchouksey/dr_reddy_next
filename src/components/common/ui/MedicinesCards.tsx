/* eslint-disable @next/next/no-img-element */
import { Typography, Box } from "@mui/material"
import { ReadMoreButtonProps } from "@/components/common/ui/ReadMoreBtn";
import Button from "../Button/Button";
import { LinkTarget, useMobileProps } from "@/lib/hooks/getMobileProps";
import { ChevronRightArrowIcon } from "@/assets/images/svg/icons";
import { getFileLinkProps } from "@/utils/normalizeUrls";

interface PropsTypes extends ReadMoreButtonProps {
    imgUrl: string;
    imgPosition: 'top' | 'left';
    title: string;
    subTitle: string;
};

const MedicinesCard: React.FC<PropsTypes> = ({ imgUrl, imgPosition, title, subTitle, btnText, link, openInNewTab }) => {

    const mobileTitleLinkProps = useMobileProps({
        className: "text-decoration-none para-1 text-primary font-weight-700",
        sx: { display: "flex", alignItems: "center" },
        href: getFileLinkProps(link as string).href,
        target: getFileLinkProps(link as string).target as LinkTarget,
        rel: getFileLinkProps(link as string).rel,
    });

    return (<>
        {imgPosition === "top" ? (
            <Box className="affordable-box affordable-line">
                <Box className="affordable-box-img">
                    <img
                        src={imgUrl}
                        alt={`${title}-image`}
                        loading="lazy"
                    />
                </Box>
                <Box className="affordable-box-text">
                    <Typography variant="h6" {...mobileTitleLinkProps}>{title} <ChevronRightArrowIcon style={{ marginBottom :"2px" }} /></Typography>
                    <Typography>{subTitle}</Typography>
                    <Button
                        variant="link_cta"
                        openInNewTab={openInNewTab}
                        href={link ?? ""}
                        hideOnMobile={true}
                    >
                        {btnText ?? "Read More"}
                    </Button>
                </Box>
            </Box>
        ) : imgPosition === "left" ? (
            <Box className="affordable-box">
                <Box className="affordable-box-img">
                    <img
                        src={imgUrl}
                        alt={`${title}-image`}
                        loading="lazy"
                    />
                </Box>
                <Box className="affordable-box-text">
                    <Typography variant="h6" {...mobileTitleLinkProps}>{title} <ChevronRightArrowIcon style={{ marginBottom :"2px" }} /></Typography>
                    <Typography>{subTitle}</Typography>
                    <Button
                        variant="link_cta"
                        openInNewTab={openInNewTab}
                        href={link ?? ""}
                        hideOnMobile={true}
                    >
                        {btnText ?? "Read More"}
                    </Button>
                </Box>
            </Box>
        ) : <></>}
    </>);
}

export default MedicinesCard;