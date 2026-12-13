import parse from 'url-parse';

// Splits a user-supplied link into host and path for the link preview.
export function linkInfo(link) {
  const u = parse(link, true);
  return { host: u.hostname, path: u.pathname, query: u.query };
}
