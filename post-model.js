export const postTypes = { pdf: "PDF", prompt: "Prompt", image: "Image", link: "Link" };
export const postDetail = id => `/post/?id=${encodeURIComponent(id)}`;

export function webUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value, location.origin);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export function displayTitle(title) {
  return title.replace(/[\s_–—-]*tech[\s_–—-]*with[\s_–—-]*nandini(?:\.ai)?[\s_–—-]*/gi, " ").trim();
}

export function postCover(post) {
  // Imported thumbnails show the original publisher. Use the site's PDF placeholder.
  if (post.kind === "pdf" && post.cover_url?.startsWith("/free/cover/")) return null;
  return webUrl(post.cover_url) || (post.kind === "image" ? webUrl(post.file_url) : null);
}
