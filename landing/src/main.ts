import '@fontsource/nunito/400.css'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/800.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/scenes.css'

import { hydrateArt, hydratePlates } from './assets'
import { initMotion } from './lib/motion'
import { initFireflies } from './lib/fireflies'
import { initCursorGlow } from './lib/cursor-glow'
import { initParallax } from './lib/parallax'
import { initSignup } from './lib/signup'
import { initArrival } from './scenes/arrival'
import { initProblem } from './scenes/problem'
import { initHowItWorks } from './scenes/how-it-works'
import { initCollection } from './scenes/collection'
import { initEvolution } from './scenes/evolution'
import { initSendoff } from './scenes/sendoff'

hydrateArt()
hydratePlates()

initMotion()

initFireflies()
initCursorGlow()
initParallax()

initArrival()
initProblem()
initHowItWorks()
initCollection()
initEvolution()
initSendoff()

initSignup()
