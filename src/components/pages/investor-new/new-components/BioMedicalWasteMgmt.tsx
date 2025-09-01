'use client';

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Script from 'next/script';
import HeroSection from './heroSection';
import { BioMedicalWasteManagementReport } from './BioMedicalWasteMgmtSystem';

const MainContainer = styled.div`
  flex-direction: column;
  flex: 200%;
  z-index: 1;
  padding-top: 60px;
  background-color: #fff;
`;

const BioMedicalWasteMgmt = () => {
  const [renderPageBool, setRenderPageBool] = useState(false);

  useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.dataset.wfPage = '60952b8da0e26580fc1fde12';
    htmlEl.dataset.wfSite = '60952b8da0e265187c1fde0e';
  }, []);

  useEffect(() => {
    const listenerCode = () => {
      document.querySelectorAll('.menu-button').forEach((el) => {
        let toggle = 0;
        el.addEventListener('click', function () {
          toggle = (toggle + 1) % 2;
          document.body.classList.toggle('no-scroll', toggle === 1);
        });
      });
      setRenderPageBool(true);
    };

    if (typeof window !== 'undefined') {
      listenerCode();
    }
  }, []);

  return (
    <>
      {/* Scripts via next/script for optimized loading */}
      <Script src="/webflow_javascript/jquery-3.5.1.min.js" strategy="beforeInteractive" />
      <Script src="/webflow_javascript/dr-reddy.js" strategy="beforeInteractive" />

      <style jsx global>{`
        @import url(/webflow_css/normalize.css);
        @import url(/webflow_css/components.css);
        @import url(/webflow_css/dr-reddy.css);

        body {
          overflow-x: hidden;
        }
        .founder-scroll-wrapper::-webkit-scrollbar,
        .delivering-health-wrapper::-webkit-scrollbar,
        .side-headlines-wrapper::-webkit-scrollbar {
          width: 2px;
        }
        .founder-scroll-wrapper::-webkit-scrollbar-track {
          background-color: rgba(255, 255, 255, 0.35);
          border-radius: 4px;
        }
        .founder-scroll-wrapper::-webkit-scrollbar-thumb {
          border-radius: 4px;
          background: #fff;
        }
        .delivering-health-wrapper::-webkit-scrollbar-track,
        .side-headlines-wrapper::-webkit-scrollbar-track {
          background-color: rgba(0, 0, 0, 0.35);
          border-radius: 4px;
        }
        .delivering-health-wrapper::-webkit-scrollbar-thumb,
        .side-headlines-wrapper::-webkit-scrollbar-thumb {
          border-radius: 4px;
          background: #ff5046;
        }
        .drag-section-circle {
          backdrop-filter: blur(10px);
          pointer-events: none;
        }
        .drag-slider-wrapper::-webkit-scrollbar {
          height: 3px;
        }
        .drag-slider-wrapper::-webkit-scrollbar-track {
          background-color: rgba(0, 0, 0, 0.35);
          border-radius: 4px;
        }
        .drag-slider-wrapper::-webkit-scrollbar-thumb {
          border-radius: 4px;
          background: #000;
        }
        .w-slider-dot {
          margin: 0 12px;
          background-color: rgba(82, 37, 181, 0.3);
        }
        .w-slider-dot.w-active {
          background-color: rgba(82, 37, 181, 0.8);
        }
      `}</style>

      {!renderPageBool && (
        <div
          style={{
            width: '100vw',
            height: '100vh',
            backgroundColor: '#fff',
            position: 'absolute',
            zIndex: 99999,
          }}
        />
      )}

      <div id="back-to-top" className="af-view">
        <div id="sustainability" className="af-class-section">
          <div className="af-class-container w-container">
            <MainContainer>
              <HeroSection state={{ title: 'BIOMEDICAL WASTE MANAGEMENT REPORT' }} />
              <BioMedicalWasteManagementReport />
            </MainContainer>
          </div>
        </div>
      </div>
    </>
  );
};

export default BioMedicalWasteMgmt;
