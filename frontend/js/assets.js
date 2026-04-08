export const DEFAULT_POSTER = '/assets/posters/fallback-poster.svg';
export const DEFAULT_BACKDROP = '/assets/posters/fallback-backdrop.svg';

export function getPosterUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url) ? url : DEFAULT_POSTER;
}

export function getBackdropUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url) ? url : DEFAULT_BACKDROP;
}

export function setImageFallback(imageElement, type = 'poster') {
    if (!imageElement) return;
    imageElement.addEventListener('error', () => {
        imageElement.src = type === 'backdrop' ? DEFAULT_BACKDROP : DEFAULT_POSTER;
    }, { once: true });
}