'use client';

import { useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const CookieConsentLoader = () => {
    useEffect(() => {
        // Generate or retrieve user UUID
        const storedUUID = localStorage.getItem('cookie_user_uuid');
        const userUUID = storedUUID || uuidv4();

        if (!storedUUID) {
            localStorage.setItem('cookie_user_uuid', userUUID);
        }

        // Load the Securiti SDK
        const script = document.createElement('script');
        script.src = 'https://cdn-prod.eu.securiti.ai/consent/cookie-consent-sdk-loader.js';
        script.setAttribute('data-tenant-uuid', '59e7634f-d92b-45ec-96a4-1ec33338976e');
        script.setAttribute('data-domain-uuid', 'e78285e4-bfba-4ae7-b25b-3710bfd2b754');
        script.setAttribute('data-backend-url', 'https://app.eu.securiti.ai');
        script.setAttribute('data-skip-css', 'false');
        script.defer = true;

        script.onload = () => {
            // Safely call setConsentBannerParams
            (window as Window & {
                setConsentBannerParams?: (params: { uuid: string }) => void;
            }).setConsentBannerParams?.({ uuid: userUUID });
        };

        document.head.appendChild(script);
    }, []);

    return null;
};

export default CookieConsentLoader;