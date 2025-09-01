'use client';

import React, { useEffect, useState } from 'react';

const PiReportNav = () => {
  const [pdfFileUrl, setPdfFileUrl] = useState("");

  useEffect(() => {
    const url = window.location.pathname;

    const matchAndSet = (slug: string) => {
      if (url.includes(`/${slug}/`)) {
        const filePart = decodeURIComponent(url.split(`/${slug}/`)[1].trim());
        const finalPath = `/pdf/${slug}/${filePart}`;
        console.log("✅ Final PDF Path:", finalPath);
        setPdfFileUrl(finalPath);
      }
    };

    matchAndSet("pi");
    matchAndSet("pil");
    matchAndSet("medguide");
    matchAndSet("Nuroday");
    matchAndSet("SildooM25");
    matchAndSet("Vegaz");
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {pdfFileUrl ? (
        <iframe
          src={`${pdfFileUrl}#view=fitH`}
          title="pdf"
          width="100%"
          height="100%"
          style={{ border: "none" }}
        />
      ) : (
        <p>Loading PDF...</p>
      )}
    </div>
  );
};

export default PiReportNav;