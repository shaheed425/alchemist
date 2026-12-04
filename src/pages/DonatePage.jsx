import { Heart, ShieldCheck, Sprout, BookOpen, Users } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { useDonationModal } from '../context/DonationModalContext.jsx';

const SUPPORT_AREAS = [
  {
    icon: Users,
    title: 'Community Wellness Initiatives',
    description: 'Accessible Yoga sessions, community health awareness, and wellness outreach.',
    purpose: 'Community Wellness Initiatives',
  },
  {
    icon: Sprout,
    title: 'Medicinal Plant & Agroforestry Projects',
    description: 'Poshan Vatika gardens, native medicinal plant conservation, and agroforestry.',
    purpose: 'Medicinal Plant & Agroforestry Projects',
  },
  {
    icon: BookOpen,
    title: 'Education & Research',
    description: 'Traditional knowledge documentation, study materials, and responsible training.',
    purpose: 'Education & Research',
  },
];

export function DonatePage() {
  const { openDonationModal } = useDonationModal();

  return (
    <>
      <Seo
        title="Donate"
        description="Support Academy of Alchemists Foundation through transparent UPI donations for community wellness, medicinal plants, and education."
        canonicalPath="/donate"
      />

      <PageHero
        eyebrow="Transparent Charitable Giving"
        title="Support Our Mission"
        description="Every voluntary contribution strengthens our work in traditional education, community wellness, and sustainable agroforestry."
        icon={Heart}
        variant="donate"
        desktopImageSrc="/heroes/donation-hero.webp"
        mobileImageSrc="/heroes/donation-hero-mobile.webp"
      >
        <button
          type="button"
          onClick={() => openDonationModal()}
          className="btn-gold mt-7 px-7 py-3 text-base"
        >
          <Heart className="h-4 w-4" />
          Donate Now
        </button>
      </PageHero>

      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-forest">Areas You Can Support</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {SUPPORT_AREAS.map(({ icon: Icon, title, description, purpose }) => (
                <div
                  key={title}
                  className="flex flex-col justify-between rounded-lg border border-forest/15 bg-ivory/60 p-6"
                >
                  <div>
                    <Icon className="h-7 w-7 text-leaf" />
                    <h3 className="mt-4 font-serif text-xl font-semibold text-forest">{title}</h3>
                    <p className="mt-2 text-sm text-muted">{description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDonationModal(purpose)}
                    className="btn-primary mt-6 w-full text-xs"
                  >
                    Contribute to This Cause
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-forest/15 bg-ivory p-7">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-forest" />
              <div className="space-y-2 text-sm text-muted">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Donation Transparency & 80G Information
                </h2>
                <p>
                  Donations are processed via our secure multi-step verification workflow. After
                  submitting your donor details and completing the UPI transfer, please submit your
                  UTR / Transaction Reference number. Our team manually verifies each transaction
                  against Foundation bank records.
                </p>
                <p>
                  <strong>Tax Deduction (80G) Notice:</strong> 80G tax benefit information applies
                  only as per current verified statutory approval and applicable Income Tax
                  conditions. The Foundation does not guarantee tax deductions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

