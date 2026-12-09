import { CountryCode, getDictionary } from "@/lib/dictionaries/dictionaries"
import { Settings } from "@/settings"
import Link from "next/link"
import { LanguageSwitcher } from "./ui/LanguageSwitcher"

export async function Navbar({ lang }: { lang: CountryCode }) {
  const dict = await getDictionary(lang)
  const sections = [
    { href: "#work", label: dict.nav.work },
    { href: "#experience", label: dict.nav.experience },
    { href: "#skills", label: dict.nav.skills },
    { href: "#about", label: dict.nav.about },
  ]

  return (
    <header className="site-header">
      <div className="shell header-layout">
        <Link href={`/${lang}/home`} className="site-brand" aria-label="Rémi Dedicker">
          <span aria-hidden>RD</span>
        </Link>
        <nav className="site-nav" aria-label={dict.header.navigation}>
          {sections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher lang={lang} label={dict.header.language} />
          <a className="header-cv" href={Settings.urls.CV} target="_blank" rel="noopener noreferrer">
            {dict.header.downloadCV} <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </header>
  )
}
