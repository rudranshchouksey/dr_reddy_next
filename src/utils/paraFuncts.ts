export function removeBrTags(html: string): string {
  return html.replace(/<br\s*\/?>/gi, '');
}

export function getQueryParamValue(urlString: string, key: string): string {
  try {
    // Create a URL object which provides access to all URL components.
    const url = new URL(urlString);

    // Extract the query parameter value by key.
    return url.searchParams.get(key) ?? "";
  } catch (error) {
    // If urlString is invalid (not a valid URL), return empty string instead of throwing.
    console.error("Invalid URL provided:", error);
    return "";
  }
}