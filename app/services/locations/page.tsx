import type { Metadata } from "next";
import Link from "next/link";
import { locationServices, locations } from "@/data/locations";
import { titleFromSlug } from "@/data/content";

export const metadata: Metadata = { title: "Global Locations", description: "Tekvers serves clients worldwide with software, AI, cloud, and design services." };

export default function LocationsPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">Global locations</p>
          <h1 className="tv-page__title">Built for teams<br/>everywhere.</h1>
          <p className="tv-page__lede">Tekvers partners with businesses worldwide—delivering software, AI, cloud, and design services across time zones.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          {locationServices.map((svc) => (
            <div key={svc} className="tv-location-group">
              <h2 className="tv-location-group__title">{titleFromSlug(svc)}</h2>
              <div className="tv-location-links">
                {locations.map((loc) => (
                  <Link key={`${svc}-${loc.slug}`} href={`/services/${svc}/${loc.slug}`} className="tv-location-link">
                    {loc.city}, {loc.country}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
