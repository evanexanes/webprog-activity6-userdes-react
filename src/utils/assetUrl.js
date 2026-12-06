export function assetUrl(relativePath) {
  const cleanPath = String(relativePath).replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
