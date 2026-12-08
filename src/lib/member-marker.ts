// GAN-MEMBER-MARKER v1
// A small marker a browser keeps once someone has signed in on this site. When that browser later scans while
// signed out, the server sends it to sign in instead of handing out free guest scans again. It is a deterrent,
// not a lock: it stops the easy route (log out, scan free) for nearly everyone, and the per-address guest limit
// stays as the second brake. It is never cleared on sign-out, which is the point.
export const MEMBER_COOKIE = 'gauk_member'

// Server side: reads the Cookie header of a request
export function hasMemberMarker(cookieHeader: string | null | undefined): boolean {
  if (!cookieHeader) return false
  return cookieHeader.split(';').some(part => part.trim() === `${MEMBER_COOKIE}=1`)
}

// Browser side: called whenever a signed-in session is present. Lasts a year.
export function setMemberMarker(): void {
  if (typeof document === 'undefined') return
  try {
    document.cookie = `${MEMBER_COOKIE}=1; Max-Age=31536000; Path=/; SameSite=Lax; Secure`
  } catch {
    /* a browser that refuses cookies simply gets no marker */
  }
}
