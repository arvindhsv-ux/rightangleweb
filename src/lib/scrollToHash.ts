export function scrollToHash(id: string, retries = 100, delay = 20) {
  let attempts = 0

  const attempt = () => {
    const el = document.getElementById(id)
    if (el) {
      const header = document.querySelector('header')
      const offset = (header?.getBoundingClientRect().height ?? 80) + 16
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
      return
    }
    if (attempts++ < retries) {
      setTimeout(attempt, delay)
    }
  }

  attempt()
}
