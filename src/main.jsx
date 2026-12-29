import { createRoot } from 'react-dom/client'
import './style.css'

const projects = [
  ['KrishiMitra', 'Crop disease classification across five crops. Our team reached the Top 54 at Microsoft AI Unlocked 2026.', 'PurpleSky960/KrishiMitra'],
  ['CalcBurns', 'Computer vision prototype for estimating burn area, developed for MAHE Lifeathon 2.0.'],
  ['Honey Encryption', 'A research dashboard and interactive simulator built with Python and JavaScript.', 'Anupam-oo7/honey_research'],
  ['Procurement analytics', 'A dashboard for exploring bidding patterns and prioritizing public procurement records for review.', 'Anupam-oo7/Mhash_2026'],
]

function Orbit() {
  return <svg viewBox="-200 -200 400 400" aria-hidden="true" className="hidden md:block w-full">
    <defs>
      <linearGradient id="light" x2="1" y2="1">
        <stop stopColor="#91faff"/><stop offset="1" stopColor="#4153ff"/>
      </linearGradient>
    </defs>
    {Array.from({length: 66}, (_, i) =>
      <ellipse key={i} cx="54" rx="112" ry="66" fill="none" stroke="url(#light)"
        strokeOpacity=".67" transform={`rotate(${i * 360 / 66}) rotate(32 54 0)`}/>
    )}
  </svg>
}

function App() {
  return <div className="mx-auto max-w-6xl px-6 sm:px-12">
    <header className="flex flex-wrap items-center justify-between gap-5 py-7 border-b">
      <a href="#home" className="font-bold text-xl tracking-tight">Anupam Anand<span className="text-cyan-300">.</span></a>
      <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
        <a href="#projects">Projects</a><a href="#blog">Blog</a>
        <a href="#video">Videography &amp; Editing</a><a href="#contact">Contact</a>
      </nav>
    </header>
    <main>
      <section id="home" className="grid md:grid-cols-[3fr_2fr] items-center gap-8 py-16 md:py-22">
        <div>
          <p className="label">MIT Manipal / CCE ’28</p>
          <h1 className="text-5xl lg:text-7xl tracking-tight font-semibold my-6">Hi, I’m Anupam.</h1>
          <p className="text-lg text-slate-300 max-w-lg leading-relaxed">I build computer vision models and backend tools. Away from code, I shoot and edit videos.</p>
          <div className="flex gap-6 items-center mt-8 text-sm font-medium">
            <a className="rounded-full bg-cyan-200 text-slate-950 px-5 py-3 hover:bg-white" href="#projects">Explore projects ↓</a>
            <a href="https://github.com/Anupam-oo7">GitHub ↗</a>
          </div>
        </div>
        <Orbit/>
      </section>
      <section id="projects" className="border-t py-12">
        <p className="label">01 / Engineering</p><h2>Selected projects</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {projects.map(([name, description, repo]) =>
            <article key={name} className="p-6 rounded-2xl bg-white/3 border">
              <h3 className="text-xl font-medium mb-3">{repo ?
                <a href={'https://github.com/' + repo}>{name} <span className="text-cyan-300">↗</span></a> : name}</h3>
              <p className="text-slate-400 leading-relaxed">{description}</p>
            </article>
          )}
        </div>
      </section>
      <section id="blog" className="border-t py-10">
        <p className="label">02 / Writing</p><h2>Blog</h2>
      </section>
      <section id="video" className="border-t py-10">
        <p className="label">03 / Film</p><h2>Videography &amp; Editing</h2>
      </section>
    </main>
    <footer id="contact" className="border-t py-10 flex flex-wrap gap-6">
      <a href="mailto:anupam.wrk@gmail.com">anupam.wrk@gmail.com</a>
      <a href="https://www.linkedin.com/in/anupam-anand-oo7/">LinkedIn ↗</a>
    </footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
