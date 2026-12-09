import { EXPERIENCE } from "@/lib/content/site"
import { Dictionary } from "@/lib/dictionaries/dictionaries"
import { Highlights } from "./components/Highlights"
import { ShippedWork } from "./components/ShippedWork"
import { SELECTED_WORK } from "./projects"

export function SelectedWork({ dict }: { dict: Dictionary["work"] }) {
  return (
    <section id="work" className="shell portfolio-section" aria-labelledby="work-title">
      <h2 id="work-title" className="portfolio-heading">{dict.title}<span aria-hidden>.</span></h2>
      <ul className="project-grid">
        {SELECTED_WORK.map(({ project, artwork }) => (
          <ShippedWork key={project.name} project={project} artwork={artwork} dict={dict} />
        ))}
      </ul>
    </section>
  )
}

export function Experience({ dict }: { dict: Dictionary["experience"] }) {
  return (
    <section id="experience" className="experience-band" aria-labelledby="experience-title">
      <div className="shell portfolio-section experience-layout">
        <div>
          <h2 id="experience-title" className="portfolio-heading">{dict.title}<span aria-hidden>.</span></h2>
          <p className="section-intro">{dict.standfirst}</p>
        </div>
        <ol className="experience-list">
          {EXPERIENCE.map((role, index) => (
            <li key={role.key}>
              <details className="role-details" open={index === 0}>
                <summary>
                  <span className="role-heading">
                    <span className="role-company">{role.company}</span>
                    <span className="role-title">{role.title}</span>
                  </span>
                  <span className="role-period">{role.period}</span>
                  <span className="role-toggle" aria-hidden><span>+</span></span>
                </summary>
                <div className="role-body">
                  <p>{role.summary}</p>
                  <Highlights highlights={role.highlights} label={dict.highlights} />
                  {role.url && (
                    <a className="role-link" href={role.url} target="_blank" rel="noopener noreferrer">
                      {role.company} <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
