export const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL as string;
export const baseUrl1 = process.env.NEXT_PUBLIC_API_BASE_URL_OLD as string;
export const formApiBaseUrl = process.env.NEXT_PUBLIC_FORM_API_BASE_URL as string;
export const RECAPTCHA_PUBLIC_KEY = process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA_PUBLIC_KEY as string;
export const RECAPTCHA_SECRET_KEY = process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA_SECRET_KEY as string;
export const RECAPTCHA_VERIFY_URL = process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA_VERIFY_URL as string;
export const headers = process.env.NEXT_PUBLIC_API_REQUEST_HEADERS as string;
export const IMAGE_BASE_URL  = process.env.NEXT_PUBLIC_BASE_IMAGE_URL as string;
export const GTM_ID  = process.env.NEXT_PUBLIC_GTM_ID as string;

export const getApiUrl = (slug: string) => (`${baseUrl}/api/get-page?slug=${slug}`);

export const getArticleImgUrl = (url: string) => {
    const updatedUrl = url?.replace(baseUrl1, IMAGE_BASE_URL);
    return updatedUrl;
};

export const apiHeaders = {
    'Authorization': `Basic ${headers}`
};

export const commonHeaders = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  ...apiHeaders,
};