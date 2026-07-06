/**
 * Asset slot manifest — the art swap mechanism.
 *
 * Every art slot resolves by basename from whatever lives in `assets/`,
 * preferring avif > webp > png > jpg. Dropping a correctly-named final
 * export into assets/ (see landing-page-checklist.md stage 1) replaces the
 * placeholder with zero code changes. Slots with no file return null and
 * their consumers fall back to a generated stand-in.
 */
const files = import.meta.glob('../assets/**/*.{avif,webp,png,jpg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const EXT_PRIORITY = ['avif', 'webp', 'png', 'jpg']

function find(basename: string): string | null {
  for (const ext of EXT_PRIORITY) {
    for (const [path, url] of Object.entries(files)) {
      if (path.endsWith(`/${basename}.${ext}`)) return url
    }
  }
  return null
}

function resolve(key: string): string | null {
  switch (key) {
    // hero falls back to the interim steep portrait until the closed-eyes
    // hero render exists
    case 'hero':
      return find('hero') ?? find('portrait-steep')
    // evolution triptych falls back to the hero image; scene 5 detects this
    // and bakes staged brightness via CSS instead
    case 'evo-spark':
    case 'evo-glow':
    case 'evo-radiant':
      return find(key) ?? resolve('hero')
    default:
      return find(key)
  }
}

export const evolutionArtExists =
  find('evo-spark') !== null && find('evo-glow') !== null && find('evo-radiant') !== null

/** Assign real URLs to every `img[data-art]` slot in the document. */
export function hydrateArt(): void {
  document.querySelectorAll<HTMLImageElement>('img[data-art]').forEach((img) => {
    const url = resolve(img.dataset.art!)
    if (url) img.src = url
  })
}

/** Give `[data-slot]` plate divs a real background image if one exists. */
export function hydratePlates(): void {
  document.querySelectorAll<HTMLElement>('[data-slot]').forEach((el) => {
    const url = find(el.dataset.slot!)
    if (url) {
      el.style.backgroundImage = `url(${url})`
      el.classList.add('has-image')
    }
  })
}
