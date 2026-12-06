import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  FlaskConical,
  HandHeart,
  Handshake,
  Heart,
  Leaf,
  ScrollText,
  Sprout,
  Users,
} from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { HomepageCarousel } from '../components/home/HomepageCarousel.jsx';
import { UpcomingProgramsSection } from '../components/home/UpcomingProgramsSection.jsx';
import { YogaSection } from '../components/home/YogaSection.jsx';
import {
  ABOUT_CONTENT,
  CORE_PILLARS,
  FOUNDATION,
  PROPOSED_CAMPUS,
} from '../data/foundation.js';
import { PROJECTS } from '../data/projects.js';
import { COURSES } from '../data/courses.js';
import { GALLERY_ITEMS } from '../data/gallery.js';
import { publicApi } from '../api/publicApi.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useDonationModal } from '../context/DonationModalContext.jsx';

const PILLAR_ICONS = {
  'traditional-knowledge': BookOpen,
  'community-wellness': Users,
  'sustainable-agroforestry': Sprout,
};

export function HomePage() {
  const { t } = useLanguage();
  const { openDonationModal } = useDonationModal();
  const location = useLocation();
  const [galleryPreview, setGalleryPreview] = useState(GALLERY_ITEMS.slice(0, 3));

  useEffect(() => {
    publicApi
      .getGallery()
      .then((d) => {
        if (Array.isArray(d.items) && d.items.length > 0) {
          setGalleryPreview(d.items.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  return (
    <>
      <Seo
        title="Social Welfare & Community Development"
        description="Academy of Alchemists Foundation is dedicated to community well-being, social development, traditional knowledge preservation and environmental sustainability."
        canonicalPath="/"
      />

      {/* 01. Social Service NGO Hero Section */}
      <HomepageCarousel />

      {/* 02. About Academy of Alchemists Foundation */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                {t.sections.whoWeAreEyebrow}
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.introHeading}
              </h2>
              <p className="text-base leading-relaxed text-ink/85">{t.home.introP1}</p>
              <p className="text-base leading-relaxed text-muted">{t.home.introP2}</p>
              <div className="pt-2">
                <Link to="/about" className="btn-primary">
                  {t.sections.introCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-forest/15 bg-ivory shadow-sm">
                <img
                  src="/hero-social-initiatives.webp"
                  alt="Community welfare and outreach in Kerala"
                  className="h-52 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-7">
                  <HandHeart className="h-7 w-7 text-leaf" />
                  <blockquote className="mt-3 font-serif text-lg italic leading-snug text-forest">
                    “{t.home.introQuote}”
                  </blockquote>
                  <div className="mt-5 border-t border-forest/10 pt-4 text-xs text-muted">
                    <div>{FOUNDATION.location}</div>
                    <div className="mt-1">{FOUNDATION.legalNote}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Dynamic Upcoming Programs Poster Carousel (Flipkart-style) */}
      <UpcomingProgramsSection />

      {/* 04. Our Social Projects & Initiatives */}
      <section id="social-initiatives" className="border-y border-forest/10 bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                {t.sections.projectsEyebrow}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.projectsHeading}
              </h2>
              <p className="mt-2 text-sm text-muted">{t.sections.projectsSub}</p>
            </div>
            <Link to="/projects" className="btn-outline shrink-0">
              {t.sections.projectsCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-lg border border-forest/15 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-forest/10 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                    {project.status}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-forest">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.shortIntro}</p>
                </div>
                <div className="mt-5 border-t border-forest/10 pt-4">
                  <Link
                    to={`/projects#${project.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:text-leaf"
                  >
                    {t.home.readDetails}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Community Welfare & Social Development */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              {t.sections.communityEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              {t.sections.communityHeading}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Community Well-being',
                desc: 'Accessible wellness awareness and daily health habits for families, elders, and youth in Kerala.',
                to: '/projects#community-wellness-traditional-knowledge',
              },
              {
                title: 'Nutritional Gardens',
                desc: 'Promoting chemical-free Poshan Vatika kitchen and medicinal plant gardens for household resilience.',
                to: '/projects#medicinal-plants-poshan-vatika',
              },
              {
                title: 'Community Education',
                desc: 'Inclusive workshops, public awareness programmes, and ethical learning opportunities.',
                to: '/courses',
              },
              {
                title: 'Community Participation',
                desc: 'Collaborating with volunteers, educators, and CSR partners for dignified social development.',
                to: '/get-involved',
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col justify-between rounded-lg border border-forest/15 bg-ivory/60 p-6 transition-all hover:border-forest/40 hover:bg-ivory"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest group-hover:text-leaf">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-forest">
                  {t.home.readDetails}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Our Mission & Vision */}
      <section id="our-vision" className="scroll-mt-20 border-y border-forest/10 bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              {t.home.mandateEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              {t.sections.pillarsHeading}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-forest/15 bg-white p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-leaf">Our Vision</span>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">{ABOUT_CONTENT.vision}</p>
            </div>
            <div className="rounded-xl border border-forest/15 bg-white p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-leaf">Our Mission</span>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">{ABOUT_CONTENT.mission}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CORE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id] || Leaf;
              const pillarImage =
                pillar.id === 'traditional-knowledge'
                  ? '/mission-education-children.webp'
                  : pillar.id === 'community-wellness'
                    ? '/mission-community-care.webp'
                    : '/mission-save-nature.webp';
              return (
                <div
                  key={pillar.id}
                  style={{ top: `${76 + idx * 14}px` }}
                  className="sticky flex flex-col justify-between overflow-hidden rounded-lg border border-forest/15 bg-white shadow-md transition-shadow hover:shadow-md md:static md:shadow-none"
                >
                  <div>
                    <div className="h-44 w-full overflow-hidden bg-forest/5">
                      <img
                        src={pillarImage}
                        alt={pillar.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-forest/10 text-forest">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-semibold text-forest">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-leaf">
                        {pillar.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                  <div className="mx-6 mb-6 border-t border-forest/10 pt-4">
                    <Link
                      to={pillar.link}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf"
                    >
                      {pillar.linkLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. Environmental Sustainability & Agroforestry */}
      <section className="border-b border-forest/10 bg-forest py-16 text-white sm:py-20">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-medium text-gold">
                <Building2 className="h-3.5 w-3.5" />
                <span>{PROPOSED_CAMPUS.location}</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                {PROPOSED_CAMPUS.title}
              </h2>
              <p className="text-xs font-medium uppercase tracking-wider text-gold">
                {PROPOSED_CAMPUS.statusBadge}
              </p>
              <p className="text-sm leading-relaxed text-white/85">{PROPOSED_CAMPUS.summary}</p>
              <p className="rounded-md border border-white/15 bg-white/5 p-3.5 text-xs leading-relaxed text-white/75">
                {PROPOSED_CAMPUS.disclaimer}
              </p>
              <div className="pt-2">
                <Link
                  to="/projects#agroforestry-sustainable-livelihoods"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
                >
                  Explore Agroforestry &amp; Proposed Campus
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-white/15">
                <img
                  src="/sustainability-agroforestry.webp"
                  alt="Sustainable agroforestry and Poshan Vatika medicinal plant garden in Kerala"
                  className="h-56 w-full object-cover sm:h-64"
                  loading="lazy"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {PROPOSED_CAMPUS.facilities.map((fac, idx) => (
                  <div
                    key={fac.name}
                    style={{ top: `${76 + idx * 14}px` }}
                    className="sticky rounded-lg border border-white/20 bg-[#173E2E] p-5 shadow-lg sm:static sm:border-white/15 sm:bg-white/5 sm:shadow-none"
                  >
                    <h3 className="font-serif text-lg font-semibold text-gold">{fac.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{fac.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Support Our Mission / Donation */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-editorial">
          <div className="overflow-hidden rounded-2xl border border-forest/15 bg-white shadow-sm">
            <div className="grid items-center lg:grid-cols-12">
              <div className="h-64 w-full overflow-hidden lg:col-span-5 lg:h-full">
                <img
                  src="/support-community.webp"
                  alt="Volunteers supporting families and elders in rural Kerala"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-8 sm:p-12 lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                  {t.sections.supportEyebrow}
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                  {t.sections.supportHeading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {t.home.supportSub}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => openDonationModal()}
                    className="btn-gold px-7 py-3 text-base"
                  >
                    <Heart className="h-4 w-4" />
                    {t.sections.supportCta}
                  </button>
                  <Link to="/projects" className="btn-outline px-6 py-3 text-base">
                    {t.sections.supportSecondaryCta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08. Education & Traditional Knowledge + 09. Upcoming Yoga Classes */}
      <section className="border-t border-forest/10 bg-white py-10 sm:py-16">
        <div className="container-editorial text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf sm:text-xs">
            {t.sections.educationEyebrow}
          </span>
          <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-forest sm:text-3xl lg:text-4xl">
            {t.sections.educationHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[13px] leading-relaxed text-muted sm:text-sm">
            Alongside our core social welfare and sustainability projects, the foundation offers structured Yoga, traditional wellness courses, and knowledge preservation programmes.
          </p>
        </div>
      </section>

      <YogaSection />

      {/* 10. Courses & Training Programmes */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Structured Learning Programmes
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.coursesHeading}
              </h2>
            </div>
            <Link to="/courses" className="btn-outline">
              {t.sections.coursesCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.slice(0, 4).map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-forest/15 bg-white p-6 transition-all hover:border-forest/40 hover:shadow-sm"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                    {course.category}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-forest group-hover:text-leaf">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{course.shortDescription}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-forest">
                  Programme Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Research & Traditional Knowledge + 12. Traditional Siddha Catalogue */}
      <section className="border-t border-forest/10 bg-white py-16 sm:py-20">
        <div className="container-editorial grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-forest/15 bg-ivory/60 p-7">
            <div>
              <FlaskConical className="h-7 w-7 text-leaf" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-forest">
                {t.sections.researchHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Careful documentation of classical Siddha and Ayurveda texts, regional medicinal flora, and ethical knowledge exchange.
              </p>
            </div>
            <div className="mt-6">
              <Link to="/research" className="btn-outline">
                Explore Research
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-forest/15 bg-ivory/60 p-7">
            <div>
              <ScrollText className="h-7 w-7 text-leaf" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-forest">
                {t.sections.catalogueHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Educational reference documenting 46 traditional Siddha preparations and 11 purified mineral materials for archival and scholarly awareness (not a commercial store).
              </p>
            </div>
            <div className="mt-6">
              <Link to="/siddha-catalogue" className="btn-outline">
                View Educational Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="border-t border-forest/10 bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Moments &amp; Activities
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.galleryHeading}
              </h2>
            </div>
            <Link to="/gallery" className="btn-outline">
              {t.sections.galleryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPreview.map((item) => {
              const src = item.imageUrl || item.mediaUrl;
              return (
                <Link
                  key={item._id || item.id}
                  to="/gallery"
                  className="group overflow-hidden rounded-lg border border-forest/15 bg-white p-5"
                >
                  <div className="flex h-44 items-center justify-center overflow-hidden rounded bg-forest/5">
                    {src ? (
                      <img
                        src={src}
                        alt={item.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <Leaf className="h-10 w-10 text-leaf/50" />
                    )}
                  </div>
                  <div className="mt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-forest group-hover:text-leaf">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Get Involved & CSR Partnership */}
      <section className="border-t border-forest/10 bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                <Handshake className="h-4 w-4" />
                <span>Collaborate With Us</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.involvedHeading}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {t.home.involvedSub}
              </p>
              <Link to="/get-involved" className="btn-primary">
                Explore Collaboration Opportunities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-forest/15">
                <img
                  src="/get-involved-volunteers.webp"
                  alt="Community volunteers organizing educational supplies and saplings in Kerala"
                  className="h-52 w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  'Volunteering',
                  'CSR Partnerships',
                  'Institutional Collaboration',
                  'Knowledge Exchange',
                  'Project Sponsorship',
                ].map((opp) => (
                  <div
                    key={opp}
                    className="rounded-lg border border-forest/15 bg-ivory/60 px-5 py-4 font-serif text-lg font-semibold text-forest"
                  >
                    {opp}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
