// config/rewrites.js

const rewrites = [
    {
        source: '/pdf/pi/:slug*',
        destination: `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}/sites/default/files/media-library/pi/:slug*`,
    },
    {
        source: '/pdf/pil/:slug*',
        destination: `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}/sites/default/files/media-library/pil/:slug*`,
    },
    {
        source: '/pdf/medguide/:slug*',
        destination: `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}/sites/default/files/media-library/medguide/:slug*`,
    },
    {
        source: '/pdf/Nuroday/:slug*',
        destination: `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}/sites/default/files/media-library/Nuroday/:slug*`,
    },
    {
        source: '/pdf/SildooM25/:slug*',
        destination: `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}/sites/default/files/media-library/SildooM25/:slug*`,
    },
    {
        source: '/pdf/Vegaz/:slug*',
        destination: `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}/sites/default/files/media-library/Vegaz/:slug*`,
    },
];

export default rewrites;
