import React from 'react';
import styled from 'styled-components';
import { useMediaQuery } from 'react-responsive';

const SubSubContainer = styled.div`
  width: 100%;
  padding: 30px 0 50px;
  display: flex;
  justify-content: center;
`;

const FlexWrapper = styled.div<{ isMobile: boolean }>`
  display: flex;
  flex-direction: ${({ isMobile }) => (isMobile ? 'column' : 'row')};
  width: 80%;
  max-width: 1000px;
  margin-bottom: 60px;
  align-items: flex-start;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 30px;
`;

const TextContent = styled.a`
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

export const BioMedicalWasteManagementReport = () => {
  const isMobile = useMediaQuery({ query: '(max-width: 900px)' });

  return (
    <SubSubContainer>
      <FlexWrapper isMobile={isMobile}>
        <TextContainer>
          <TextContent
            href="/biomedicalwastemanagementreport/biomedicalwastereportmonthly"
            target="_blank"
            rel="noopener noreferrer"
          >
            BioMedical Waste Report Monthly
          </TextContent>
          <TextContent
            href="/biomedicalwastemanagementreport/biomedicalwastereportannual"
            target="_blank"
            rel="noopener noreferrer"
          >
            BioMedical Waste Report Annual
          </TextContent>
        </TextContainer>
      </FlexWrapper>
    </SubSubContainer>
  );
};
