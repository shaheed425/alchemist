import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flower2,
  MapPin,
  User,
  UserCheck,
  Users,
} from 'lucide-react';
import { publicApi } from '../../api/publicApi.js';

export function YogaSection() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: 'start',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
      loop: classes.length > 1,
    },
    prefersReducedMotion || classes.length <= 1
      ? []
      : [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  useEffect(() => {
    let active = true;
    publicApi
      .getYogaClasses()
      .then((data) => {
        if (active) setClasses(data.classes || []);
      })
      .catch(() => {
        if (active) setClasses([]);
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

  return (
    <section className="border-y border-forest/10 bg-ivory py-16 sm:py-20">
      <div className="container-editorial">
        {/* Section Header matching editorial reference */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex items-start gap-3">
            <Flower2 className="mt-1 h-7 w-7 shrink-0 text-gold-hover" />
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                  Guided Practice
                </span>
                <span className="hidden h-px w-16 bg-forest/20 sm:inline-block" />
              </div>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                Upcoming <span className="text-[#C49A3D]">Yoga Classes</span>
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Join our structured yoga sessions for better health, clarity and inner balance.
              </p>
            </div>
          </div>
          <Link to="/yoga-classes" className="btn-outline bg-white">
            View All Yoga Programmes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-10 h-80 animate-pulse rounded-2xl bg-white" />
        ) : classes.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-forest/15 bg-white p-8 text-center">
            <h3 className="font-serif text-xl font-semibold text-forest">
              Upcoming Yoga Batches Will Be Announced Soon
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
              Our Basic and Advanced Yoga programmes are scheduled periodically. Please visit the
              Yoga Classes page or contact us on WhatsApp for upcoming batch dates.
            </p>
            <Link to="/yoga-classes" className="btn-primary mt-5">
              Explore Yoga Programmes
            </Link>
          </div>
        ) : (
          <div className="mt-10">
            <div className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-md">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {classes.map((cls) => (
                    <div key={cls._id} className="w-full min-w-0 flex-[0_0_100%] p-3 sm:p-4">
                      <article className="grid items-stretch gap-5 md:grid-cols-12 md:gap-6">
                        {/* Left Image (inset rounded, no video play button) */}
                        <div className="w-full overflow-hidden rounded-xl bg-forest/5 md:col-span-7">
                          {cls.imageUrl ? (
                            <img
                              src={cls.imageUrl}
                              alt={cls.title || 'Yoga Class'}
                              className="h-64 w-full object-cover sm:h-80 md:h-[340px]"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-64 items-center justify-center bg-forest/10 text-base font-medium text-forest sm:h-80 md:h-[340px]">
                              {cls.programmeLevel} Yoga Programme
                            </div>
                          )}
                        </div>

                        {/* Right Details Panel */}
                        <div className="flex flex-col justify-between py-1 md:col-span-5 md:py-3 md:pr-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white">
                              <UserCheck className="h-3.5 w-3.5" />
                              {cls.programmeLevel}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-ivory px-3 py-1 text-xs font-medium text-forest">
                              <MapPin className="h-3.5 w-3.5 text-leaf" />
                              {cls.classMode}
                            </span>
                            {cls.registrationStatus === 'Open' && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-forest">
                                Registration Open
                              </span>
                            )}
                          </div>

                          <h3 className="mt-4 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                            {cls.title || 'Yoga Session'}
                          </h3>

                          {cls.shortDescription && (
                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                              {cls.shortDescription}
                            </p>
                          )}

                          {/* 2-Column Metadata Box */}
                          <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 rounded-xl border border-forest/10 bg-ivory/75 p-4 text-xs text-ink/90 sm:grid-cols-2">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3.5 w-3.5 shrink-0 text-leaf" />
                              <span>
                                <strong>Starts:</strong>{' '}
                                {new Date(cls.startDate).toLocaleDateString('en-IN', {
                                  day: '2-digit',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-3.5 w-3.5 shrink-0 text-leaf" />
                              <span>
                                <strong>Mode:</strong> {cls.classMode}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-3.5 w-3.5 shrink-0 text-leaf" />
                              <span>
                                <strong>Duration:</strong> {cls.duration}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-3.5 w-3.5 shrink-0 text-leaf" />
                              <span>
                                <strong>Timing:</strong> {cls.classTiming}
                              </span>
                            </div>
                            {cls.locationOrPlatform && (
                              <div className="flex items-center gap-2">
                                <MapPin className="h-3.5 w-3.5 shrink-0 text-leaf" />
                                <span className="truncate">
                                  <strong>Venue:</strong> {cls.locationOrPlatform}
                                </span>
                              </div>
                            )}
                            {cls.instructorName && (
                              <div className="flex items-center gap-2">
                                <User className="h-3.5 w-3.5 shrink-0 text-leaf" />
                                <span className="truncate">
                                  <strong>Instructor:</strong> {cls.instructorName}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-5">
                          <Link
                            to={`/yoga-classes?register=${cls.slug}`}
                            className="btn-primary w-full py-3"
                          >
                            Register Now
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
              </div>
            </div>

            {classes.length > 1 && (
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {classes.map((cls, idx) => (
                    <button
                      key={cls._id}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(idx)}
                      aria-label={`Go to yoga class ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        selectedIndex === idx ? 'w-7 bg-forest' : 'w-2.5 bg-forest/25 hover:bg-forest/50'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label="Previous Yoga Class"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-white text-forest shadow-sm transition-colors hover:bg-forest hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    aria-label="Next Yoga Class"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-white text-forest shadow-sm transition-colors hover:bg-forest hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
