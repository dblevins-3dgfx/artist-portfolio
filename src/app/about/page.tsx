/*
 * /about. Copy comes from content/studio.json through src/lib/site.ts, and
 * the optional "Shown at" list reads public venue names and cities from
 * content/venues.json through src/lib/public-venues.ts (#41). The portrait
 * and the easel photo are static files in public/studio/.
 */
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { getPublicVenues } from "@/lib/public-venues";
import { emailIsPublic, site } from "@/lib/site";
import { artistJsonLd } from "@/lib/structured-data";

// The portrait, shown on the page and named as the artist's image in the
// structured data.
const PORTRAIT = "/studio/thomasene.jpg";

export const metadata: Metadata = {
  title: "About",
  description: `${site.artistName}. ${site.tagline}.`,
  alternates: { canonical: "/about/" },
  // A shared About link shows the artist (#43), not the site-wide card.
  openGraph: {
    images: [{ url: PORTRAIT, width: 690, height: 862, alt: `Portrait of ${site.firstName}` }],
  },
};

export default function AboutPage() {
  const venues = getPublicVenues();

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <JsonLd data={artistJsonLd(site, PORTRAIT)} />
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.9fr)]">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Studio</p>
          <h1 className="mt-3 font-heading text-5xl italic">About</h1>
          {site.biography ? (
            site.biography.split(/\n\n+/).map((paragraph) => (
              <p key={paragraph} className="mt-6 max-w-prose text-lg leading-relaxed">
                {paragraph}
              </p>
            ))
          ) : (
            <p className="mt-6 max-w-prose font-script text-4xl leading-snug">{site.tagline}.</p>
          )}
          {!site.biography ? (
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
              A longer account of the work can be added here when it is ready to be written in the artist’s own voice.
            </p>
          ) : null}

          <h2 className="mt-14 font-heading text-3xl italic">Drop us a line</h2>
          <p className="mt-4 text-sm leading-relaxed">
            {site.location ? `${site.location}` : null}
            {site.location ? " · " : null}
            {site.domain}
            {emailIsPublic() ? (
              <>
                {" "}
                ·{" "}
                <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </>
            ) : null}
          </p>
        </div>
        <figure>
          <Image
            src={PORTRAIT}
            alt="Thomasene, smiling."
            width={690}
            height={862}
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="h-auto w-full border border-border bg-card"
          />
          <figcaption className="mt-3 text-sm text-muted-foreground">Thomasene.</figcaption>
        </figure>
      </div>

      {venues.length > 0 ? (
        <section className="mt-16 border-t border-border pt-12">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
            <div>
              <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Exhibitions</p>
              <h2 className="mt-3 font-heading text-3xl italic">Shown at</h2>
            </div>
            <ul className="divide-y divide-border border-t border-b border-border">
              {venues.map((venue) => (
                <li key={venue.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <span className="text-base">{venue.name}</span>
                  {venue.city ? <span className="text-sm text-muted-foreground">{venue.city}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="mt-16 border-t border-border pt-12">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">At the easel</p>
            <h2 className="mt-3 font-heading text-3xl italic">A painting in progress</h2>
          </div>
          <figure>
            <Image
              src="/studio/plein-air.jpg"
              alt="A landscape painting in progress on an easel outdoors, with a palette of oil paint."
              width={1050}
              height={1400}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="h-auto w-full border border-border bg-card"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
