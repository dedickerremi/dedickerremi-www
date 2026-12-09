import { Dictionary } from "@/lib/dictionaries/dictionaries"
import { SELECTED_WORK } from "../Experience/projects"
import { Skill } from "./components/Skill"
import { SKILLS } from "./skills"

/* Rendering order is editorial: outermost layer of the system first. */
const GROUPS = [
  "frontend",
  "backend",
  "database",
  "thirdParties",
  "soft",
] as const

type GroupKey = (typeof GROUPS)[number]

/** How many of the shipped projects each tool appears in. */
const USAGE_COUNT = SELECTED_WORK.reduce<
  Record<string, number>
>((counts, { project }) => {
  for (const skill of project.skills) {
    counts[skill.name] = (counts[skill.name] ?? 0) + 1
  }
  return counts
}, {})

/** Most-used first. Array.prototype.sort is stable, so ties keep their order. */
function byUsage(group: GroupKey) {
  return [...SKILLS[group]].sort(
    (a, b) => (USAGE_COUNT[b.name] ?? 0) - (USAGE_COUNT[a.name] ?? 0)
  )
}

export const Skills = ({ dict }: { dict: Dictionary["skills"] }) => {
  return (
    <section id="skills" className="shell portfolio-section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="portfolio-heading">{dict.title}<span aria-hidden>.</span></h2>
      <p className="section-intro">{dict.standfirst}</p>
      <dl className="skills-grid">
        {GROUPS.map((group) => (
          <div key={group} className="skill-group">
            <dt>{dict.groups[group]}</dt>
            <dd>
              <ul>
                {byUsage(group).map((skill) => (
                  <li key={skill.name}><Skill skill={skill} /></li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
