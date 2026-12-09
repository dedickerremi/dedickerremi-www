import { CONTACT, PROFILE_IMAGE, PROFILE_NAME } from "@/lib/content/site"
import { CountryCode, getDictionary } from "@/lib/dictionaries/dictionaries"
import { Settings } from "@/settings"
import type { Metadata } from "next"
import { About } from "./components/About"
import { Experience, SelectedWork } from "./components/Experience"
import { Profile } from "./components/Profile"
import { Skills } from "./components/Skills"

type PageParams = {
  params: {
    lang: CountryCode
  }
}

export async function generateMetadata({ params: { lang } }: PageParams): Promise<Metadata> {
  const { homepage } = await getDictionary(lang)
  const title = `${PROFILE_NAME} | ${homepage.jobPosition}`
  const canonical = Settings.homePaths[lang]
  const shareImage = {
    url: "/share-card.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: homepage.shareImageAlt,
  }

  return {
    title,
    description: homepage.description,
    alternates: {
      canonical,
      languages: { ...Settings.homePaths, "x-default": "/" },
    },
    openGraph: {
      type: "website",
      title,
      description: homepage.description,
      url: canonical,
      siteName: PROFILE_NAME,
      locale: lang === "en" ? "en_US" : "fr_FR",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: homepage.description,
      images: [shareImage],
    },
  }
}

export default async function Home({ params: { lang } }: PageParams) {
  const dict = await getDictionary(lang)
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${Settings.siteUrl}${Settings.homePaths[lang]}`,
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      "@id": `${Settings.siteUrl}${Settings.homePaths.en}#profile-title`,
      name: PROFILE_NAME,
      description: dict.homepage.description,
      jobTitle: dict.homepage.jobPosition,
      image: `${Settings.siteUrl}${PROFILE_IMAGE}`,
      sameAs: [CONTACT.linkedin, CONTACT.github],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <Profile dict={dict.homepage} facts={dict.facts} contactLabel={dict.nav.contact} />
      <SelectedWork dict={dict.work} />
      <Experience dict={dict.experience} />
      <Skills dict={dict.skills} />
      <About dict={dict.about} />
    </>
  )
}
