import Image from "next/image";
import Link from "next/link";
import { BRAND, CONTACT, INSIGHTS_LIVE, MAIN_NAV } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/button";
import { HeaderFrame } from "@/components/site/header-frame";
import { MobileNav } from "@/components/site/mobile-nav";
import { WhatsAppButton } from "@/components/site/whatsapp-button";

/**
 * Shared chrome: skip link, header, <main id="main">, footer.
 * Used by the (site) layout and by the root not-found.tsx, which renders outside (site)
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
      <WhatsAppButton />
    </>
  );
}

function SiteHeader() {
  return (
    <HeaderFrame>
      <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-5 py-2 sm:px-8 lg:px-12">
        <Link href="/" aria-label={`${BRAND.name}, home`} className="shrink-0 py-1">
          <Image
            src="/brand/edge-isle-logo-reversed.svg"
            alt=""
            width={140}
            height={60}
            priority
            unoptimized
            className="h-auto w-[104px] sm:w-[132px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-3 text-sm font-medium text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href="/start-a-project" className="hidden md:inline-flex">
          Start a project
        </ButtonLink>
        <MobileNav />
      </div>
    </HeaderFrame>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="tone-dark">
      <div className="mx-auto grid max-w-site gap-8 px-5 py-10 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-5">
          <Image
            src="/brand/edge-isle-logo-reversed.svg"
            alt={BRAND.name}
            width={160}
            height={68}
            unoptimized
            className="h-auto w-[160px]"
          />
          <p className="eyebrow mt-5 text-white/70">{BRAND.tagline}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/ways-to-work" className="inline-block py-1.5 text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white">
                Ways to work
              </Link>
            </li>
            {/* Insights shows only with 4+ published posts. */}
            {INSIGHTS_LIVE ? (
              <li>
                <Link href="/insights" className="inline-block py-1.5 text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white">
                  Insights
                </Link>
              </li>
            ) : null}
            <li>
              <Link href="/privacy" className="inline-block py-1.5 text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-block py-1.5 text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
        </nav>

        <address className="space-y-1 not-italic md:col-span-3">
          <p>{CONTACT.address}</p>
          <p>
            <a href={`mailto:${CONTACT.email}`} className="inline-block py-1 text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white">
              {CONTACT.email}
            </a>
          </p>
          <p>
            <a href={`tel:${CONTACT.phoneE164}`} className="inline-block py-1 text-white/75 transition-colors duration-150 ease-(--ease-out) hover:text-white">
              {CONTACT.phoneDisplay}
            </a>
          </p>
          <p>{BRAND.handle}</p>
        </address>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-site px-5 py-5 text-sm text-grey sm:px-8 lg:px-12">
          &copy; {year} {BRAND.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
