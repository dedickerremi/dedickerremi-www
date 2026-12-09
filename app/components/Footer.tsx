import { CONTACT } from "@/lib/content/site"
import { CountryCode, getDictionary } from "@/lib/dictionaries/dictionaries"
import { Links } from "./Links"

export async function Footer({ lang }: { lang: CountryCode }) {
  const { contact } = await getDictionary(lang)

  return (
    <footer id="contact" className="site-footer">
      <div className="shell">
        <div className="contact-card">
          <div>
            <h2 className="portfolio-heading">{contact.title}<span aria-hidden>.</span></h2>
            <p>{contact.standfirst}</p>
          </div>
          <a href={`mailto:${CONTACT.email}`} className="site-button site-button-dark">
            {contact.emailCta}<span aria-hidden>↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Rémi Dedicker</p>
          <Links />
        </div>
      </div>
    </footer>
  )
}
