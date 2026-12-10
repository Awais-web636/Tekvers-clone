import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Solutions", description: "Purpose-built software solutions by Tekvers for real business operations." };

const solutions = [
  { slug: "court-booking-management", name: "Court Booking Management", desc: "A real-time booking platform for sports venues—live availability, payments, memberships, and admin operations for padel and pickleball clubs.", tag: "Sports & venues" },
  { slug: "hostel-property-management", name: "Hostel & Property Management", desc: "An operational system for hostels and multi-branch properties—from lead to bed, billing, security, and reporting in one place.", tag: "PropTech" },
];

export default function SolutionsPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">Solutions</p>
          <h1 className="tv-page__title">Purpose-built for<br/>real operations.</h1>
          <p className="tv-page__lede">Focused solutions designed around the workflows that matter most—ready to deploy, ready to scale.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-solutions-grid">
            {solutions.map(s => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="tv-solution-card">
                <span className="tv-related-card__n">{s.tag}</span>
                <h2>{s.name}</h2>
                <p>{s.desc}</p>
                <span className="tv-link-arrow" style={{marginTop:"auto", paddingTop:"1.5rem"}}>Explore solution <span aria-hidden>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
