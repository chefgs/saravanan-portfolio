export const SITE_URL = 'https://www.gsaravanan.dev';
export const SITE_NAME = 'Saravanan Gnanaguru';
export const BLOG_URL = 'https://gsaravanan.com';
export const PROFILE_IMAGE_URL = `${SITE_URL}/saravanan-gnanaguru.jpg`;
// Same @id as the Person entity published on gsaravanan.com, so both sites describe one person.
export const PERSON_ID = `${BLOG_URL}/about#person`;

/** Serialise JSON-LD for an inline script tag without letting "<" close the tag. */
export function jsonLdScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/** Trim text to a meta description length, cutting at a word boundary. */
export function metaDescription(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > 0 ? cut.slice(0, space) : cut).replace(/[,.:;—-]+$/, '')}…`;
}
