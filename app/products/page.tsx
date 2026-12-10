import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";

export const metadata: Metadata = { title: "Products", description: "Products designed, engineered, and run by Tekvers to solve real business problems." };

export default function ProductsPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">Our products</p>
          <h1 className="tv-page__title">Built by us.<br/>Ready for you.</h1>
          <p className="tv-page__lede">Products we designed, engineered, and run ourselves—built to solve real business problems out of the box.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-products-index">
            {products.map(p => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="tv-product-row">
                <div className="tv-product-row__left">
                  <span className="tv-product-row__cat">{p.category}</span>
                  <h2 className="tv-product-row__name">{p.name}</h2>
                </div>
                <p className="tv-product-row__tag">{p.tagline}</p>
                <div className="tv-product-row__right">
                  <span className={`tv-pill ${p.status === "Live" ? "tv-pill--live" : ""}`}>{p.status}</span>
                  <span className="tv-service-row__arrow" aria-hidden>↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
