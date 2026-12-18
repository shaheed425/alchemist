import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, ShieldAlert } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { COURSES } from '../data/courses.js';
import { FOUNDATION } from '../data/foundation.js';

export function CourseDetailPage() {
  const { slug } = useParams();
  const course = COURSES.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="container-editorial py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-forest">Course Not Found</h1>
        <Link to="/courses" className="btn-primary mt-6">
          Back to All Courses
        </Link>
      </div>
    );
  }

  return (
    <>
      <Seo
        title={course.title}
        description={course.shortDescription}
        canonicalPath={`/courses/${course.slug}`}
      />

      <section className="border-b border-forest/10 bg-forest py-12 text-white sm:py-16">
        <div className="container-editorial max-w-4xl">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Courses
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-semibold sm:text-5xl">{course.title}</h1>
          <p className="mt-3 text-base text-white/85">{course.shortDescription}</p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container-editorial grid max-w-5xl gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {course.image && (
              <div className="overflow-hidden rounded-xl border border-forest/15 bg-ivory">
                <img
                  src={course.image}
                  alt={course.title}
                  className="mx-auto max-h-[420px] w-full object-contain"
                />
              </div>
            )}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Curriculum Overview
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink/85">
                {course.curriculumOverview.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldAlert className="h-4 w-4" />
                Responsible Learning Information
              </div>
              <p className="mt-2 text-xs leading-relaxed">{course.responsibleLearning}</p>
            </div>
          </div>

          <aside className="space-y-5 rounded-xl border border-forest/15 bg-ivory p-6 lg:col-span-4">
            <h3 className="font-serif text-xl font-semibold text-forest">Programme Summary</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase text-muted">Duration</dt>
                <dd className="text-ink">{course.duration}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-muted">Learning Mode</dt>
                <dd className="text-ink">{course.mode}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-muted">Eligibility</dt>
                <dd className="text-ink">{course.eligibility}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-muted">Certification</dt>
                <dd className="text-ink">{course.certificationInfo}</dd>
              </div>
            </dl>

            <div className="pt-2">
              {course.isYogaDynamicLink ? (
                <Link to="/yoga-classes" className="btn-primary w-full">
                  Go to Yoga Classes
                </Link>
              ) : (
                <a
                  href={FOUNDATION.whatsappUrl(
                    `Hello Academy of Alchemists Foundation, I would like to enquire about: ${course.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

