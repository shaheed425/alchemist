import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { publicApi } from '../../api/publicApi.js';
import { FallbackHero } from './FallbackHero.jsx';

function PosterSlide({ poster }) {
  const imageContent = (
    <picture className="block w-full">
      {poster.mobileImageUrl && (
        <source media="(max-width: 767px)" srcSet={poster.mobileImageUrl} />
      )}
      <img
        src={poster.desktopImageUrl}
        alt={poster.altText || `Academy of Alchemists Foundation Poster ${poster.slotNumber}`}
        className="block h-auto w-full object-cover md:aspect-[1920/800]"
        loading="eager"
      />
    </picture>
  );

  if (poster.targetUrl) {
    const isExternal = /^https?:\/\//i.test(poster.targetUrl);
    return isExternal ? (
      <a
        href={poster.targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full focus:outline-none"
      >
        {imageContent}
      </a>
    ) : (
      <Link to={poster.targetUrl} className="block w-full focus:outline-none">
        {imageContent}
      </Link>
    );
  }

  return imageContent;
}

export function HomepageCarousel({ showFallback = true }) {
  const [posters, setPosters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    prefersReducedMotion
      ? []
      : [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  useEffect(() => {
    let active = true;
    publicApi
      .getHomepagePosters()
      .then((data) => {
        if (active) {
          setPosters(Array.isArray(data.posters) ? data.posters : []);
          setFailed(false);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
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

  const toggleAutoplay = () => {
    const autoplay = emblaApi?.plugins()?.autoplay;
    if (!autoplay) return;
    if (isPlaying) {
      autoplay.stop();
      setIsPlaying(false);
    } else {
      autoplay.play();
      setIsPlaying(true);
    }
  };

  if (loading || failed || posters.length === 0) {
    return showFallback ? <FallbackHero /> : null;
  }

  // Single active poster: static display without unnecessary carousel controls
  if (posters.length === 1) {
    return (
      <section aria-label="Featured Foundation Poster" className="w-full overflow-hidden bg-white">
        <PosterSlide poster={posters[0]} />
      </section>
    );
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Foundation Highlights Carousel"
      className="relative w-full overflow-hidden bg-white"
      onFocus={() => emblaApi?.plugins()?.autoplay?.stop()}
      onBlur={() => {
        if (isPlaying) emblaApi?.plugins()?.autoplay?.play();
      }}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {posters.map((poster) => (
            <div key={poster.slotNumber} className="min-w-0 flex-[0_0_100%]">
              <PosterSlide poster={poster} />
            </div>
          ))}
        </div>
      </div>

      {/* Previous / Next Controls */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        aria-label="Previous poster"
        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-forest/75 p-2 text-white backdrop-blur-sm transition hover:bg-forest focus:outline-none focus:ring-2 focus:ring-gold sm:left-5 sm:p-2.5"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        aria-label="Next poster"
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-forest/75 p-2 text-white backdrop-blur-sm transition hover:bg-forest focus:outline-none focus:ring-2 focus:ring-gold sm:right-5 sm:p-2.5"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Indicators + Pause/Play */}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-full bg-forest/80 px-3.5 py-1.5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          {posters.map((poster, idx) => (
            <button
              key={poster.slotNumber}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                selectedIndex === idx ? 'w-7 bg-gold' : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={toggleAutoplay}
            aria-label={isPlaying ? 'Pause carousel' : 'Play carousel'}
            className="border-l border-white/25 pl-2.5 text-white hover:text-gold"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </section>
  );
}

