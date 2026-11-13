import type { MouseEvent } from 'react'

/**
 * Opens a `mailto:` link without navigating the page itself.
 *
 * A normal click makes the browser start a top-level navigation before it
 * hands the address to the system mail app. In Chrome that fires
 * `beforeunload` and a window resize, which shows up as a brief zoom/flash of
 * the whole page. Loading the address in a throwaway hidden iframe launches
 * the mail app the same way but leaves the page untouched.
 */
export function openMail(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  event.preventDefault()
  const frame = document.createElement('iframe')
  frame.style.display = 'none'
  frame.setAttribute('aria-hidden', 'true')
  frame.src = event.currentTarget.href
  document.body.appendChild(frame)
  window.setTimeout(() => frame.remove(), 2000)
}
