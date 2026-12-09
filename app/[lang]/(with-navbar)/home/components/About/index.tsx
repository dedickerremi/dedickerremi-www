import { ABOUT, EDUCATION } from "@/lib/content/site"
import { Dictionary } from "@/lib/dictionaries/dictionaries"

export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className="about-band" aria-labelledby="about-title">
      <div className="shell portfolio-section about-layout">
        <div>
          <h2 id="about-title" className="portfolio-heading">{dict.title}<span aria-hidden>.</span></h2>
          <div className="about-copy">
            {ABOUT.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <aside className="education-card">
          <p className="section-label">{dict.education}</p>
          <h3>{EDUCATION.degree}</h3>
          <p className="education-school">{EDUCATION.school} · {EDUCATION.period}</p>
          <p>{EDUCATION.summary}</p>
        </aside>
      </div>
    </section>
  )
}
