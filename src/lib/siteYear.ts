const moscowOffset = 3 * 60 * 60 * 1000

export function siteYear(now = Date.now()) {
  return new Date(now + moscowOffset).getUTCFullYear()
}

export function subscribeToYear(onChange: () => void) {
  let timer: number
  function schedule() {
    const now = Date.now()
    const midnight = Date.UTC(siteYear(now) + 1, 0, 1) - moscowOffset
    // Browser timers cannot wait a full year in a single timeout.
    timer = window.setTimeout(() => {
      onChange()
      schedule()
    }, Math.min(midnight - now, 2_147_483_647))
  }
  schedule()
  window.addEventListener('pageshow', onChange)
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener('pageshow', onChange)
  }
}
