import fetch from 'node-fetch';

// Fetches shared admin notes from a URL the user gives, forwarding the caller's session cookie.
export async function fetchRemoteNotes(url, cookie) {
  const res = await fetch(url, {
    headers: { Cookie: cookie || '', Authorization: 'Bearer notes-reader' },
    redirect: 'follow',
  });
  return res.text();
}
