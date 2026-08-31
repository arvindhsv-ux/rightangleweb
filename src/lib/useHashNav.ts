'use client'
import { useRouter, usePathname } from 'next/navigation'
import type { MouseEvent } from 'react'
import { scrollToHash } from './scrollToHash'

// Next's built-in Link scroll-to-hash is unreliable when the target route
// has to mount first (e.g. content behind a client-side fetch), so this
// takes over navigation + scrolling manually whenever a link's href has a hash.
export function useHashNav() {
  const router = useRouter()
  const pathname = usePathname()

  return (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const hashIndex = href.indexOf('#')
    if (hashIndex === -1) return

    const hash = href.slice(hashIndex + 1)
    if (!hash) return

    const targetPath = href.slice(0, hashIndex) || '/'

    e.preventDefault()
    if (targetPath !== pathname) {
      router.push(href, { scroll: false })
    } else {
      window.history.pushState(null, '', href)
    }
    scrollToHash(hash)
  }
}
