import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { blogSlugs, guideSlugs } from "@/data/content";
import { locationServices, locations } from "@/data/locations";

const base = "https://www.tekvers.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "/about", "/services", "/services/locations", "/products", "/solutions",
    "/projects", "/portfolio", "/guides", "/blog", "/contact", "/privacy", "/terms", "/cookies",
    "/solutions/court-booking-management", "/solutions/hostel-property-management",
  ].map((p) => ({ url: `${base}${p || "/"}`, lastModified: new Date() }));

  const serviceRoutes = services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: new Date() }));
  const productRoutes = products.map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: new Date() }));
  const projectRoutes = projects.flatMap((p) => [
    { url: `${base}/projects/${p.slug}`, lastModified: new Date() },
    { url: `${base}/portfolio/${p.slug}`, lastModified: new Date() },
  ]);
  const blogRoutes = blogSlugs.map((slug) => ({ url: `${base}/blog/${slug}`, lastModified: new Date() }));
  const guideRoutes = guideSlugs.map((slug) => ({ url: `${base}/guides/${slug}`, lastModified: new Date() }));
  const locationRoutes = locationServices.flatMap((svc) =>
    locations.map((l) => ({ url: `${base}/services/${svc}/${l.slug}`, lastModified: new Date() }))
  );

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...projectRoutes, ...guideRoutes, ...blogRoutes, ...locationRoutes];
}
