"use client";

import { OfficeLocation, OfficeTab } from "@/components/common/MapComponent";
import { Continent } from "@/components/pages/contact-us/country-tab";
import React, {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";

export interface AppError {
    message: string;
    status?: number;
    name?: string;
    stack?: string;
}

interface ContactUsApiContextType {
    loading: boolean;
    error: AppError | null;

    // Shared UI state for tabs
    tabsData: Continent[];
    setTabsData: React.Dispatch<React.SetStateAction<Continent[]>>;
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    selectedTab: string;
    setSelectedTab: React.Dispatch<React.SetStateAction<string>>;

    // Shared UI state for map
    officeTabs: OfficeTab[];
    setOfficeTabs: React.Dispatch<React.SetStateAction<OfficeTab[]>>;
    allOfficeLocations: OfficeLocation[];
    setAllOfficeLocations: React.Dispatch<React.SetStateAction<OfficeLocation[]>>;
    activeOfficeType: string;
    setActiveOfficeType: React.Dispatch<React.SetStateAction<string>>;
    activeMarkerIndex: number | null;
    setActiveMarkerIndex: React.Dispatch<React.SetStateAction<number | null>>;
}

const ContactUsApiContext = createContext<ContactUsApiContextType | undefined>(undefined);

export const ContactUsApiProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<AppError | null>(null);

    // Tab state
    const [tabsData, setTabsData] = useState<Continent[]>([]);
    const [selectedTab, setSelectedTab] = useState<string>('');
    const [search, setSearch] = useState<string>('');
    const [page, setPage] = useState<number>(1);

    // Map state
    const [officeTabs, setOfficeTabs] = useState<OfficeTab[]>([]);
    const [allOfficeLocations, setAllOfficeLocations] = useState<OfficeLocation[]>([]);
    const [activeOfficeType, setActiveOfficeType] = useState<string>('');
    const [activeMarkerIndex, setActiveMarkerIndex] = useState<number | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const [mapData, locationData] = await Promise.all([
                    fetch(`/api/server-api-call?apiEndpoint=${"/api/locations/map"}`, {
                        method: "GET",
                        headers: { "Content-Type": "application/json" },
                        cache: "no-store",
                    }),
                    fetch(`/api/server-api-call?apiEndpoint=${"/api/locations"}`, {
                        method: "GET",
                        headers: { "Content-Type": "application/json" },
                        cache: "no-store",
                    }),
                ]);

                const contactUsLocationsData = await locationData.json();
                const contactUsMapData = await mapData.json();

                // Set location data into state
                const continents = contactUsLocationsData?.continents ?? [];
                setTabsData(continents);
                setSelectedTab(continents?.[0]?.slug);

                // Set map data into state
                const locations = contactUsMapData?.locations ?? [];
                const totals = contactUsMapData?.totals ?? [];

                setOfficeTabs(totals);
                setActiveOfficeType(totals?.[0]?.filter_key_type);
                setAllOfficeLocations(locations);

            } catch (err: unknown) {
                const appErr: AppError = {
                    message: err instanceof Error ? err.message : "Unknown error",
                    name: err instanceof Error ? err.name : undefined,
                    stack: err instanceof Error ? err.stack : undefined,
                };
                setError(appErr);
                console.error("Failed to fetch contact us data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <ContactUsApiContext.Provider
            value={{
                loading,
                error,
                tabsData,
                setTabsData,
                search,
                setSearch,
                page,
                setPage,
                selectedTab,
                setSelectedTab,
                officeTabs,
                setOfficeTabs,
                allOfficeLocations,
                setAllOfficeLocations,
                activeOfficeType,
                setActiveOfficeType,
                activeMarkerIndex,
                setActiveMarkerIndex,
            }}
        >
            {children}
        </ContactUsApiContext.Provider>
    );
};

export const useContactUsApi = (): ContactUsApiContextType => {
    const ctx = useContext(ContactUsApiContext);
    if (!ctx)
        throw new Error("useContactUsApi must be used within ContactUsApiProvider");
    return ctx;
};
