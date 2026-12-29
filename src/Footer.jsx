import GitHubIcon from './GitHubIcon'
﻿import { GravityText } from './BlackHole'

const contacts = [
  ['LinkedIn', 'https://www.linkedin.com/in/anupam-anand-oo7/',
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1 7v10h3V9Zm1.5-4.8a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM10 9v10h3v-5.3c0-3.1 3.5-3.2 3.5 0V19h3v-6.2c0-4.7-4.8-4.9-6.5-2.5V9Z" fillRule="evenodd"/></svg>],
  ['GitHub', 'https://github.com/Anupam-oo7',
    <GitHubIcon size={28}/>],
  ['X (Twitter)', 'https://x.com/AnupamA46596940',
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M2 2h6.5l5 6.7L19.3 2H22l-7.3 8.3L23 22h-6.5l-5.7-7.8L4 22H1.3l8.3-9.4L2 2Zm3.6 1.8 11.8 16.4h2L7.6 3.8Z"/>
    </svg>],
  ['Email Anupam', 'mailto:anupam.wrk@gmail.com',
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="3"/>
      <path d="m3 6 9 7 9-7"/>
    </g></svg>],
]

export default function Footer() {
  return <footer id="contact" className="border-t">
    <div className="mx-auto max-w-[880px] py-14 sm:py-20">
      <div className="flex items-start justify-between gap-y-10 flex-wrap">
        <div className="w-full sm:w-auto text-accent">
          <svg width="80" height="64" viewBox="0 0 100 80" role="img" aria-label="o7">
            <use href="#o-seven"/>
          </svg>
          <a href="./RESUME.pdf" target="_blank" rel="noopener noreferrer"
            aria-label="View resume (PDF, opens in a new tab)"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent px-5 py-2.5 text-sm font-medium hover:bg-accent hover:text-canvas">
            <GravityText>Resume</GravityText>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 13 13 3M4 3h9v9"/>
            </svg>
          </a>
        </div>
        <div className="flex w-full sm:w-auto justify-between sm:gap-24">
          <nav aria-label="Footer" className="grid gap-5">
            <p className="label"><GravityText>Main</GravityText></p>
            {['Work', 'Blog', 'Editing'].map(name =>
              <a key={name} href={'#' + name.toLowerCase()}><GravityText>{name}</GravityText></a>)}
          </nav>
          <div>
            <p className="label"><GravityText>Contact</GravityText></p>
            <div className="mt-3 grid grid-cols-2 gap-2 -mx-2">
              {contacts.map(([label, href, icon]) =>
                <a key={label} href={href} aria-label={label} title={label} className="size-11 grid place-items-center">
                  {icon}
                </a>)}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-16 sm:mt-20 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p><GravityText>{'© ' + new Date().getFullYear() + ' Anupam Anand. All rights reserved.'}</GravityText></p>
          <p className="mt-1 text-sm text-muted"><GravityText>Made with love and passion.</GravityText></p>
        </div>
        <p className="text-xs text-muted"><GravityText>Last updated by Anupam on December 29, 2026</GravityText></p>
      </div>
    </div>
  </footer>
}
