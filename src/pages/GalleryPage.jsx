import { useEffect, useState } from 'react';
import { Camera, Leaf, X } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery.js';
import { publicApi } from '../api/publicApi.js';

export function GalleryPage() {
  const [category, setCategory] = useState('All');
  const [items, setItems] = useState(GALLERY_ITEMS);
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    publicApi
      .getGallery()
      .then((d) => {
        if (Array.isArray(d.items) && d.items.length > 0) {
          setItems(d.items);
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    category === 'All' ? items : items.filter((i) => i.category === category);

  return (
    <>
      <Seo
        title="Gallery"
        description="Photographs and media from Academy of Alchemists Foundation activities, training programmes, Yoga sessions, and agroforestry."
        canonicalPath="/gallery"
      />

      <PageHero
        // eyebrow="Approved Foundation Media"
        title="Gallery"
        description="Visual documentation of our foundation activities, learning spaces, and ecological work."
        // icon={Camera}
        variant="gallery"
        desktopImageSrc="/heroes/gallery-hero.webp"
        mobileImageSrc="/heroes/gallery-hero-mobile.webp"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-editorial">
          <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4 md:flex md:flex-wrap">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`truncate rounded-full px-3 py-2 text-center text-xs font-medium transition-colors md:px-4 md:py-1.5 ${
                  category === cat
                    ? 'bg-forest text-white'
                    : 'border border-forest/20 bg-ivory text-forest hover:bg-forest/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const src = item.imageUrl || item.mediaUrl;
              return (
                <button
                  key={item._id || item.id}
                  type="button"
                  onClick={() => src && setLightboxItem({ ...item, src })}
                  className="group overflow-hidden rounded-lg border border-forest/15 bg-ivory text-left transition-shadow hover:shadow-md"
                >
                  <div className="flex h-56 items-center justify-center bg-forest/5 p-2">
                    {src ? (
                      <img
                        src={src}
                        alt={item.title}
                        className="h-full w-full rounded object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="text-center text-muted">
                        <Leaf className="mx-auto h-10 w-10 text-leaf/50" />
                        <span className="mt-2 block text-xs">Approved media pending</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                      {item.category}
                    </span>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-forest">
                      {item.title}
                    </h2>
                    {item.caption && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                        {item.caption}
                      </p>
                    )}
                    {src && (
                      <span className="mt-3 inline-block text-[11px] font-semibold text-forest group-hover:underline">
                        View Photo & Details →
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-3 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="sticky float-right top-0 z-10 rounded-full bg-ivory p-2 text-ink shadow-sm hover:bg-forest hover:text-white"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex justify-center rounded-lg bg-ivory/70 p-2">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="max-h-[60vh] w-auto rounded object-contain"
              />
            </div>
            <div className="mt-4 space-y-2 border-t border-forest/10 pt-4">
              <span className="inline-block rounded-full bg-ivory px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-leaf">
                {lightboxItem.category}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-forest">
                {lightboxItem.title}
              </h3>
              {lightboxItem.caption && (
                <p className="whitespace-pre-line text-sm leading-relaxed text-ink/85">
                  {lightboxItem.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
