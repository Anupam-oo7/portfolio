import { GravityText } from './BlackHole'
import { useEffect, useState } from 'react'

const views = ['work', 'blog', 'editing']
function currentView() {
  const hash = location.hash.slice(1)
  if (studies.some(study => study.path === hash)) return hash
  return hash === 'video' ? 'editing' : views.includes(hash) ? hash : 'work'
}

export function useView() {
  const [view, setView] = useState(currentView)
  useEffect(() => {
    function navigate() { if (location.hash !== '#contact') setView(currentView()) }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({behavior: 'instant'})
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [view])
  return view
}

export function Navigation({ view }) {
  return <nav aria-label="Portfolio" className="view-switch">
    {views.map(item => <a key={item} href={'#' + item} aria-current={view === item ? 'page' : undefined}><GravityText>{item[0].toUpperCase() + item.slice(1)}</GravityText></a>)}
  </nav>
}

// Entries use { name, description, href, category, image }.
const collections = { blog: [], editing: [] }

export function Collection({ view }) {
  const items = collections[view]
  const blog = view === 'blog'
  return <section className="mx-auto max-w-[1040px] py-32 min-h-[65vh]">
    <p className="label"><GravityText>{blog ? 'Writing' : 'Videography'}</GravityText></p>
    <h1 className="text-6xl font-semibold tracking-tight mt-4 mb-8"><GravityText>{blog ? 'Blog' : 'Editing'}</GravityText></h1>
    {items.length ? <Cards items={items}/> : <p className="text-muted mb-8"><GravityText>{blog ? 'No posts published yet.' : 'No videos published yet.'}</GravityText></p>}
    <a href="#work" className="text-accent">← Back to work</a>
  </section>
}

const covers = [
  ['#69e3ab', 'Crop health'],
  ['#ff9572', 'Computer vision'],
  ['#ffc95a', 'Encryption research'],
  ['#a59afa', 'Data analysis'],
]

function Artwork({ index }) {
  const lines = Array.from({length: 32}, (_, i) => i)
  const viewBox = ['-3.4 4.7 750 530', '0 .5 750 530', '0 0 750 530', '0 30 750 530']
  return <svg viewBox={viewBox[index]} preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" aria-hidden="true">
    {index === 0 && <g transform="translate(375 265) rotate(36)">
      {lines.map(i => <ellipse key={i} rx={146-i*4.5} ry="222" transform={`rotate(${i*.65})`}/>)}
      <path d="M0 -222V244" strokeWidth="3"/>
    </g>}
    {index === 1 && <g transform="translate(375 265)">
      {lines.map(i => <path key={i} transform={`rotate(${i*3}) scale(${1-i*.023})`}
        d="M0 -208C115 -70 228 38 126 152S-195 201 -163 34Q-110 67 -86 88Q-118 -35 0 -208Z"/>)}
      <path d="M-220 -150v-60h60M160 -210h60v60M220 150v60h-60M-160 210h-60v-60" strokeWidth="4"/>
    </g>}
    {index === 2 && <g transform="translate(375 265)">
      {lines.map(i => <polygon key={i} points="0,-225 195,-112 195,112 0,225 -195,112 -195,-112"
        transform={`rotate(${i*3}) scale(${.945**i})`} strokeWidth="2"/>)}
    </g>}
    {index === 3 && lines.map(i => <path key={i} strokeWidth="2"
      d={`M0 ${360+i*5} C180 ${340-i*8} 195 ${70+i*10} 360 ${225+i*6} S540 ${10+i*10} 750 ${85+i*6}`}/>)}
  </svg>
}

const studies = [
  {
    path: 'project/krishimitra',
    context: 'Team project, Microsoft AI Unlocked 2026',
    date: 'March 2026',
    contributors: 'PurpleSky960, Vai1711',
    status: 'Top 54 at Microsoft AI Unlocked 2026',
    overview: 'KrishiMitra uses image classification to identify crop diseases across five crops. The project brings multiple crops into a single tool, with separate frontend and backend components.',
    features: ['Crop image classification', 'Disease identification across five crops'],
  },
  {
    path: 'project/calcburns',
    context: 'Computer vision, MAHE Lifeathon 2.0',
    status: 'Prototype developed for MAHE Lifeathon 2.0',
    overview: 'CalcBurns explores how to estimate the area of a burn from an image. The project focuses on the size of the affected region, with computer vision providing the basis for the estimate.',
    features: ['Image analysis', 'Burn area estimation'],
  },
  {
    path: 'project/honey-encryption',
    context: 'Research project',
    date: 'October 2026',
    contributors: 'Anupam-oo7',
    technology: 'Python and JavaScript',
    overview: 'The project brings together two ways to explore honey encryption. A dashboard presents the research, and an interactive simulator lets readers explore the topic through a demonstration.',
    features: ['Research dashboard', 'Interactive simulator'],
  },
  {
    path: 'project/procurement-analytics',
    context: 'Government procurement auditing',
    date: 'September 2026',
    contributors: 'Anupam-oo7',
    status: 'TED eForms prototype',
    technology: 'Python, SQLite, Streamlit and FastAPI',
    overview: 'Which tenders should an investigator review first? The dashboard compares bidding patterns across similar procurement records. It explains the evidence behind each priority score so investigators can decide what warrants a closer look. A flag alone does not establish wrongdoing.',
    features: ['Peer comparisons', 'Investigation priority scores', 'Case explanations'],
  },
]

export function ProjectPage({ view, projects }) {
  const index = studies.findIndex(study => study.path === view)
  const [name, , repo] = projects[index]
  const study = studies[index]
  const info = [
    ['My role', study.role],
    ['Team', study.team],
    ['GitHub contributors', study.contributors],
    ['Repository created', study.date],
    ['Timeline & status', study.status],
    ['Technology', study.technology],
    ['Project type', covers[index][1]],
  ].filter(([, value]) => value)
  useEffect(() => {
    const original = document.title
    document.title = name + ' | Anupam Anand'
    return () => { document.title = original }
  }, [name])
  return <article className="case-study mx-auto max-w-[880px] py-12">
    <a className="text-accent" href={'#card-' + index}>← Back to work</a>
    <h1 className="mt-14 mb-5 font-semibold tracking-tight">{name}</h1>
    <div className="flex justify-between flex-wrap gap-4">
      <p className="text-muted">{study.context}</p>
      {repo && <a className="text-accent" href={'https://github.com/' + repo}>View on GitHub ↗</a>}
    </div>
    {study.screenshots?.map(({src, alt}) =>
      <img key={src} className="rounded-2xl mt-8 w-full" src={src} alt={alt}/>
    )}
    <section className="py-12">
      <h2>Info</h2>
      <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
        {info.map(([label, value]) => <div key={label} className="border-t pt-5">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>)}
      </dl>
    </section>
    <section className="border-y py-10">
      <h2>Overview</h2>
      <p className="text-lg text-muted leading-relaxed">{study.overview}</p>
      <h2 className="mt-10">Features</h2>
      <ul className="list-disc pl-5 space-y-2 text-muted marker:text-accent">
        {study.features.map(feature => <li key={feature}>{feature}</li>)}
      </ul>
    </section>
  </article>
}

export function Work({ projects }) {
  return <section id="projects" aria-label="Selected projects" className="mx-auto max-w-[1040px] pb-20">
    <Cards items={projects.map(([name, description], index) => ({
      name, description, href: '#' + studies[index].path, id: 'card-' + index, category: covers[index][1],
    }))}/>
  </section>
}

function Cards({ items }) {
  return items.map(({ name, description, href, category, image, id }, index) => {
      const Tag = href ? 'a' : 'article'
      return <Tag id={id} key={name} className="project" href={href}
        style={{'--tone': covers[index % covers.length][0]}}>
        <div className="flex justify-between gap-4">
          <div>
            <h2 className="text-2xl mt-0 mb-2">{name}</h2>
            <p className="text-sm text-muted leading-relaxed"><b className="text-ink">{category}</b> — {description}</p>
          </div>
          {href && <span className="project-arrow text-2xl" aria-hidden="true">↗</span>}
        </div>
        <div className="cover">{image ? <img src={image} alt="" className="w-full"/> : <Artwork index={index % covers.length}/>}</div>
      </Tag>
  })
}
