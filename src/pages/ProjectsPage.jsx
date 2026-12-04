import { Heart, MessageCircle, Sprout } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { PROJECTS, FUNDING_PRIORITIES } from '../data/projects.js';
import { FOUNDATION } from '../data/foundation.js';
import { useDonationModal } from '../context/DonationModalContext.jsx';

export function ProjectsPage() {
  const { openDonationModal } = useDonationModal();

  return (
    <>
      <Seo
        title="Our Projects"
        description="Explore all six community wellness, medicinal plant, Poshan Vatika, agroforestry, education, and proposed campus projects of Academy of Alchemists Foundation."
        canonicalPath="/projects"
      />

      <PageHero
        eyebrow="Community & Ecological Work"
        title="Our Projects"
        description="From ongoing community wellness and traditional knowledge documentation to planned agroforestry and our proposed integrated campus near Thrissur."
        icon={Sprout}
        variant="projects"
        desktopImageSrc="/heroes/agroforestry-hero.webp"
        mobileImageSrc="/heroes/agroforestry-hero-mobile.webp"
        imagePosition="object-[center_75%]"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial space-y-12">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              id={project.id}
              className="rounded-xl border border-forest/15 bg-ivory/60 p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-leaf">
                  Project {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full bg-forest px-3 py-1 text-xs font-medium text-white">
                  {project.status}
                </span>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-3 text-base font-medium text-ink/90">{project.shortIntro}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-lg bg-white p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-forest">
                    Key Objectives
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-muted">
                    {project.objectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg bg-white p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-forest">
                    Community Benefits
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-muted">
                    {project.communityBenefits.map((ben) => (
                      <li key={ben}>{ben}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openDonationModal(project.donationPurpose)}
                  className="btn-gold"
                >
                  <Heart className="h-4 w-4" />
                  Support This Initiative
                </button>
                <a
                  href={FOUNDATION.whatsappUrl(
                    `Hello, I would like to participate in or learn more about the project: ${project.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <MessageCircle className="h-4 w-4" />
                  Participate / Enquire
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Funding Priorities */}
      <section className="border-t border-forest/10 bg-ivory py-14 sm:py-20">
        <div className="container-editorial">
          <h2 className="font-serif text-3xl font-semibold text-forest">
            Key Funding & Community Priorities
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FUNDING_PRIORITIES.map((fp) => (
              <div key={fp.title} className="rounded-lg border border-forest/15 bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-forest">{fp.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{fp.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-forest p-8 text-center text-white">
            <h3 className="font-serif text-2xl font-semibold sm:text-3xl">
              Partner With Us for Lasting Impact
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">
              Every contribution supports transparent, community-focused charitable work.
            </p>
            <button
              type="button"
              onClick={() => openDonationModal()}
              className="btn-gold mt-6"
            >
              Make a Donation
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

