import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { BeforeAfter } from "@/components/before-after";
import { ContactForm } from "@/components/contact-form";
import { Header } from "@/components/header";
import { Reveal } from "@/components/reveal";
import { WorkVideo } from "@/components/work-video";
import { faqs, frequencies, insideOutside, nav, outsideOnly, site } from "@/lib/site";

import hero from "@/assets/hero.jpg";
import trenton from "@/assets/trenton.jpg";
import softwash from "@/assets/softwash.jpg";
import gutters from "@/assets/gutters.jpg";
import lantern from "@/assets/lantern.jpg";
import specialty from "@/assets/specialty.jpg";
import wordmark from "@/assets/wordmark.png";
import glassBefore from "@/assets/ba/glass-before.jpg";
import glassAfter from "@/assets/ba/glass-after.jpg";
import frameBefore from "@/assets/ba/frame-before.jpg";
import frameAfter from "@/assets/ba/frame-after.jpg";
import trackBefore from "@/assets/ba/track-before.jpg";
import trackAfter from "@/assets/ba/track-after.jpg";
import deckBefore from "@/assets/ba/deck-before.jpg";
import deckAfter from "@/assets/ba/deck-after.jpg";
import pathBefore from "@/assets/ba/path-before.jpg";
import pathAfter from "@/assets/ba/path-after.jpg";
import gutterBefore from "@/assets/ba/gutter-before.jpg";
import gutterAfter from "@/assets/ba/gutter-after.jpg";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-ink-800";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-ink-900 ring-1 ring-ink-200 transition-colors hover:bg-paper";

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-amber-500 ${className}`} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden />
      ))}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  children,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-display mt-3 text-4xl text-ink-950 sm:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-ink-600">{children}</p>}
    </Reveal>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-linear-to-b from-glass-50 to-white"
      />
      <div className="container-page grid items-center gap-12 pt-10 pb-16 sm:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-24">
        <div>
          <p className="eyebrow">Hattiesburg, Mississippi</p>
          <h1 className="h-display mt-4 text-[2.9rem] text-ink-950 sm:text-6xl xl:text-7xl">
            Crystal-clear windows, <em className="text-glass-700">cleaned by hand.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            Residential window cleaning done the traditional way — scrubbed, squeegeed, and detailed
            until the glass is streak-free. Serving {site.serviceArea}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className={btnPrimary}>
              Request a quote <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href={site.phoneHref} className={btnGhost}>
              <Phone className="size-4 text-glass-700" aria-hidden /> {site.phone}
            </a>
          </div>
          <a
            href={site.google}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 text-sm text-ink-600 hover:text-ink-900"
          >
            <Stars />
            <span>
              <strong className="font-semibold text-ink-900">5.0</strong> rating on Google
            </span>
          </a>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-900/15 lg:aspect-[5/5.2]">
            <Image
              src={hero}
              alt="A lakeside building with tall, freshly cleaned glass walls reflecting the pines"
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[70%_50%]"
            />
          </div>
          <div className="absolute -bottom-6 left-4 max-w-[17rem] rounded-2xl bg-white p-4 shadow-xl ring-1 shadow-ink-900/10 ring-ink-100 sm:left-auto sm:-right-2 lg:-left-8 lg:right-auto">
            <p className="text-sm font-semibold text-ink-950">Owner-operated</p>
            <p className="mt-1 text-sm leading-snug text-ink-600">
              {site.owner} does the work himself — on time, every time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = ["On time", "Clear communication", "Hardworking", "Honest", "Exceeds expectations"];
  return (
    <section aria-label="What clients say" className="border-y border-ink-100 bg-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-6 text-sm text-ink-700">
        <span className="font-medium text-ink-500">Clients describe the work as:</span>
        {items.map((item) => (
          <span key={item} className="inline-flex items-center gap-2 font-medium">
            <Check className="size-4 text-glass-600" aria-hidden /> {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-6 space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-snug">
          <span
            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
              dark ? "bg-white/15 text-white" : "bg-glass-100 text-glass-700"
            }`}
          >
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
          <span className={dark ? "text-white/90" : "text-ink-700"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const extras = [
  {
    title: "Soft washing",
    body: "Low-pressure cleaning with the right solutions to gently remove dirt, algae, and mildew from siding, roofs, driveways, decks, and other surfaces. A safer method than high-pressure washing that leaves everything looking clean and refreshed.",
    image: softwash,
    alt: "Soft washing the exterior of a dome-shaped home from its deck",
    position: "object-center",
  },
  {
    title: "Gutter cleaning",
    body: "Leaves, debris, and buildup cleared from gutters and downspouts so water flows freely. Helps protect your property from overflow, water damage, and unnecessary wear.",
    image: gutters,
    alt: "A freshly cleared gutter along a shingle roof",
    position: "object-center",
  },
  {
    title: "Exterior details",
    body: "Light fixtures, lanterns, and similar outdoor surfaces. These pair well with window cleaning, soft washing, or gutter work for a cleaner, more finished look.",
    image: lantern,
    alt: "A copper gas lantern mounted on a brick wall",
    position: "object-center",
  },
  {
    title: "Specialty services",
    body: "Hard water stain removal, adhesive and residue removal, and precision razor work for paint overspray. Assessed first, with price and expectations agreed on before any work begins.",
    image: specialty,
    alt: "Razor scraper in hand while removing a painted mural from large glass panes",
    position: "object-center",
  },
];

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHead
          eyebrow="Main service"
          title={<>Window cleaning, <em>inside and out.</em></>}
        >
          Traditional methods leave your windows crystal clear and streak-free — and the job
          doesn&rsquo;t stop at the glass.
        </SectionHead>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl bg-ink-900 p-7 text-white sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <h3 className="h-display text-3xl">Inside &amp; Outside</h3>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-glass-200 uppercase">
                Most thorough
              </span>
            </div>
            <CheckList items={insideOutside} dark />
          </Reveal>
          <Reveal delay={0.08} className="rounded-3xl bg-paper p-7 ring-1 ring-ink-100 sm:p-10">
            <h3 className="h-display text-3xl text-ink-950">Outside Only</h3>
            <CheckList items={outsideOnly} />
          </Reveal>
        </div>

        <Reveal className="mt-6 grid gap-6 rounded-3xl p-7 ring-1 ring-ink-100 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h3 className="text-lg font-semibold text-ink-950">One-time or on a schedule</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {frequencies.map((f) => (
                <li key={f} className="rounded-full bg-glass-50 px-4 py-2 text-sm font-medium text-glass-700 ring-1 ring-glass-200">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[15px] leading-relaxed text-ink-600">
            Frequency affects both price and results. First-time cleanings are priced based on the
            condition of the windows and may adjust afterwards — any changes are discussed ahead of time.
          </p>
        </Reveal>

        <div className="mt-20 sm:mt-24">
          <SectionHead eyebrow="Additional services" title="The rest of the exterior, too." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-100">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover ${s.position}`}
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink-950">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Method() {
  const steps = [
    { n: "01", title: "Scrubbed", body: "Every pane is scrubbed to loosen dirt, pollen, and buildup." },
    { n: "02", title: "Squeegeed", body: "Glass is pulled clean by hand for a streak-free finish." },
    { n: "03", title: "Detailed", body: "Edges, sills, and tracks get full 360° microfiber and foam detailing." },
  ];
  return (
    <section className="bg-ink-950 py-20 text-white sm:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink-800 ring-1 ring-white/10">
          <WorkVideo />
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow !text-glass-300">The method</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">
              No shortcuts. <em className="text-glass-300">Just the craft.</em>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
              Traditional tools in practiced hands — the same careful routine on every window of your home.
            </p>
          </Reveal>
          <ol className="mt-10 space-y-7">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <li className="flex gap-5">
                  <span className="font-display text-2xl text-glass-300">{s.n}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1 text-white/70">{s.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const results = [
  { label: "Window glass", tag: "Window cleaning", before: glassBefore, after: glassAfter },
  { label: "Frames and sills", tag: "Window cleaning", before: frameBefore, after: frameAfter },
  { label: "Window tracks", tag: "Window cleaning", before: trackBefore, after: trackAfter },
  { label: "Deck and siding", tag: "Soft washing", before: deckBefore, after: deckAfter },
  { label: "Stone walkway", tag: "Soft washing", before: pathBefore, after: pathAfter },
  { label: "Gutters", tag: "Gutter cleaning", before: gutterBefore, after: gutterAfter },
];

function Results() {
  return (
    <section id="results" className="bg-paper py-20 sm:py-28">
      <div className="container-page">
        <SectionHead eyebrow="Results" title={<>See the <em>difference.</em></>}>
          Real jobs, unedited. Drag the handle on any photo to compare before and after.
        </SectionHead>
        <div className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((r, i) => (
            <Reveal key={r.label} delay={(i % 3) * 0.06}>
              <figure>
                <BeforeAfter before={r.before} after={r.after} label={r.label} />
                <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-ink-950">{r.label}</span>
                  <span className="text-sm text-ink-500">{r.tag}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      title: "Reach out",
      body: "Call or send the form with a few details about your home and what you'd like cleaned.",
    },
    {
      title: "Agree on the plan",
      body: "You get a clear price up front. Specialty work is assessed first, so price and expectations are settled before anything starts.",
    },
    {
      title: "The cleaning",
      body: "Trenton arrives on time and works through every window — glass, sills, tracks, and screens.",
    },
    {
      title: "Keep it clear",
      body: "Leave it as a one-time visit, or set a recurring schedule that suits your home.",
    },
  ];
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHead eyebrow="How it works" title="Simple from first call to final pane." center />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <li className="relative border-t border-ink-200 pt-6">
                <span className="absolute -top-px left-0 h-0.5 w-10 bg-glass-600" aria-hidden />
                <span className="font-display text-3xl text-glass-700">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink-950">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink-100">
            <Image
              src={trenton}
              alt="Trenton Hyatt squeegeeing the front window of a brick home"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <SectionHead eyebrow="About" title={<>Meet <em>Trenton Hyatt.</em></>} />
          <Reveal>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-600">
              <p>
                Hyatt Services is owned and operated by Trenton Hyatt in Hattiesburg, Mississippi. When
                you book, Trenton is the one who shows up — and the one who makes sure the job is done right.
              </p>
              <p>
                The focus is residential homes, cleaned with traditional methods and real attention to
                detail: not just the glass, but the sills, tracks, and screens around it.
              </p>
            </div>
            <div className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-ink-100">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Stars />
                <p className="font-semibold text-ink-950">5.0 on Google</p>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
                Clients note that Trenton is on time, communicates clearly, is hardworking and honest,
                and consistently exceeds expectations.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-glass-700">
                <a href={site.google} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-ink-900">
                  Read reviews on Google <ArrowUpRight className="size-4" aria-hidden />
                </a>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-ink-900">
                  Follow on Facebook <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <SectionHead eyebrow="FAQ" title="Good to know.">
          Don&rsquo;t see your question?{" "}
          <a href="#contact" className="font-semibold text-glass-700 underline-offset-4 hover:underline">
            Just ask.
          </a>
        </SectionHead>
        <Reveal className="divide-y divide-ink-100 border-y border-ink-100">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-medium text-ink-950 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-ink-500 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pr-10 pb-6 leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Service area", value: site.serviceArea, href: undefined },
  ];
  return (
    <section id="contact" className="bg-glass-50 py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <div>
          <SectionHead eyebrow="Get in touch" title={<>Ready for <em>clearer windows?</em></>}>
            Tell us a little about your home and what you need. Trenton will follow up with next steps.
          </SectionHead>
          <Reveal>
            <ul className="mt-10 space-y-6">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-glass-700 ring-1 ring-glass-200">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-ink-500">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold break-words text-ink-950 hover:text-glass-700">
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-ink-950">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink-950 pt-16 pb-28 text-white/70 sm:pb-12">
      <div className="container-page">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Image src={wordmark} alt="Hyatt Services" className="-ml-2 h-12 w-auto invert" />
            <p className="mt-4 text-sm leading-relaxed">
              {site.tagline}. Owner-operated by {site.owner}, serving {site.serviceArea}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 text-sm sm:gap-16">
            <nav aria-label="Footer">
              <p className="font-semibold text-white">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="hover:text-white">{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="font-semibold text-white">Contact</p>
              <ul className="mt-4 space-y-2.5">
                <li><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
                <li><a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a></li>
                <li><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a></li>
                <li><a href={site.google} target="_blank" rel="noopener noreferrer" className="hover:text-white">Google reviews</a></li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
          © {site.name} · {site.city}, {site.state}
        </p>
      </div>
    </footer>
  );
}

function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 p-3 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-ink-900 ring-1 ring-ink-200">
          <Phone className="size-4 text-glass-700" aria-hidden /> Call
        </a>
        <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-ink-900 py-3 text-sm font-semibold text-white">
          Request a quote
        </a>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Services />
        <Method />
        <Results />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
