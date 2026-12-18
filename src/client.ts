const root = document.documentElement
const theme = document.querySelector<HTMLButtonElement>('#theme')!
const system = matchMedia('(prefers-color-scheme: dark)')

function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches
  theme.setAttribute('aria-pressed', String(dark))
}

syncTheme()
system.addEventListener('change', syncTheme)
theme.hidden = false
theme.addEventListener('click', () => {
  const value = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark'
  root.dataset.theme = value
  syncTheme()
  try {
    localStorage.setItem('theme', value)
  } catch {
    // The theme still works for the current page in private browsing.
  }
})

const form = document.querySelector<HTMLFormElement>('#contact form')
const service_id = import.meta.env.VITE_C_SERVICE
const template_id = import.meta.env.VITE_C_TEMPLATE
const user_id = import.meta.env.VITE_C_P_KEY

if (form && service_id && template_id && user_id) {
  const submit = form.querySelector('button')!
  const status = form.querySelector<HTMLElement>('[role=status]')!
  form.hidden = false
  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (submit.disabled) return

    const data = new FormData(form)
    const message = String(data.get('message')).trim()
    if (!message) {
      status.textContent = 'Please enter a message.'
      return
    }

    submit.disabled = true
    status.textContent = 'Sending…'
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id,
          template_id,
          user_id,
          template_params: { contacts: data.get('contacts'), message },
        }),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Email request failed')
      form.reset()
      status.textContent = 'Thanks! Your message has been sent.'
    } catch {
      status.textContent =
        'Could not confirm delivery. Please email me directly using the link above.'
    } finally {
      submit.disabled = false
    }
  })
}

const measurementId = import.meta.env.VITE_GA_ID
if (import.meta.env.PROD && /^G-[A-Z0-9]+$/.test(measurementId) && navigator.doNotTrack !== '1') {
  window.addEventListener(
    'load',
    () => {
      const dataLayer: unknown[] = []
      Object.assign(window, { dataLayer })
      function gtag(..._args: unknown[]) {
        dataLayer.push(arguments)
      }
      gtag('js', new Date())
      gtag('config', measurementId)
      const script = document.createElement('script')
      script.async = true
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId
      document.head.append(script)
    },
    { once: true },
  )
}
