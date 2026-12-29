import Footer from './Footer'
import { Navigation, Collection, ProjectPage, Work, useView } from './Portfolio'
import { useRef, useState } from 'react'
import BlackHole, { GravityText } from './BlackHole'
import Galaxy from './Galaxy'
import { createRoot } from 'react-dom/client'
import GitHubIcon from './GitHubIcon'

const projects = [
  ['KrishiMitra', 'Crop disease classification across five crops. Our team reached the Top 54 at Microsoft AI Unlocked 2026.', 'PurpleSky960/KrishiMitra'],
  ['CalcBurns', 'Computer vision prototype for estimating burn area, developed for MAHE Lifeathon 2.0.'],
  ['Honey Encryption', 'A research dashboard and interactive simulator built with Python and JavaScript.', 'Anupam-oo7/honey_research'],
  ['Procurement analytics', 'A dashboard for exploring bidding patterns and prioritizing public procurement records for review.', 'Anupam-oo7/Mhash_2026'],
]

function ThemeToggle() {
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')
  const label = light ? 'Switch to dark mode' : 'Switch to light mode'
  function toggle() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try { localStorage.setItem('theme', theme) } catch {}
  }
  return <button type="button" onClick={toggle} aria-label={label} title={label}
    className="grid size-10 place-items-center cursor-pointer rounded-full border bg-panel text-accent hover:border-accent">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      {light ? <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/> :
        <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>}
    </svg>
  </button>
}

function App() {
  const view = useView()
  const isProject = view.startsWith('project/')
  const position = useRef(null)
  if (isProject) return <main className="px-6 sm:px-12">
    <ProjectPage view={view} projects={projects}/>
  </main>

  return <div id={view} className="mx-auto max-w-6xl px-6 sm:px-12">
    <BlackHole view={view} position={position}/>
    <header className="flex flex-wrap items-center justify-between gap-5 py-7 border-b">
      <a href="#work" className="font-bold text-xl tracking-tight"><GravityText>Anupam Anand</GravityText><span className="text-accent">.</span></a>
      <Navigation view={view}/>
      <div className="flex items-center gap-4 text-sm">
        <a href="#contact"><GravityText>Contact</GravityText></a>
        <a href="./RESUME.pdf" target="_blank" rel="noopener noreferrer" aria-label="View resume (PDF, opens in a new tab)">
          <GravityText>Resume</GravityText>
        </a>
        <ThemeToggle/>
      </div>
    </header>
    <main>
      <div hidden={view !== 'work'}>
      <section id="home" className="grid md:grid-cols-[3fr_2fr] items-center gap-8 py-16 md:py-22">
        <div>
          <p className="label"><GravityText>MIT Manipal / CCE ’28</GravityText></p>
          <h1 className="text-5xl lg:text-7xl tracking-tight font-semibold my-6"><GravityText>Hi, I’m Anupam.</GravityText></h1>
          <p className="text-lg text-muted max-w-lg leading-relaxed"><GravityText>I build computer vision models and backend tools. Away from code, I shoot and edit videos.</GravityText></p>
          <div className="flex flex-wrap gap-6 items-center mt-8 text-sm font-medium">
            <a className="rounded-full bg-accent text-canvas px-5 py-3 hover:bg-ink hover:text-canvas" href="#projects"><GravityText>Explore projects ↓</GravityText></a>
            <a className="inline-flex items-center gap-2" href="https://github.com/Anupam-oo7"><GitHubIcon/><GravityText>GitHub</GravityText></a>
          </div>
        </div>
        <Galaxy position={position}/>
      </section>
      <Work projects={projects}/>
      </div>
      {view !== 'work' && <Collection view={view}/>}
    </main>
    <Footer/>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
