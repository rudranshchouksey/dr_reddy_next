// import { Box, Typography } from '@mui/material';
import CountryAccordionTab from '@/components/pages/contact-us/country-tab';
import { TabsItem } from '.';
import dynamic from 'next/dynamic';
const MapComponent = dynamic(() => import("@/components/common/MapComponent"), { ssr: false });

const GlobalLocationsTabBody = (props: TabsItem) => {

    return (<>
        <MapComponent {...props} />
        <CountryAccordionTab />
    </>);
}

export default GlobalLocationsTabBody;