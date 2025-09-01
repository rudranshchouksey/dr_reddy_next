import { baseUrl } from "@/lib/config/config";

export function removeInternalPrefix(url: string): string {
  return url?.replace(/^internal:(\/|#)/, '$1');
}

export function replaceImageSrc(html: string): string {
  return html.replace(
    /src="(\/sites\/default\/files\/[^"]+)"/g,
    (_match, relativePath) => `src="${baseUrl}${relativePath}"`
  );
}

export function isNonEmptyObject(obj: unknown): obj is Record<string, unknown> {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    !Array.isArray(obj) &&
    Object.keys(obj).length > 0
  );
}


const supportedExtensions = [
  // Documents
  "txt", "rtf", "doc", "docx", "ppt", "pptx", "xls", "xlsx", "pdf",
  "odf", "odg", "odp", "ods", "odt", "fodt", "fods", "fodp", "fodg", "key", "numbers", "pages",
  // Audio
  "mp3", "wav", "aac",
  // Images
  "png", "gif", "jpg", "jpeg",
  // Video
  "mp4"
];

export function getFileLinkProps(url: string) {
  const isAbsoluteUrl = /^https?:\/\//i.test(url); // ✅ check if it's already a full URL

  const extensionMatch = url.match(/\.([a-zA-Z0-9]+)(\?|#|$)/);
  const extension = extensionMatch?.[1]?.toLowerCase();
  const isFile = extension ? supportedExtensions.includes(extension) : false;

  if (isFile || isAbsoluteUrl) {
    return {
      href: isAbsoluteUrl ? url : `${baseUrl}/${url.replace(/^\/+/, "")}`, // remove leading slash if any
      target: "_blank",
      rel: "noopener noreferrer",
      // download: true,
    };
  }

  return {
    href: url,
  };
}

