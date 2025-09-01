import axios from "axios";
import { getApiUrl } from "@/lib/config/config";
import { ResolvedPageParams } from "@/lib/types";
import { notFound } from "next/navigation";

export async function fetchPageData(slug: ResolvedPageParams) {
  try {
    const urlPath = slug ? `/${slug.join("/")}` : "/";
    const response = await axios.get(getApiUrl(urlPath));
    const pageData = response.data;

    if (!pageData) {
      notFound();
    }

    return pageData;
  } catch (error) {
    console.error("Page data fetch failed:", error);
    notFound();
  }
}