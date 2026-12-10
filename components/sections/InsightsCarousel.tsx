"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type Insight = { type: string; topic: string; title: string; href: string; image: string };

export function InsightsCarousel({ items }: { items: Insight[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 320), behavior: "smooth" });
  };

  return (
    <div className="tv-carousel">
      <div className="tv-carousel__controls">
        <div className="tv-carousel__links">
          <Link href="/guides" className="tv-link-arrow">Guides library <span aria-hidden>→</span></Link>
          <Link href="/blog" className="tv-link-arrow">Blog archive <span aria-hidden>→</span></Link>
        </div>
        <div className="tv-carousel__buttons">
          <button type="button" className="tv-icon-btn" aria-label="Previous articles" onClick={() => scroll(-1)}><ArrowLeft size={18} aria-hidden /></button>
          <button type="button" className="tv-icon-btn" aria-label="Next articles" onClick={() => scroll(1)}><ArrowRight size={18} aria-hidden /></button>
        </div>
      </div>
      <div className="tv-carousel__track" ref={track} tabIndex={0} aria-label="Research and insights">
        {items.map((a, i) => (
          <Link key={a.href} href={a.href} className="tv-insight-card tv-carousel__card">
            <div className="tv-insight-card__media">
              <Image src={a.image} alt={a.title} fill sizes="(max-width: 700px) 80vw, 380px" style={{ objectFit: "cover" }} />
            </div>
            <div className="tv-insight-card__body">
              <div className="tv-insight-card__meta"><span>{a.type} {String(i + 1).padStart(2, "0")}</span><span className="tv-project-card__meta-dot" /><span>{a.topic}</span></div>
              <h3 className="tv-insight-card__title">{a.title}</h3>
              <span className="tv-link-arrow">{a.type === "Guide" ? "Read the guide" : "Read the article"} <span aria-hidden>→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
