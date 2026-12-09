"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CountryCode } from "@/lib/dictionaries/dictionaries"

const LOCALES: Array<CountryCode> = ["en", "fr"]

/** Swaps the leading locale segment of the current path, keeping the rest. */
function pathForLocale(pathname: string, locale: CountryCode) {
  const segments = pathname.split("/").filter(Boolean)
  if (LOCALES.includes(segments[0] as CountryCode)) {
    segments[0] = locale
  } else {
    segments.unshift(locale)
  }
  return `/${segments.join("/")}`
}

export function LanguageSwitcher({ lang, label }: { lang: CountryCode; label: string }) {
  const pathname = usePathname() ?? `/${lang}`

  return (
    <div className="language-control" role="group" aria-label={label}>
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={pathForLocale(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-label={locale === "en" ? "English" : "Français"}
          aria-current={locale === lang ? "page" : undefined}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}
