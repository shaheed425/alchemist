import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { publicApi } from '../../api/publicApi.js';

export function UpcomingProgramsSection() {
  const [posters, setPosters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: posters.length > 1,
      align: 'start',
    },
    prefersReducedMotion || posters.length <= 1
      ? []
      : [Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  useEffect(() => {
    let active = true;
    publicApi
      .getUpcomingPrograms()
      .then((data) => {
        if (active) setPosters(Array.isArray(data.posters) ? data.posters : []);
      })
      .catch(() => {
        if (active) setPosters([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  if (!loading && posters.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Upcoming Programs"
      className="border-t border-forest/10 bg-white py-12 sm:py-16"
    >
      <div className="container-editorial">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              UPCOMING PROGRAMS
            </span>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest sm:text-3xl lg:text-4xl">
              Upcoming Programs &amp; Events
            </h2>
          </div>
        </div>

        {loading ? (
          <div className="h-[220px] w-full animate-pulse rounded-2xl bg-ivory sm:h-[320px] lg:h-[380px]" />
        ) : (
          <div className="group relative overflow-hidden rounded-2xl border border-forest/15 bg-ivory shadow-md">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex items-center">
                {posters.map((poster, idx) => (
                  <div key={poster._id || idx} className="min-w-0 flex-[0_0_100%]">
                    <img
                      src={poster.imageUrl}
                      alt={`Upcoming Program Poster ${idx + 1}`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="block h-auto max-h-[520px] w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {posters.length > 1 && (
              <>
                {/* Flipkart-style Left / Right Arrow Buttons */}
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollPrev()}
                  aria-label="Previous program poster"
                  className="absolute left-0 top-1/2 z-10 inline-flex h-9 w-6 -translate-y-1/2 items-center justify-center rounded-r-md bg-white/80 text-forest shadow-md transition-all hover:bg-white sm:h-14 sm:w-9 sm:rounded-r-lg"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollNext()}
                  aria-label="Next program poster"
                  className="absolute right-0 top-1/2 z-10 inline-flex h-9 w-6 -translate-y-1/2 items-center justify-center rounded-l-md bg-white/80 text-forest shadow-md transition-all hover:bg-white sm:h-14 sm:w-9 sm:rounded-l-lg"
                >
                  <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
                </button>

                {/* Flipkart-style Pill Pagination Dots */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/45 to-transparent pb-3 pt-6">
                  {posters.map((poster, idx) => (
                    <button
                      key={poster._id || idx}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(idx)}
                      aria-label={`Go to poster ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === selectedIndex
                          ? 'w-7 bg-[#FFD21F]'
                          : 'w-2 bg-white/75 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
