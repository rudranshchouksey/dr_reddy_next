/* eslint-disable @next/next/no-img-element */
'use client';
import { useEffect, useState } from "react";
import Paragraph from '@/components/common/paragraph';
import { Box, Container, Skeleton, useMediaQuery, useTheme } from "@mui/material";
import FooterCard from "@/components/common/cards/FooterCard";
import ReddyTypography from "@/components/common/ReddyTypography";
import styled from 'styled-components';

const StyleLinkComponent = styled.a`
  font-weight: bold;
  font-size: 18px;
  font-family: 'Drlcircular', sans-serif;
  margin: 10px 0;
  text-decoration: none;
  color: #000;
  cursor: pointer;
  align-self: flex-start;

  &:hover {
    text-decoration: underline;
  }
`;

type ArticleItem = {
  id: string;
  attributes: {
    title?: string;
    field_content?: {
      processed?: string;
    };
    field_source_url?: {
      uri: string;
    };
  };
  relationships?: {
    field_coverimage?: {
      links?: {
        related?: {
          href?: string;
        };
      };
    };
  };
  coverImageData?: {
    uri?: {
      url?: string;
    };
  };
};

function getUrl() {
  return window.location.hash.slice(1);
}

const Articles = () => {
  const [articleData, setArticleData] = useState<ArticleItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      setIsLoading(true);
      try {
        const urlHash = getUrl();
        const apiUrl = `/jsonapi/node/businessproductarticles/${urlHash}?include=field_coverimage`;

        const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        const rawData = await res.json();
        const dataArray = Object.values(rawData) as ArticleItem[];

        console.log("rawData from article fetch:", dataArray);

        const enrichedData = await Promise.all(
          dataArray.map(async (item: ArticleItem) => {
            const imageLink = item.relationships?.field_coverimage?.links?.related?.href;
            let imageData = null;
            console.log("Checking imageLink:", item.relationships?.field_coverimage);
            if (imageLink) {
              try {
                const encodedImageLink = encodeURIComponent(imageLink);
                const imgRes = await fetch(`/api/server-api-call?apiEndpoint=${encodedImageLink}`, {
                  method: "GET",
                  headers: { "Content-Type": "application/json" },
                  cache: "no-store",
                });
                const imgJson = await imgRes.json();
                imageData = imgJson?.data?.attributes;
                console.log(imageData)
              } catch (imgErr) {
                console.error("Error fetching field_coverimage:", imgErr);
              }
            }

            return { ...item, coverImageData: imageData };
          })
        );

        setArticleData(enrichedData);
      } catch (err) {
        console.error("Navigation fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticle();
  }, []);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <div className="top-body-gradient-style" style={{ paddingTop: "0" }}>
      {
        isLoading && (

          <Skeleton variant="rectangular" width="100%" height="100%" sx={{ minHeight: "200px", borderRadius: "8px", marginBottom: "50px" }} />
        )
      }
      {
        isLoading && (

          <Skeleton variant="rectangular" width="100%" height="100%" sx={{ minHeight: "500px", borderRadius: "8px" }} />
        )
      }
      {articleData.map((item: ArticleItem, index) => (
        <div key={index}>
          <Box sx={{ maxWidth: "900px", mx: "auto", paddingInline: isSmallScreen ? "16px" : "40px" }}>
            <ReddyTypography sx={{ mb: "84px", textAlign: isSmallScreen ? "left" : "center", lineHeight: "1.3em" }} variant="H3">{item.attributes?.title}</ReddyTypography>
            {item.coverImageData?.uri?.url && (
              <Box>
                <img src={`${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}/${item.coverImageData.uri.url}`} alt={item.attributes?.title} width="100%" height={isSmallScreen ? 224 : 400} style={{ borderRadius: "12px", objectFit: "cover", marginBottom: "50px" }} />
              </Box>
            )}
          </Box>
          <Container maxWidth="md" sx={{ paddingInline: isSmallScreen ? "16" : "64px", marginTop: "0px", maxWidth: "900px" }}>
            <Paragraph description={item.attributes?.field_content?.processed ?? ""} />
            {item.attributes?.field_source_url?.uri && (
              <StyleLinkComponent
                href={item.attributes?.field_source_url?.uri}
                target="_blank"
                rel="noopener noreferrer"
              >
                {`View source: ${item.attributes?.field_source_url?.uri}`}
              </StyleLinkComponent>
            )}
          </Container>
        </div>
      ))}
      <FooterCard ctas={[
        {
          url: "#",
          title: "Investors Page",
        },
        {
          url: "#",
          title: "Financial Reports",
        },
      ]} headline={"Invest in the future of medicine"} description={"Be a part of our long-term growth strategy as we work to improve access, drive innovation, and reach 1.5 billion patients by 2030."} />
    </div>
  );
};

export default Articles;
