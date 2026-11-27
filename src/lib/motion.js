/** The one easing curve used across Portfoliify's interface. */
export const ease = [0.22, 1, 0.36, 1]

/** Fade and rise used for the single entrance on each screen. */
export const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease },
})
