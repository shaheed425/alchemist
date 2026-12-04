import { Handshake, MessageCircle } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { FOUNDATION } from '../data/foundation.js';
import { useDonationModal } from '../context/DonationModalContext.jsx';

const PATHWAYS = [
  {
    title: 'Volunteering',
    description:
      'Contribute your time and skills to community wellness outreach, Poshan Vatika gardening, event coordination, or documentation support.',
    whatsappText: 'Hello, I would like to volunteer with Academy of Alchemists Foundation.',
  },
  {
    title: 'CSR Partnerships',
    description:
      'Partner with us under Corporate Social Responsibility initiatives for medicinal plant conservation, agroforestry, and community wellness.',
    whatsappText: 'Hello, we would like to discuss a CSR partnership with Academy of Alchemists Foundation.',
  },
  {
    title: 'Institutional Collaboration',
    description:
      'Academic institutions, research bodies, and wellness organisations can collaborate on workshops, documentation, and seminars.',
    whatsappText: 'Hello, we are interested in institutional collaboration with Academy of Alchemists Foundation.',
  },
  {
    title: 'Knowledge Exchange & Project Sponsorship',
    description:
      'Support specific medicinal garden, agroforestry, or educational initiatives through structured sponsorship or scholarly exchange.',
    whatsappText: 'Hello, I would like to enquire about project sponsorship or knowledge exchange.',
  },
];

export function GetInvolvedPage() {
  const { openDonationModal } = useDonationModal();

  return (
    <>
      <Seo
        title="Get Involved & CSR"
        description="Volunteer, collaborate, or partner via CSR with Academy of Alchemists Foundation in Thrissur, Kerala."
        canonicalPath="/get-involved"
      />

      <PageHero
        eyebrow="Participate & Partner"
        title="Get Involved & CSR Partnerships"
        description="Join hands with us to nurture traditional education, community health, and sustainable agroforestry."
        icon={Handshake}
        variant="involved"
        desktopImageSrc="/heroes/involved-hero.webp"
        mobileImageSrc="/heroes/involved-hero-mobile.webp"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial grid gap-6 md:grid-cols-2">
          {PATHWAYS.map((p) => (
            <div key={p.title} className="flex flex-col justify-between rounded-lg border border-forest/15 bg-ivory/60 p-7">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-forest">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={FOUNDATION.whatsappUrl(p.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs"
                >
                  <MessageCircle className="h-4 w-4" />
                  Connect on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => openDonationModal()}
                  className="btn-gold text-xs"
                >
                  Contribute Financially
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

