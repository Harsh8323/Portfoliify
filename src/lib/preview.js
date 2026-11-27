/** Load previews through index.html so static hosts do not need a /render rewrite. */
export function previewUrl(params = {}) {
  const query = new URLSearchParams({ preview: '1', ...params })
  return `${import.meta.env.BASE_URL}?${query}`
}
