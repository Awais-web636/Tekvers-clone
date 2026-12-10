import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceBySlug } from "@/data/services";
import { locationBySlug, locationServices, locations } from "@/data/locations";
import { titleFromSlug } from "@/data/content";

type Props = { params: Promise<{ slug: string; location: string }> };

export function generateStaticParams() {
  return locationServices.flatMap((slug) => locations.map((l) => ({ slug, location: l.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, location } = await params;
  const loc = locationBySlug(location);
  const svcName = serviceBySlug(slug)?.title || titleFromSlug(slug);
  if (!loc) return {};
  return { title: `${svcName} in ${loc.city}, ${loc.country}`, description: `Tekvers provides ${svcName.toLowerCase()} services in ${loc.city}, ${loc.country}. Production-ready delivery, senior engineers, and clear communication.` };
}

export default async function ServiceLocationPage({ params }: Props) {
  const { slug, location } = await params;
  const loc = locationBySlug(location);
  if (!loc || !locationServices.includes(slug as typeof locationServices[number])) notFound();
  const svc = serviceBySlug(slug);
  const svcName = svc?.title || titleFromSlug(slug);
  const svcDesc = svc?.excerpt || `Tekvers delivers ${svcName.toLowerCase()} for ambitious businesses.`;
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow"><Link href="/services" style={{color:"inherit"}}>Services</Link> / <Link href={`/services/${slug}`} style={{color:"inherit"}}>{svcName}</Link> / {loc.city}</p>
          <h1 className="tv-page__title">{svcName}<br/>in {loc.city}.</h1>
          <p className="tv-page__lede">Tekvers partners with businesses in {loc.city}, {loc.country} to deliver {svcName.toLowerCase()} that’s secure, scalable, and built for real outcomes.</p>
          <div style={{marginTop:"2rem", display:"flex", gap:".75rem", flexWrap:"wrap"}}>
            <Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Get a Quote <span className="tv-btn__icon" aria-hidden>→</span></Link>
            <Link href={`/services/${slug}`} className="tv-btn tv-btn--outline tv-btn--lg">About this service</Link>
          </div>
        </div>
      </section>
      <section className="tv-section tv-section--dark">
        <div className="tv-container tv-split">
          <div><p className="tv-eyebrow">What we deliver</p><h2 className="tv-heading__title">Built for teams<br/>in {loc.city}.</h2></div>
          <div className="tv-prose">
            <p style={{color:"rgba(242,243,245,.78)"}}>{svcDesc}</p>
            <p style={{color:"rgba(242,243,245,.78)"}}>We work with distributed teams and align delivery to your business hours. From discovery to launch and long-term support, you get senior engineers, clear communication, and production-ready standards.</p>
          </div>
        </div>
      </section>
      <section className="tv-section">
        <div className="tv-container tv-split">
          <div><p className="tv-eyebrow">Why Tekvers</p><h2 className="tv-heading__title">A partner you<br/>can rely on.</h2></div>
          <ul className="tv-checklist tv-checklist--darktext">
            {["Senior engineers from day one","Clear scope, timelines, and communication","Production-ready security and performance","Flexible collaboration across time zones","Long-term support after launch"].map(x => <li key={x}><span className="tv-check">✓</span><span>{x}</span></li>)}
          </ul>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-page__closing">
            <h2 className="tv-page__closing-title">Ready to start in {loc.city}?</h2>
            <div className="tv-page__closing-actions"><Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Get a Quote <span className="tv-btn__icon" aria-hidden>→</span></Link></div>
          </div>
        </div>
      </section>
    </div>
  );
}
