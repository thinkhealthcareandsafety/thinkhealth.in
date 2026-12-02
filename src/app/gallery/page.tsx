import type { Metadata } from "next";
import "./gallery.css";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { photos, wall, thumb } from "@/lib/gallery";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = pageMeta({
  title: "Gallery: CPR, AED & Safety Training Across India",
  description:
    "A glimpse of our work: CPR, AED, first aid, trauma and fire safety training sessions, drills and events with teams across India and South Asia.",
  path: "/gallery",
  image: "/img/gallery/wm/scale-393.jpg",
});

const row = (o: number) => {
  const a = wall.slice(o, o + 6);
  return [...a, ...a, ...a, ...a];
};

export default function GalleryPage() {
  return (
    <div className="glp">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }]),
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "Think Health training gallery",
            url: site.url + "/gallery",
            image: photos.slice(0, 30).map((p) => ({ "@type": "ImageObject", contentUrl: site.url + p.src, caption: `${p.cap}, ${p.place}` })),
          },
        ]}
      />
      <section className="hero" aria-labelledby="gl-h1">
        <div className="wall" aria-hidden="true">
          <div className="row">{row(0).map((s, k) => <img key={k} src={thumb(s)} alt="" loading={k < 6 ? "eager" : "lazy"} />)}</div>
          <div className="row b">{row(6).map((s, k) => <img key={k} src={thumb(s)} alt="" loading="lazy" />)}</div>
          <div className="row c">{row(12).map((s, k) => <img key={k} src={thumb(s)} alt="" loading="lazy" />)}</div>
        </div>
        <div className="hero-t">
          <h1 id="gl-h1" className="h1">A glimpse of our work.</h1>
          <p className="lead">Training sessions, drills and events with teams across India and South Asia.</p>
        </div>
      </section>

      <GalleryClient />

    </div>
  );
}
