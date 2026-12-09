import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { HeroParallax } from "@/components/home/hero-parallax";
import { HeroVideo } from "@/components/home/hero-video";
import { HERO_LAYERS, HEADLINE_SPEED } from "@/components/home/hero-layers";
import { BRAND, HOME_COPY, SERVICES } from "@/lib/constants";

/** Oversize a moving layer upward by its own travel distance so its edge never shows. */
function layerStyle(speed: number): React.CSSProperties {
  return { top: `-${speed}%`, height: `${100 + speed}%` };
}

/**
 * Homepage hero: one full-screen block (100svh).
 * Stack, bottom to top: optional video, back layers, readability scrim, headline layer
 * (the middle layer), front layers, frosted services strip. The header floats over it.
 */
export function Hero() {
  const back = HERO_LAYERS.filter((l) => l.placement === "back");
  const front = HERO_LAYERS.filter((l) => l.placement === "front");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="tone-dark group/hero relative h-svh min-h-[34rem] overflow-hidden"
    >
      {/* Optional video, behind everything. Renders nothing unless /public/video/hero.mp4 exists. */}
      <HeroVideo />

      <HeroParallax>
        {back.map(({ id, speed, Layer }) => (
          <div
            key={id}
            data-hero-speed={speed}
            className="absolute inset-x-0 will-change-transform"
            style={layerStyle(speed)}
          >
            <Layer />
          </div>
        ))}

        {/* Dark gradient under the text so it stays readable over shapes and video */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.78)_0%,rgb(0_0_0/0.5)_45%,rgb(0_0_0/0.15)_100%),linear-gradient(0deg,rgb(0_0_0/0.65)_0%,transparent_45%)]"
        />

        {/* The headline is the middle layer */}
        <div data-hero-speed={HEADLINE_SPEED} className="absolute inset-0 will-change-transform">
          <div className="mx-auto flex h-full max-w-site flex-col justify-center px-5 pt-20 pb-40 sm:px-8 md:pb-32 lg:px-12">
            <p className="eyebrow mb-4 text-white/75">{BRAND.tagline}</p>
            <h1 id="hero-heading" className="mb-5 max-w-4xl">
              {HOME_COPY.headline}
            </h1>
            <p className="text-muted-ui mb-7 max-w-xl text-lg md:text-xl">
              {HOME_COPY.supportingLine}
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/start-a-project" size="lg" arrow>
                {HOME_COPY.primaryCta}
              </ButtonLink>
              <ButtonLink href="/work" size="lg" variant="onDark">
                {HOME_COPY.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>

        {front.map(({ id, speed, Layer }) => (
          <div
            key={id}
            data-hero-speed={speed}
            className="pointer-events-none absolute inset-x-0 will-change-transform"
            style={layerStyle(speed)}
          >
            <Layer />
          </div>
        ))}
      </HeroParallax>

      {/* Frosted strip pinned to the bottom: the six services and a Start a project button */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/12 bg-black/40 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex max-w-site flex-col gap-3 px-5 py-3 sm:px-8 lg:flex-row lg:items-center lg:gap-6 lg:px-12 lg:py-4">
          <nav aria-label="Services" className="min-w-0 flex-1">
            <ul className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 lg:grid lg:grid-cols-6 lg:gap-3 lg:overflow-visible lg:pb-0">
              {SERVICES.map((service) => (
                <li key={service.slug} className="shrink-0 snap-start lg:shrink">
                  <Link
                    href={`/services/${service.slug}`}
                    className="block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm whitespace-nowrap text-white/85 transition-[background-color,color] duration-150 ease-(--ease-out) hover:bg-white/15 hover:text-white lg:rounded-none lg:border-0 lg:border-l lg:bg-transparent lg:px-3 lg:py-1 lg:leading-snug lg:whitespace-normal lg:hover:bg-transparent"
                  >
                    <span className="mr-2 text-white/50 lg:block">{service.number}</span>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink href="/start-a-project" className="w-full shrink-0 lg:w-auto">
            {HOME_COPY.primaryCta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
