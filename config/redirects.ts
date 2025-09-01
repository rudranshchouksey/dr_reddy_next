// config/redirects.js
/**
 * Each item should be in the format:
 * {
 *   source: string,            // must start with /
 *   destination: string,       // absolute path
 *   permanent: boolean         // true = 301, false = 302
 * }
 */

const redirects = [
  {
    source: '/our-people-and-our-citizenship/community',
    destination: '/our-people-and-our-citizenship/sustainability',
    permanent: true,
  },
  {
    source: '/our-people-and-our-citizenship/planet/initiatives',
    destination: '/our-people-and-our-citizenship/sustainability',
    permanent: true,
  },
  {
    source: '/our-people-and-our-citizenship/planet/commitment-to-the-planet',
    destination: '/our-people-and-our-citizenship/sustainability',
    permanent: true,
  },
  {
    source: '/our-people-and-our-citizenship/community/environmental-sustainability',
    destination: '/our-people-and-our-citizenship/sustainability',
    permanent: true,
  },
  {
    source: '/business-responsibility-and-sustainability',
    destination: '/our-people-and-our-citizenship/sustainability',
    permanent: true,
  },
  {
    source: '/our-story/about-us',
    destination: '/about-us',
    permanent: true,
  },
  {
    source: '/our-products',
    destination: '/business-and-capabilities',
    permanent: true,
  },
  {
    source: '/job-seeker',
    destination: '/our-people-and-our-citizenship/humans-of-dr-reddy-s',
    permanent: true,
  },
  {
    source: '/LifeAtDrReddys',
    destination: '/our-people-and-our-citizenship/humans-of-dr-reddy-s',
    permanent: true,
  },
  {
    source: '/privacy-policy',
    destination: '/privacy',
    permanent: true,
  },
  {
    source: '/committees-of-the-board',
    destination: '/investor#governance#committees-of-the-board',
    permanent: true,
  },
  {
    source: '/compliance-With-nyse',
    destination: '/investor#governance#compliance-with-nyse',
    permanent: true,
  }
];

export default redirects;
