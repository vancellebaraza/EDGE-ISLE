import Image from "next/image";
import Link from "next/link";
import { BRAND, CONTACT, INSIGHTS_LIVE, MAIN_NAV } from "@/lib/constants";
import { ButtonLink } from "@/components/section";

/**
 * Shared chrome: skip link, header, <main id="main">, footer.
 * Used by the (site) layout and by not-found.tsx, which renders under the root layout
 * and would otherwise lose the header and footer.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

function SiteHeader() {
  return (
    <header className="border-b border-grey-25 bg-paper">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 sm:px-8 lg:px-12">
        <Link href="/" aria-label={`${BRAND.name}, home`} className="shrink-0">
          <Image
            src="/brand/edge-isle-logo.svg"
            alt=""
            width={140}
            height={60}
            priority
            unoptimized
            className="h-auto w-[120px] sm:w-[140px]"
          />
        </Link>
        <nav aria-label="Main" className="order-3 w-full md:order-none md:w-auto">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-semibold">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-2 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="/start-a-project">Start a project</ButtonLink>
      </div>
    </header>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-site gap-10 px-5 py-14 sm:px-8 md:grid-cols-3 lg:px-12">
        <div>
          <Image
            src="/brand/edge-isle-logo-reversed.svg"
            alt={BRAND.name}
            width={160}
            height={68}
            unoptimized
            className="h-auto w-[160px]"
          />
          <p className="eyebrow mt-4 text-grey">{BRAND.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-1">
            <li>
              <Link href="/ways-to-work" className="inline-block py-1 hover:underline">
                Ways to work
              </Link>
            </li>
            {/* Insights shows only with 4+ published posts (build plan M11). */}
            {INSIGHTS_LIVE ? (
              <li>
                <Link href="/insights" className="inline-block py-1 hover:underline">
                  Insights
                </Link>
              </li>
            ) : null}
            <li>
              <Link href="/privacy" className="inline-block py-1 hover:underline">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-block py-1 hover:underline">
                Terms
              </Link>
            </li>
          </ul>
        </nav>

        <address className="space-y-1 not-italic">
          <p>{CONTACT.address}</p>
          <p>
            <a href={`mailto:${CONTACT.email}`} className="hover:underline">
              {CONTACT.email}
            </a>
          </p>
          <p>
            <a href={`tel:${CONTACT.phoneE164}`} className="hover:underline">
              {CONTACT.phoneDisplay}
            </a>
          </p>
          <p>{BRAND.handle}</p>
        </address>
      </div>
      <div className="border-t border-ink-soft">
        <p className="mx-auto max-w-site px-5 py-5 text-sm text-grey sm:px-8 lg:px-12">
          &copy; {year} {BRAND.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
