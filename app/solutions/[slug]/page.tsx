import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const solutions: Record<string, { name: string; tag: string; intro: string; problem: string; capabilities: string[]; outcomes: string[] }> = {
  "court-booking-management": {
    name: "Court Booking Management",
    tag: "Sports & venues",
    intro: "A real-time booking and operations platform for sports venues—built for padel, pickleball, and multi-court facilities.",
    problem: "Venues lose bookings to double-bookings, manual coordination, and clunky admin. Players want instant availability and easy payments; operators need control and visibility.",
    capabilities: ["Real-time court availability and slot booking", "Memberships, packages, and pricing rules", "Admin panel for schedules, closures, and staff", "Player profiles and booking history", "Payment-ready checkout flows", "Operational reporting and utilization insights"],
    outcomes: ["Fewer booking conflicts", "Faster player self-service", "Clear operational visibility", "A platform that scales with new venues"],
  },
  "hostel-property-management": {
    name: "Hostel & Property Management",
    tag: "PropTech",
    intro: "The operational backbone for hostels and multi-branch properties—from first inquiry to checkout, billing, and reporting.",
    problem: "Hostel operations break across spreadsheets, WhatsApp threads, and disconnected tools. Bed availability, leads, billing, and resident issues become hard to track.",
    capabilities: ["Lead-to-bed workflow (inquiries, applications, waitlists, offers)", "Bed-level inventory and real-time availability", "Billing, charges, payments, and reconciliation", "Resident and staff portals", "Security and visitor workflows", "Management reporting and audit trails"],
    outcomes: ["One source of truth for operations", "Faster move-ins and billing", "Better resident experience", "Multi-branch control"],
  },
};

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return Object.keys(solutions).map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const s = solutions[slug]; if (!s) return {};
  return { title: s.name, description: s.intro };
}

export default async function SolutionDetail({ params }: Props) {
  const { slug } = await params; const s = solutions[slug]; if (!s) notFound();
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow"><Link href="/solutions" style={{color:"inherit"}}>Solutions</Link> / {s.tag}</p>
          <h1 className="tv-page__title" style={{maxWidth:"12ch"}}>{s.name}.</h1>
          <p className="tv-page__lede">{s.intro}</p>
          <div style={{marginTop:"2rem"}}><Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Discuss this solution <span className="tv-btn__icon" aria-hidden>→</span></Link></div>
        </div>
      </section>
      <section className="tv-section tv-section--dark">
        <div className="tv-container tv-split">
          <div><p className="tv-eyebrow">The problem</p><h2 className="tv-heading__title">What it<br/>solves.</h2></div>
          <div className="tv-prose"><p style={{color:"rgba(242,243,245,.78)"}}>{s.problem}</p></div>
        </div>
      </section>
      <section className="tv-section">
        <div className="tv-container tv-split">
          <div><p className="tv-eyebrow">Capabilities</p><h2 className="tv-heading__title">What’s<br/>included.</h2></div>
          <ul className="tv-checklist tv-checklist--darktext">{s.capabilities.map(c => <li key={c}><span className="tv-check">✓</span><span>{c}</span></li>)}</ul>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container tv-split">
          <div><p className="tv-eyebrow">Outcomes</p><h2 className="tv-heading__title">What you<br/>gain.</h2></div>
          <ul className="tv-checklist tv-checklist--darktext">{s.outcomes.map(o => <li key={o}><span className="tv-check">✓</span><span>{o}</span></li>)}</ul>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-page__closing">
            <h2 className="tv-page__closing-title">Ready to make this yours?</h2>
            <div className="tv-page__closing-actions"><Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Get a Quote <span className="tv-btn__icon" aria-hidden>→</span></Link></div>
          </div>
        </div>
      </section>
    </div>
  );
}
