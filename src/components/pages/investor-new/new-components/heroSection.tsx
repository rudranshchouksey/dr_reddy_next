'use client'; // if using app directory

import React from 'react';
import styled from 'styled-components';
import BackgroundImg from '@/assets/images/contactUs1.png';

interface HeroSectionProps {
  state: {
    title: string;
    renderPageBool?: boolean;
    cookieBool?: boolean;
  };
  updateState?: (changeState: { renderPageBool?: boolean; cookieBool?: boolean }) => void;
}

const MainContainer = styled.div`
  position: relative;
  z-index: 1;
  height: 50vh;
  display: flex;
  flex-direction: row;
  background-image: url(${BackgroundImg.src});
  background-size: cover;
  background-position: center;
  background-color: #282828;
  background-blend-mode: multiply;

  @media (max-width: 900px) {
    height: 35vh;
  }
`;

const TitleContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 100vw;
`;

const Title = styled.h2`
  color: #ffffff !important;
  font-family: Drlcircular !important;
  font-weight: 300 !important;
  line-height: 1 !important;
  font-size: 45px;

  @media (min-width: 1000px) {
    font-size: 55px !important;
  }

  @media (max-width: 480px) {
    font-size: 30px !important;
  }
`;

const HeroSection: React.FC<HeroSectionProps> = ({ state }) => {
  return (
    <MainContainer>
      <TitleContainer>
        <Title>{state.title}</Title>
      </TitleContainer>
    </MainContainer>
  );
};

export default HeroSection;