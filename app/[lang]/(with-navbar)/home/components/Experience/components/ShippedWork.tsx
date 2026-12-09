import Image from "next/image"
import { Dictionary } from "@/lib/dictionaries/dictionaries"
import { ProjectType } from "../projects"

export function ShippedWork({
  project,
  artwork,
  dict,
}: {
  project: ProjectType
  artwork: string
  dict: Dictionary["work"]
}) {
  const { name, company, contribution, gallery, skills, projectLink } = project

  return (
    <li className="project-card">
      <a
        href={projectLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${dict.viewProject}: ${name}`}
        className="project-link"
      >
        <div className={`project-art ${artwork}`}>
          <Image
            fill
            sizes="(min-width: 1280px) 570px, (min-width: 640px) 46vw, 90vw"
            src={gallery[0]}
            alt=""
          />
        </div>
        <div className="project-title">
          <div>
            <p>{company}</p>
            <h3>{name}</h3>
          </div>
          <span className="project-arrow" aria-hidden>↗</span>
        </div>
      </a>
      {contribution && <p className="project-description">{contribution}</p>}
      <details className="project-stack">
        <summary>{dict.showStack}<span aria-hidden>+</span></summary>
        <ul className="project-tags">
          {skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
        </ul>
      </details>
    </li>
  )
}
