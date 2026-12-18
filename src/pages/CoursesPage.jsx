import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MessageCircle, ShieldAlert } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { COURSES } from '../data/courses.js';
import { FOUNDATION } from '../data/foundation.js';

export function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [mobilePage, setMobilePage] = useState(1);
  const categories = ['All', ...new Set(COURSES.map((c) => c.category))];

  const filtered =
    selectedCategory === 'All'
      ? COURSES
      : COURSES.filter((c) => c.category === selectedCategory);

  const MOBILE_PAGE_SIZE = 6;
  const totalMobilePages = Math.max(1, Math.ceil(filtered.length / MOBILE_PAGE_SIZE));
  const safeMobilePage = Math.min(mobilePage, totalMobilePages);
  const mobileSlice = filtered.slice(
    (safeMobilePage - 1) * MOBILE_PAGE_SIZE,
    safeMobilePage * MOBILE_PAGE_SIZE
  );

  const renderCourseCard = (course, extraClass = '') => (
    <article
      key={course.id}
      className={`flex flex-col justify-between rounded-lg border border-forest/15 bg-ivory/60 p-6 ${extraClass}`}
    >
      <div>
        {course.image && (
          <div className="mb-4 overflow-hidden rounded-md border border-forest/10 bg-white">
            <img
              src={course.image}
              alt={course.title}
              loading="lazy"
              className="h-52 w-full object-cover object-top"
            />
          </div>
        )}
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-leaf">
            {course.category}
          </span>
          <span className="text-muted">#{String(course.id).padStart(2, '0')}</span>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-forest">{course.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{course.shortDescription}</p>
        <div className="mt-4 space-y-1 text-xs text-ink/80">
          <div>
            <strong>Duration:</strong> {course.duration}
          </div>
          <div>
            <strong>Mode:</strong> {course.mode}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2.5 border-t border-forest/10 pt-4">
        {course.isYogaDynamicLink ? (
          <Link to="/yoga-classes" className="btn-primary flex-1 text-xs">
            View Yoga Batches
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <>
            <Link to={`/courses/${course.slug}`} className="btn-primary flex-1 text-xs">
              Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={FOUNDATION.whatsappUrl(
                `Hello Academy of Alchemists Foundation, I would like to enquire about the course: ${course.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </>
        )}
      </div>
    </article>
  );

  return (
    <>
      <Seo
        title="Courses & Training"
        description={`Explore all ${COURSES.length} educational programmes offered by Academy of Alchemists Foundation including Vasi Yogam, Pulse Diagnosis, Siddha, Mudra Therapy, Thokkanam, Varma Kalai, Ayurveda, and Yoga.`}
        canonicalPath="/courses"
      />

      <PageHero
        eyebrow={`${COURSES.length} Educational Programmes`}
        title="Courses & Training"
        description="Structured educational programmes rooted in Siddha, Ayurveda, Yoga, and traditional wellness disciplines."
        icon={BookOpen}
        variant="courses"
        desktopImageSrc="/heroes/courses-hero.webp"
        mobileImageSrc="/heroes/courses-hero-mobile.webp"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-editorial">
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <strong>Responsible Learning Notice:</strong> All programmes listed below are strictly
              educational and skill-oriented. They do not constitute medical treatment, nor does
              course completion grant a statutory clinical or medical practice licence.
            </span>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4 md:flex md:flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setMobilePage(1);
                }}
                className={`truncate rounded-full px-3 py-2 text-center text-xs font-medium transition-colors md:px-4 md:py-1.5 ${
                  selectedCategory === cat
                    ? 'bg-forest text-white'
                    : 'border border-forest/20 bg-ivory text-forest hover:bg-forest/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile: 6 courses per page with pagination so all courses are easy to browse */}
          <div className="space-y-5 md:hidden">
            <div className="grid gap-5">
              {mobileSlice.map((course) => renderCourseCard(course))}
            </div>

            {totalMobilePages > 1 && (
              <div className="flex items-center justify-between gap-2 border-t border-forest/10 pt-4">
                <button
                  type="button"
                  disabled={safeMobilePage <= 1}
                  onClick={() => {
                    setMobilePage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className="btn-outline px-3 py-1.5 text-xs disabled:opacity-40"
                >
                  Previous
                </button>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalMobilePages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => {
                        setMobilePage(pageNum);
                        window.scrollTo({ top: 320, behavior: 'smooth' });
                      }}
                      className={`h-8 w-8 rounded-full text-xs font-semibold transition-colors ${
                        safeMobilePage === pageNum
                          ? 'bg-forest text-white'
                          : 'border border-forest/20 bg-ivory text-forest'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={safeMobilePage >= totalMobilePages}
                  onClick={() => {
                    setMobilePage((p) => Math.min(totalMobilePages, p + 1));
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className="btn-outline px-3 py-1.5 text-xs disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Tablet / Desktop: existing grid */}
          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => renderCourseCard(course))}
          </div>
        </div>
      </section>
    </>
  );
}

