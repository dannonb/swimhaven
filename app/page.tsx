import Image, { type StaticImageData } from "next/image";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import Icon from "./components/Icon";
import WaterCanvas from "./components/WaterCanvas";
import { Wave, TileBand, Marquee, Bubbles } from "./components/Decor";
import {
  business,
  services,
  weeklyChecklist,
  waterTargets,
  greenRescue,
  marquee,
  plans,
  steps,
  faqs,
} from "./content";

// Photos: Unsplash (free under the Unsplash License, https://unsplash.com/license).
import backyardPool from "@/public/images/backyard-pool.jpg"; // Derek Hille
import hotTub from "@/public/images/hot-tub.jpg"; // Hot Tubs of London
import poolCorner from "@/public/images/pool-corner.jpg"; // Alexander Lunyov
import gardenPool from "@/public/images/garden-pool.jpg"; // Adheesha Paranagama
import poolTiles from "@/public/images/pool-tiles.jpg"; // Clark Tai
import pumpRoom from "@/public/images/pump-room.jpg"; // Immo Wegmann
import greenAlgae from "@/public/images/green-algae.jpg"; // Mihály Köles
import filterCleaning from "@/public/images/filter-cleaning.jpg"; // Aiper Pool Cleaner
import floatingLeaves from "@/public/images/floating-leaves.jpg"; // Kelsey He

// Service cards with a photo (by index in `services`). The feature card (0)
// uses it full-bleed; the others show it as a header strip.
const servicePhotos: Record<number, { src: StaticImageData; alt: string }> = {
  0: { src: backyardPool, alt: "Clean, clear backyard swimming pool" },
  1: { src: hotTub, alt: "Backyard hot tub on a deck surrounded by garden" },
  2: { src: pumpRoom, alt: "Pump room with valves, pressure gauges and a circulation pump" },
  3: { src: greenAlgae, alt: "Green algae swirling on the surface of the water" },
  4: { src: filterCleaning, alt: "Technician removing a dirty pleated filter cartridge" },
  5: { src: floatingLeaves, alt: "Fallen leaves floating on the water" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  additionalType: "https://schema.org/PoolService",
  name: business.name,
  description: "Pool and spa service and repair.",
  telephone: "+1-559-705-4365",
  email: business.email,
  founder: business.owner,
  areaServed: business.serviceArea.map((c) => `${c}, CA`),
};

const INK = "#0a0e13";

// Cached at build time so the page can be fully prerendered.
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero water">
          <WaterCanvas deep="#0a4f8c" shallow="#35b9ee" />
          <Bubbles count={16} />
          <div className="container hero-inner">
            <div className="hero-card">
              <div className="stripe" />
              <div className="hero-card-body">
                <p className="kicker">
                  <Icon name="pin" size={16} /> Fresno · Clovis · Central Valley
                </p>
                <h1 className="logo-text logo-xl">
                  <span>Swim</span> <span>Haven</span>
                </h1>
                <p className="hero-sub">
                  <span>• Pool + Spa</span>
                  <span>• Service + Repair</span>
                </p>
                <p className="hero-lead">
                  Clear water every week, guaranteed by an owner who shows up.
                  Cleaning, chemistry and repairs, all handled for you.
                </p>
                <div className="hero-ctas">
                  <a href="#contact" className="btn btn-primary">
                    Get a free quote
                  </a>
                  <a href={business.phoneHref} className="btn btn-outline">
                    <Icon name="phone" size={18} />
                    {business.phoneDisplay}
                  </a>
                </div>
                <p className="owner-line">
                  Owner: <strong>{business.owner}</strong>
                </p>
              </div>
              <div className="stripe" />
            </div>
          </div>
          <Wave color={INK} />
        </section>

        <Marquee items={marquee} />
        <TileBand />

        {/* ───────── SERVICES ───────── */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">What we do</p>
                <h2 className="section-title">
                  Everything your pool &amp; spa <em>needs</em>
                </h2>
              </div>
              <p className="section-lead">
                From weekly cleaning to fixing a pump that won&apos;t prime, one call
                covers it all.
              </p>
            </div>
            <div className="bento">
              {services.map((s, i) => (
                <article
                  key={s.title}
                  className={`service-card ${i === 0 ? "feature has-photo" : ""} ${i !== 0 && servicePhotos[i] ? "has-header" : ""}`}
                >
                  {i === 0 && servicePhotos[0] && (
                    <Image
                      src={servicePhotos[0].src}
                      alt={servicePhotos[0].alt}
                      fill
                      placeholder="blur"
                      sizes="(max-width: 640px) 100vw, 66vw"
                      className="card-photo"
                    />
                  )}
                  {i !== 0 && servicePhotos[i] && (
                    <div className="service-photo">
                      <Image
                        src={servicePhotos[i].src}
                        alt={servicePhotos[i].alt}
                        fill
                        placeholder="blur"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="service-num">0{i + 1}</div>
                  <div className="service-icon">
                    <Icon name={s.icon} size={28} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.blurb}</p>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <span className="service-fill" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── GREEN POOL RESCUE ───────── */}
        <section className="section rescue">
          <div className="container split">
            <div>
              <p className="eyebrow">Green pool rescue</p>
              <h2 className="section-title">
                From swamp to <em>swimmable</em>
              </h2>
              <p className="lead-copy">
                Pool turned green over a hot Central Valley week? Algae spreads fast in
                triple-digit heat. We knock it out and bring the water back to clear
                blue, then keep it that way.
              </p>
              <a href="#contact" className="btn btn-primary">
                Rescue my pool
              </a>
            </div>
            <div className="rescue-media">
              <div className="photo-frame rescue-photo">
                <Image
                  src={poolCorner}
                  alt="Corner of a sparkling clear pool with stainless steel steps"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 880px) 100vw, 45vw"
                />
              </div>
              <div className="rescue-card">
                <h3>What a rescue includes</h3>
                <ul className="checklist">
                  {greenRescue.map((g) => (
                    <li key={g}>
                      <Icon name="check" size={20} />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── WEEKLY VISIT + HOW IT WORKS ───────── */}
        <section className="section water water-mid">
          <Wave color={INK} flip />
          <WaterCanvas deep="#08457a" shallow="#1f9ad8" scale={1.2} />
          <Bubbles count={10} />
          <div className="container split">
            <div className="ticket">
              <div className="ticket-head">
                <span className="logo-text logo-sm">Swim Haven</span>
                <span className="ticket-label">Weekly service ticket</span>
              </div>
              <h2 className="ticket-title">Every visit includes</h2>
              <ul className="checklist">
                {weeklyChecklist.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="ticket-divider" />
              <h3 className="ticket-sub">Water we aim for</h3>
              <ul className="gauges">
                {waterTargets.map((w) => (
                  <li key={w.label}>
                    <span className="gauge-label">{w.label}</span>
                    <span className="gauge">
                      <span className="gauge-ok" />
                      <span className="gauge-mark" style={{ left: `${w.pos}%` }} />
                    </span>
                    <span className="gauge-range">{w.range}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="how">
              <p className="eyebrow">Getting started</p>
              <h2 className="section-title on-water">
                Three steps to <em>clear water</em>
              </h2>
              <ol className="steps">
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <span className="step-num">{i + 1}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a href={business.phoneHref} className="btn btn-dark">
                <Icon name="phone" size={18} /> Call {business.phoneDisplay}
              </a>
            </div>
          </div>
          <Wave color={INK} />
        </section>

        {/* ───────── PLANS ───────── */}
        <section id="plans" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Weekly plans</p>
                <h2 className="section-title">
                  Simple, <em>monthly</em> pricing
                </h2>
              </div>
              <p className="section-lead">
                Weekly visits with no surprises. Final pricing depends on pool size and
                condition, confirmed with a free quote.
              </p>
            </div>
            <div className="plans-grid">
              {plans.map((p, i) => (
                <article
                  key={p.name}
                  className={`plan-card ${p.featured ? "featured" : ""}`}
                  style={{ "--level": `${28 + i * 22}%` } as React.CSSProperties}
                >
                  <div className="plan-water" aria-hidden="true">
                    <Wave color="rgba(47,176,232,0.22)" />
                  </div>
                  {p.featured && <span className="badge">Most popular</span>}
                  <h3>{p.name}</h3>
                  <p className="plan-price">
                    <span className="from">from</span>
                    {p.price}
                    <span className="period">{p.period}</span>
                  </p>
                  <p className="plan-desc">{p.desc}</p>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>
                        <Icon name="check" size={18} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`btn btn-block ${p.featured ? "btn-primary" : "btn-outline"}`}
                  >
                    Get started
                  </a>
                </article>
              ))}
            </div>
            <p className="fine-print">
              Repairs, green pool cleanups, filter cleans and one-time services are
              quoted separately, with or without a weekly plan.
            </p>
          </div>
        </section>

        {/* ───────── PHOTO BANNER ───────── */}
        <section className="photo-banner">
          <Image
            src={poolTiles}
            alt=""
            fill
            placeholder="blur"
            sizes="100vw"
            className="banner-photo"
          />
          <div className="container banner-inner">
            <p className="banner-title">
              Clear water. <em>Every single week.</em>
            </p>
            <a href={business.phoneHref} className="btn btn-primary">
              <Icon name="phone" size={18} weight="bold" /> {business.phoneDisplay}
            </a>
          </div>
        </section>

        <TileBand />

        {/* ───────── ABOUT + AREA ───────── */}
        <section id="about" className="section about">
          <div className="container split about-top">
            <div>
              <p className="eyebrow">About Swim Haven</p>
              <blockquote className="pull-quote">
                “When you call, you get the person who actually takes care of your pool.”
              </blockquote>
              <p className="quote-by">
                {business.owner}, <span>Owner</span>
              </p>
              <p>
                Swim Haven is a local, owner-operated pool and spa company. We built it
                on three things: showing up when we say we will, keeping your water safe
                and balanced, and telling you plainly what your equipment needs and
                what it doesn&apos;t.
              </p>
              <p>
                Central Valley summers are hard on pools. Heat, sun and blowing dust burn
                through chlorine and feed algae fast. Consistent weekly care keeps the
                water clear and your equipment running longer.
              </p>
            </div>
            {/* stretches to the height of the text column */}
            <div className="photo-frame about-photo">
              <Image
                src={gardenPool}
                alt="Backyard pool with lounge chairs, surrounded by trees"
                fill
                placeholder="blur"
                sizes="(max-width: 880px) 100vw, 45vw"
              />
            </div>
          </div>

          <div className="container info-cards">
            <div className="info-card">
              <h3>
                <Icon name="pin" size={20} /> Service area
              </h3>
              <ul className="tags">
                {business.serviceArea.map((c) => (
                  <li key={c}>{c}</li>
                ))}
                <li>&amp; nearby</li>
              </ul>
              <p className="muted">Not sure if you&apos;re in range? Give us a call.</p>
            </div>
            <div className="info-card">
              <h3>
                <Icon name="clock" size={20} /> Hours
              </h3>
              <dl className="hours">
                {business.hours.map((h) => (
                  <div key={h.days}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section id="faq" className="section">
          <div className="container faq-layout">
            <div className="faq-intro">
              <p className="eyebrow">Questions</p>
              <h2 className="section-title">
                Good <em>questions</em>
              </h2>
              <p className="muted">
                Don&apos;t see yours? Call or text{" "}
                <a href={business.phoneHref} className="link">
                  {business.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((f) => (
                <details key={f.q} className="faq">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="section water">
          <Wave color={INK} flip />
          <WaterCanvas deep="#0a4f8c" shallow="#35b9ee" scale={0.9} />
          <Bubbles count={12} />
          <div className="container">
            <div className="contact-card">
              <div className="stripe" />
              <div className="contact-grid">
                <div>
                  <p className="eyebrow">The deep end</p>
                  <h2 className="section-title">
                    Let&apos;s get your water <em>clear</em>
                  </h2>
                  <p className="muted">
                    Call, text or send a request. Quotes are always free.
                  </p>
                  <div className="contact-lines">
                    <a href={business.phoneHref} className="contact-line">
                      <Icon name="phone" size={22} />
                      <span>
                        <small>Call or text</small>
                        {business.phoneDisplay}
                      </span>
                    </a>
                    <a href={`mailto:${business.email}`} className="contact-line">
                      <Icon name="mail" size={22} />
                      <span>
                        <small>Email</small>
                        {business.email}
                      </span>
                    </a>
                  </div>
                  <p className="owner-line">
                    Owner: <strong>{business.owner}</strong>
                  </p>
                </div>
                <ContactForm />
              </div>
              <div className="stripe" />
            </div>
          </div>
        </section>
        <TileBand />
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer-word logo-text" aria-hidden="true">
            Swim Haven
          </p>
          <div className="footer-row">
            <p>{business.tagline}</p>
            <p>
              <a href={business.phoneHref}>{business.phoneDisplay}</a> ·{" "}
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </p>
            <p className="muted">
              © <CopyrightYear /> Swim Haven
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile sticky call bar */}
      <a href={business.phoneHref} className="mobile-call">
        <Icon name="phone" size={20} /> Call for a free quote
      </a>
    </>
  );
}

