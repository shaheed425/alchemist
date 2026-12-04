import { ScrollText } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { RESEARCH_SECTIONS } from '../data/research.js';
import { FOUNDATION } from '../data/foundation.js';

export function ResearchPage() {
  return (
    <>
      <Seo
        title="Knowledge & Research"
        description="Traditional knowledge documentation, ethical research exchange, and responsible study at Academy of Alchemists Foundation."
        canonicalPath="/research"
      />

      <PageHero
        eyebrow="Documentation & Ethical Inquiry"
        title="Research & Traditional Knowledge"
        description="Preserving classical wisdom with intellectual honesty—clearly distinguishing traditional descriptions, practical observations, and scientifically established evidence."
        icon={ScrollText}
        variant="research"
        desktopImageSrc="/heroes/research-hero.webp"
        mobileImageSrc="/heroes/research-hero-mobile.webp"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial max-w-5xl space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            {RESEARCH_SECTIONS.map((sec) => (
              <article
                key={sec.id}
                className="rounded-lg border border-forest/15 bg-ivory/60 p-6 sm:p-7"
              >
                <h2 className="font-serif text-2xl font-semibold text-forest">{sec.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{sec.body}</p>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-forest/15 bg-forest p-8 text-white">
            <h2 className="font-serif text-2xl font-semibold">Continuing Commitment</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/85">
              Academy of Alchemists Foundation remains committed to transparent documentation and
              academic collaboration without making unsupported medical claims.
            </p>
            <a
              href={FOUNDATION.whatsappUrl(
                'Hello, I would like to connect regarding research and knowledge exchange.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-5"
            >
              Connect for Knowledge Exchange
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

