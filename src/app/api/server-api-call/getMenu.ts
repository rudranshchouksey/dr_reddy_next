export type NavItem = {
    title: string;
    url: string;
    children: NavItem[];
};

type CountriesItem = {
    title: string;
    flag_image: string;
    url: string;
}
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"; // fallback for dev
export async function getGlobalMenu() {

    const res = await fetch(`${baseUrl}/api/server-api-call?apiEndpoint=/api/global-navigation`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
    })
    const data = await res.json();

    const navArray = Object.values(data) as NavItem[];

    return navArray;
}
export async function getSidebarMenu() {
    const res = await fetch(`${baseUrl}/api/server-api-call?apiEndpoint=${"/api/side-bar-menu"}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
    })
    const data = await res.json();

    const navArray = Object.values(data) as NavItem[];

    return navArray;
}
export async function getCountrySites() {
    const res = await fetch(`${baseUrl}/api/server-api-call?apiEndpoint=${"/api/country-sites"}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
    })
    const data = await res.json();

    const navArray = Object.values(data) as CountriesItem[];

    return navArray;
}
