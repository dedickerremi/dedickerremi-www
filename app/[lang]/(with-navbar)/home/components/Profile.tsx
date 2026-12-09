import { FACTS, PROFILE_IMAGE } from "@/lib/content/site"
import { Dictionary } from "@/lib/dictionaries/dictionaries"
import Image from "next/image"

type ProfileProps = {
  dict: Dictionary["homepage"]
  facts: Dictionary["facts"]
  contactLabel: string
}

export function Profile({ dict, facts, contactLabel }: ProfileProps) {
  const overview = FACTS.filter(({ key, value }) => key !== "location" && value)

  return (
    <section className="shell profile" aria-labelledby="profile-title">
      <div className="profile-grid">
        <div className="profile-copy">
          <p className="profile-role">
            <span aria-hidden className="role-mark" />
            {dict.jobPosition}
          </p>
          <h1 id="profile-title">
            Rémi{" "}<br />Dedicker<span className="profile-period" aria-hidden>.</span>
          </h1>
          <p className="profile-intro">{dict.headline}</p>
          <div className="profile-actions">
            <a href="#work" className="site-button site-button-dark">
              {dict.viewWork}<span aria-hidden>↓</span>
            </a>
            <a href="#contact" className="site-button site-button-quiet">
              {contactLabel}<span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <figure className="profile-figure">
          <div className="profile-image">
            <Image
              src={PROFILE_IMAGE}
              alt={dict.portrait}
              fill
              priority
              sizes="(min-width: 1280px) 462px, (min-width: 768px) 39vw, 90vw"
              className="object-cover"
            />
            <span className="photo-corner photo-corner-top" aria-hidden />
            <span className="photo-corner photo-corner-bottom" aria-hidden />
          </div>
          <figcaption className="profile-caption">
            <span aria-hidden className="location-mark">◎</span> {dict.location}
          </figcaption>
        </figure>
      </div>

      <dl className="profile-facts">
        {overview.map(({ key, value }) => (
          <div key={key}>
            <dt>{facts[key]}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
