export type FileType = 'image' | 'video' | 'unknown';

export function getFileTypeFromSrc(src: string): FileType {
    if (!src) return 'unknown';

    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg'];
    const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.mkv'];

    const url = new URL(src, 'https://dummybase.com'); // base handles relative URLs safely
    const ext = url.pathname.split('.').pop()?.toLowerCase();

    if (!ext) return 'unknown';

    if (imageExtensions.includes(`.${ext}`)) return 'image';
    if (videoExtensions.includes(`.${ext}`)) return 'video';

    return 'unknown';
}

export function getAccessKeyFromCountry(name: string): string {
    return name
        .trim()                        // Remove leading/trailing whitespace
        .toLowerCase()                 // Convert to lowercase
        .replace(/[^\w\s-]/g, '')      // Remove special characters (optional but useful)
        .replace(/\s+/g, '-')          // Replace spaces (including multiple) with hyphens
        .replace(/-+/g, '-');
}