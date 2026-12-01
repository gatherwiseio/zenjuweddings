import type { Metadata } from "next";
import { pageMetadata, seo } from "@/content/seo";
import { AlbumCredit } from "@/components/AlbumCredit";
import { GalleryImage } from "@/components/GalleryImage";
import Link from "next/link";
import { buttonClass } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { Parallax } from "@/components/motion/Parallax";
import { ContactCta } from "@/components/sections/ContactCta";
import { albums, galleryPage } from "@/content/gallery";

export const metadata: Metadata = pageMetadata(seo.gallery);

// Gallery: the albums as a zig-zag list (after brookekeegan.com/portfolio-weddings): a tall cover
// on one side and the couple's names, place, photographer and photo count and a View button on the other, alternating sides.
export default function GalleryPage() {
  const { hero } = galleryPage;
  return (
    <>
      <a
        href="#main"
        className="label sr-only z-50 bg-ink px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header overlay />
      <main id="main" className="scroll-mt-24">
        <PageHero title={hero.title} label={hero.label} image={hero.image} />

        <section className="px-6 pb-24 md:px-14 md:pb-32">
          <div className="mx-auto flex max-w-content flex-col gap-14 md:gap-20">
            {/* Each cover drifts inside its frame as you scroll (off for reduced motion). */}
            <Parallax>
              <ul className="flex flex-col gap-16 lg:gap-0">
                {albums.map((album, i) => {
                  const flip = i % 2 === 1;
                  return (
                    <li
                      key={album.slug}
                      className={`grid items-center gap-6 md:grid-cols-12 md:gap-10 ${i > 0 ? "lg:-mt-16" : ""}`}
                    >
                      <Link
                        href={`/gallery/${album.slug}`}
                        tabIndex={-1}
                        aria-hidden="true"
                        className={`group relative block aspect-square overflow-hidden md:aspect-(--aspect-album) bg-mist md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}
                      >
                        <div data-parallax={album.coverDrift ?? 8} className="absolute inset-0">
                          <GalleryImage
                            src={album.photos[0].src}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 40vw, 100vw"
                            priority={i < 2}
                            style={album.coverPosition ? { objectPosition: album.coverPosition } : undefined}
                            className="object-cover transition-transform duration-(--duration-slow) ease-out-expo group-hover:scale-105"
                          />
                        </div>
                      </Link>
                      <div
                        className={`flex flex-col gap-3 md:col-span-5 ${flip ? "md:order-1 md:col-start-2 md:items-end md:text-right" : "md:col-start-7"}`}
                      >
                        <p className="label text-xs font-medium text-gold">{album.place}</p>
                        <h2 translate="no" className="text-4xl leading-heading font-extralight tracking-display text-balance md:text-6xl">
                          {album.title}
                        </h2>
                        <AlbumCredit album={album} />
                        <Link href={`/gallery/${album.slug}`} className={`${buttonClass("secondary")} mt-3 w-fit`}>
                          View album
                          <span className="sr-only">: {album.title}</span>
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Parallax>
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
