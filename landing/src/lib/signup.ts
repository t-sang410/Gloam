/**
 * Email capture — provider-agnostic.
 *
 * Leave SIGNUP_ENDPOINT empty to run in stub mode (no network; remembers the
 * signup in localStorage so the form stays thanked). To go live, paste in a
 * provider endpoint:
 *   Buttondown: 'https://buttondown.email/api/emails/embed-subscribe/<username>'
 *   Loops:      'https://app.loops.so/api/newsletter-form/<formId>'
 * Both accept a form-encoded POST with an `email` field. Double opt-in is
 * configured on the provider side; nothing else here changes.
 */
const SIGNUP_ENDPOINT = ''

const STORAGE_KEY = 'gloam_signed_up'

declare global {
  interface Window {
    plausible?: (event: string) => void
  }
}

async function submitEmail(email: string): Promise<void> {
  if (!SIGNUP_ENDPOINT) {
    // stub: pretend, remember locally
    await new Promise((r) => setTimeout(r, 400))
    localStorage.setItem(STORAGE_KEY, email)
    return
  }
  const body = new URLSearchParams({ email })
  await fetch(SIGNUP_ENDPOINT, { method: 'POST', body, mode: 'no-cors' })
  localStorage.setItem(STORAGE_KEY, email)
}

function thank(form: HTMLFormElement): void {
  const wrap = document.createElement('div')
  wrap.className = 'signup-thanks'
  wrap.innerHTML = `
    <p>Your spot's saved. <span class="glow-text">Welcome to the flock.</span></p>
    <p class="whisper">Gloams come out faster in groups — send a friend:</p>
    <button type="button" class="copy-link">Copy invite link</button>
  `
  form.replaceWith(wrap)
  wrap.querySelector<HTMLButtonElement>('.copy-link')!.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement
    await navigator.clipboard.writeText(`${location.origin}/?utm_source=friend`)
    btn.textContent = 'Copied ✓'
    setTimeout(() => (btn.textContent = 'Copy invite link'), 2000)
  })
}

export function initSignup(): void {
  const forms = document.querySelectorAll<HTMLFormElement>('form[data-signup]')

  if (localStorage.getItem(STORAGE_KEY)) {
    forms.forEach(thank)
    return
  }

  forms.forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      const input = form.querySelector<HTMLInputElement>('input[type="email"]')!
      const button = form.querySelector<HTMLButtonElement>('button')!
      const email = input.value.trim()

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        form.classList.add('is-error')
        setTimeout(() => form.classList.remove('is-error'), 600)
        input.focus()
        return
      }

      button.disabled = true
      button.textContent = 'Lighting the lantern…'
      try {
        await submitEmail(email)
        window.plausible?.('signup')
        document.querySelectorAll<HTMLFormElement>('form[data-signup]').forEach(thank)
      } catch {
        button.disabled = false
        button.textContent = 'Join the founding flock'
        form.classList.add('is-error')
        setTimeout(() => form.classList.remove('is-error'), 600)
      }
    })
  })
}
