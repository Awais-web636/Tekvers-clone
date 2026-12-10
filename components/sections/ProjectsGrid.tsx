"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { CaseStudy } from "@/data/case-studies";

const ALL_FILTERS = ["All", "Web", "UI/UX", "Software", "ERP", "AI", "Cloud & Security", "Marketing"];

type Props = {
  items: CaseStudy[];
  /** Filter tabs to show (defaults to every category). */
  filters?: string[];
  /** Max cards per tab; omit to show everything. */
  limit?: number;
  /** Slugs (in order) shown under the "All" tab, e.g. the featured home-page set. */
  featured?: string[];
  showCounts?: boolean;
};

export function ProjectsGrid({ items, filters = ALL_FILTERS, limit, featured, showCounts = true }: Props) {
  const [active, setActive] = useState(filters[0]);
  const counts = useMemo(
    () => Object.fromEntries(filters.map((f) => [f, f === "All" ? items.length : items.filter((i) => i.pills.includes(f)).length])),
    [items, filters],
  );
  const base = active === "All"
    ? (featured ? featured.map((s) => items.find((i) => i.slug === s)).filter((i): i is CaseStudy => Boolean(i)) : items)
    : items.filter((i) => i.pills.includes(active));
  const shown = limit ? base.slice(0, limit) : base;

  return (
    <>
      <div className="tv-filters" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} type="button" role="tab" aria-selected={active === f} className={`tv-filter${active === f ? " is-active" : ""}`} onClick={() => setActive(f)}>
            {active === f && <span className="tv-filter__bg" />}
            <span className="tv-filter__label">{f}</span>
            {showCounts && <sup className="tv-filter__count">{counts[f]}</sup>}
          </button>
        ))}
      </div>
      <ul className="tv-works" role="list">
        {shown.map((p, i) => (
          <li key={p.slug}>
            <article className="tv-work">
              <Link className="tv-work__link" href={`/projects/${p.slug}`}>
                <span className="tv-work__media">
                  <Image className="tv-work__img" src={p.image} alt={p.name} fill sizes="(max-width: 760px) 100vw, 50vw" priority={i < 2 && !limit} style={{ objectFit: "cover" }} />
                </span>
                <span className="tv-work__meta">{p.pills.join(" / ")}</span>
                <h3 className="tv-work__title">{p.name}<span className="tv-work__arrow" aria-hidden="true">↗</span></h3>
                <span className="tv-work__type">{p.industry}</span>
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
