import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  HandHeart,
  Heart,
  Layers,
  Leaf,
  Sprout,
  Target,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useDonationModal } from '../../context/DonationModalContext.jsx';

const HERO_CARDS = [
  {
    key: 'about',
    to: '/about',
    icon: Users,
    bg: '/mission-community-care.webp',
  },
  {
    key: 'mission',
    to: '/#our-vision',
    icon: Target,
    bg: '/hero-social-initiatives.webp',
  },
  {
    key: 'goals',
    to: '/#social-initiatives',
    icon: Sprout,
    bg: '/sustainability-agroforestry.webp',
  },
  {
    key: 'projects',
    to: '/projects',
    icon: Layers,
    bg: '/hero-our-projects.webp',
  },
  {
    key: 'support',
    to: '/donate',
    icon: HandHeart,
    bg: '/hero-support-mission.webp',
  },
];

export function FallbackHero() {
  const { t } = useLanguage();
  const { openDonationModal } = useDonationModal();

  const cardContent = {
    about: {
      title: t.hero.cards.aboutTitle || 'About Us',
      sub: t.hero.cards.aboutSub || 'Who we are and what we do.',
    },
    mission: {
      title: t.hero.cards.missionTitle || 'Our Mission',
      sub: t.hero.cards.missionSub || 'Our purpose and commitment to society.',
    },
    goals: {
      title: t.hero.cards.goalsTitle || 'Our Goals',
      sub: t.hero.cards.goalsSub || 'The impact we strive to achieve.',
    },
    projects: {
      title: t.hero.cards.projectsTitle || 'Our Projects',
      sub: t.hero.cards.projectsSub || 'Ongoing initiatives and programs.',
    },
    support: {
      title: t.hero.cards.supportTitle || 'Support Our Mission',
      sub: t.hero.cards.supportSub || 'Partner, volunteer or contribute.',
    },
  };

  const handleHashClick = (e, to) => {
    if (to.startsWith('/#') && window.location.pathname === '/') {
      e.preventDefault();
      const targetEl = document.getElementById(to.slice(2));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.history.replaceState(null, '', to);
    }
  };

  return (
    <section
      aria-label="Academy of Alchemists Foundation Hero"
      className="relative w-full overflow-x-clip bg-[#052D1B] text-white"
    >
      {/* =====================================================================
          DESKTOP HERO (lg: 1024px+)
          Existing background image & left content + 5 full-width cards row
         ===================================================================== */}
      <div className="relative hidden lg:flex lg:min-h-[calc(100svh-76px)] lg:flex-col">
        {/* Upper Main Hero Stage (fills full viewport height minus 76px navbar) */}
        <div className="relative flex flex-1 items-center">
          {/* Right-Positioned Garden Image Layer with feathered left mask (zero hard seam) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 top-0 w-[64%] overflow-hidden xl:w-[60%]"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 14%, #000 32%, #000 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 14%, #000 32%, #000 100%)',
            }}
          >
            <img
              src="/hero-banner.webp"
              alt="Academy of Alchemists Foundation campus garden with Buddha statue and Kerala building"
              loading="eager"
              fetchpriority="high"
              className="h-full w-full object-cover object-[center_34%]"
            />
          </div>

          {/* Smooth Multi-Stop Horizontal Gradient (keeps left text crisp & Buddha bright) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #032417 0%, #052D1B 28%, rgba(5, 45, 27, 0.88) 38%, rgba(5, 45, 27, 0.52) 48%, rgba(5, 45, 27, 0.16) 58%, rgba(5, 45, 27, 0.03) 68%, transparent 78%)',
            }}
          />

          {/* Smooth Bottom Gradient blending garden base into dark green behind cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(5, 45, 27, 0.45) 55%, #052D1B 100%)',
            }}
          />

          {/* Wide Left-Aligned Content Container */}
          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[7%] pb-[18px] pt-8 xl:px-[7.5%] xl:pb-[26px] xl:pt-10">
            <div className="max-w-[610px] xl:max-w-[660px]">
              {/* Eyebrow */}
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 xl:text-[12px]">
                <Leaf className="h-4 w-4 shrink-0 text-[#FFD21F]" />
                <span>{t.hero.eyebrow}</span>
              </div>

              {/* Main Heading */}
              <h1 className="mt-2.5 font-sans text-[42px] font-bold italic leading-[1.08] tracking-[-0.02em] text-white xl:text-[52px]">
                <span className="block">{t.hero.headlineTop}</span>
                <span className="mt-0.5 inline-block border-b-[3px] border-[#FFD21F] pb-1 text-[#FFD21F]">
                  {t.hero.headlineGold}
                </span>
              </h1>

              {/* Description */}
              <p className="mt-2.5 max-w-[520px] text-[15px] font-normal leading-[1.55] text-white/90 xl:text-[16px]">
                {t.hero.subtitle}
              </p>

              {/* CTA Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openDonationModal()}
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#FFD21F] px-6 text-[15px] font-semibold text-[#052D1B] shadow-sm transition-all hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:ring-offset-2 focus:ring-offset-[#052D1B]"
                >
                  <Heart className="h-[18px] w-[18px] shrink-0" />
                  <span>{t.hero.primaryCta}</span>
                </button>
                <Link
                  to="/projects"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] border border-white/35 bg-[#052D1B]/60 px-6 text-[15px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-[#052D1B]/85"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-[18px] w-[18px] shrink-0" />
                </Link>
              </div>
            </div>

            {/* Five Feature Cards in Full-Width Single Horizontal Row */}
            <div className="mt-[54px] grid w-full grid-cols-5 gap-3.5 xl:gap-4">
              {HERO_CARDS.map(({ key, to, icon: Icon, bg }) => (
                <Link
                  key={key}
                  to={to}
                  onClick={(e) => handleHashClick(e, to)}
                  className="hero-feature-card group relative flex min-h-[124px] cursor-pointer flex-col justify-start overflow-hidden rounded-[16px] p-3.5 active:scale-[0.98] xl:min-h-[132px] xl:p-4"
                >
                  <img
                    src={bg}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(155deg, rgba(6, 42, 25, 0.84) 0%, rgba(5, 45, 27, 0.74) 55%, rgba(6, 42, 25, 0.88) 100%)',
                    }}
                  />
                  <div className="relative mb-2 flex w-full items-center justify-between">
                    <Icon className="h-6 w-6 shrink-0 stroke-[1.8] text-[#FFD21F]" />
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#FFD21F] transition-all duration-200 group-hover:border-[#FFD21F]/60 group-hover:bg-[#FFD21F] group-hover:text-[#052D1B]">
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" />
                    </span>
                  </div>
                  <h2 className="relative font-sans text-[14.5px] font-bold leading-snug text-white transition-colors group-hover:text-[#FFD21F] xl:text-[15.5px]">
                    {cardContent[key].title}
                  </h2>
                  <p className="relative mt-1 text-[11.5px] font-normal leading-snug text-white/85 xl:text-[12px]">
                    {cardContent[key].sub}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Organic Olive-Green & White Bottom Wave */}
        <div className="relative z-10 -mb-px -mt-6 w-full leading-none xl:-mt-7">
          <svg
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="block h-[38px] w-full xl:h-[46px]"
            aria-hidden="true"
          >
            <path
              d="M0,46 C260,6 520,14 820,42 C1080,66 1280,50 1440,28 L1440,84 L0,84 Z"
              fill="#64812B"
            />
            <path
              d="M0,60 C260,18 530,26 830,52 C1090,74 1290,62 1440,42 L1440,85 L0,85 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET HERO (< 1024px)
          Continuous background layer showing Buddha statue (center-right) &
          Kerala building (right), smooth gradients, 3-line heading, side-by-side
          CTAs, 3+2 feature cards (2-col fallback at <360px), organic bottom wave
         ===================================================================== */}
      <div className="relative bg-[#052D1B] lg:hidden">
        {/* Continuous Hero Stage with Full-Width Mobile Garden Image Layer */}
        <div className="relative overflow-hidden">
          <img
            src="/hero-banner-mobile.webp"
            alt="Academy of Alchemists Foundation campus garden with Buddha statue and Kerala building"
            loading="eager"
            fetchpriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[44%_18%] sm:object-[center_20%]"
          />

          {/* Subtle top gradient for eyebrow readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20"
            style={{
              background:
                'linear-gradient(180deg, rgba(3, 36, 23, 0.72) 0%, rgba(5, 45, 27, 0.35) 55%, transparent 100%)',
            }}
          />

          {/* Left-to-right gradient: dark on left for text, bright over Buddha & building */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(3, 36, 23, 0.94) 0%, rgba(5, 45, 27, 0.80) 34%, rgba(5, 45, 27, 0.34) 54%, rgba(5, 45, 27, 0.06) 74%, transparent 92%)',
            }}
          />

          {/* Bottom gradient blending smoothly into the cards section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(5, 45, 27, 0.72) 55%, #052D1B 100%)',
            }}
          />

          {/* Hero Content */}
          <div className="relative z-10 mx-auto max-w-4xl px-4 pb-6 pt-5 sm:px-8 sm:pb-7 sm:pt-7">
            {/* Eyebrow */}
            <div className="inline-flex items-start gap-1.5 rounded-md bg-[#032417]/45 px-2 py-1 text-[9.5px] font-semibold uppercase tracking-[0.09em] text-white/95 backdrop-blur-[2px] min-[375px]:text-[10.5px] sm:items-center sm:px-2.5 sm:text-[12px]">
              <Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD21F] sm:mt-0 sm:h-4 sm:w-4" />
              <span className="leading-snug">{t.hero.eyebrow}</span>
            </div>

            {/* Heading: Transforming / Knowledge / into Wisdom. */}
            <h1 className="mt-2.5 max-w-[215px] font-sans text-[28px] font-bold italic leading-[1.08] tracking-[-0.02em] text-white min-[375px]:max-w-[235px] min-[375px]:text-[31px] min-[410px]:text-[33px] sm:mt-3 sm:max-w-[58%] sm:text-[40px]">
              <span className="block">{t.hero.headlineTop}</span>
              <span className="mt-0.5 inline-block border-b-[3px] border-[#FFD21F] pb-1 text-[#FFD21F]">
                {t.hero.headlineGold}
              </span>
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-[60%] text-[13px] font-normal leading-[1.5] text-white/95 min-[390px]:text-[14px] sm:mt-3.5 sm:max-w-[54%] sm:text-[15px]">
              {t.hero.subtitle}
            </p>

            {/* CTA Buttons: Side by side */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:flex sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => openDonationModal()}
                className="inline-flex h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[#FFD21F] px-2.5 text-[11.5px] font-semibold text-[#052D1B] shadow-sm transition-all hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#FFD21F] min-[375px]:text-[12px] min-[390px]:px-3.5 min-[390px]:text-[12.5px] sm:h-[44px] sm:w-auto sm:gap-2 sm:px-7 sm:text-[15px]"
              >
                <Heart className="h-[14px] w-[14px] shrink-0 sm:h-[17px] sm:w-[17px]" />
                <span>{t.hero.primaryCta}</span>
              </button>
              <Link
                to="/projects"
                className="inline-flex h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] border border-white/40 bg-[#052D1B]/75 px-2.5 text-[11.5px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-[#052D1B]/90 min-[375px]:text-[12px] min-[390px]:px-3.5 min-[390px]:text-[12.5px] sm:h-[44px] sm:w-auto sm:gap-2 sm:px-7 sm:text-[15px]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-[14px] w-[14px] shrink-0 sm:h-[17px] sm:w-[17px]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Five Feature Cards: 2-col at <360px, 3+2 at 360px-767px, 5-col at 768px+ */}
        <div className="relative z-10 bg-[#052D1B] px-4 pb-5 pt-1 sm:px-8 sm:pb-6 sm:pt-2">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-2 min-[360px]:grid-cols-6 sm:gap-3 md:grid-cols-5">
            {HERO_CARDS.map(({ key, to, icon: Icon, bg }, idx) => (
              <Link
                key={key}
                to={to}
                onClick={(e) => handleHashClick(e, to)}
                className={`hero-feature-card hero-feature-card--mobile group relative flex cursor-pointer flex-col justify-start overflow-hidden active:scale-[0.98] sm:min-h-[122px] sm:rounded-[14px] sm:p-3.5 ${
                  idx < 3
                    ? 'col-span-1 min-[360px]:col-span-2 md:col-span-1'
                    : idx === 3
                      ? 'col-span-1 min-[360px]:col-span-3 md:col-span-1'
                      : 'col-span-2 min-[360px]:col-span-3 md:col-span-1'
                }`}
              >
                <img
                  src={bg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(155deg, rgba(6, 42, 25, 0.84) 0%, rgba(5, 45, 27, 0.74) 55%, rgba(6, 42, 25, 0.88) 100%)',
                  }}
                />
                <div className="relative mb-1.5 flex w-full items-center justify-between sm:mb-2">
                  <Icon className="h-[18px] w-[18px] shrink-0 stroke-[1.8] text-[#FFD21F] sm:h-5 sm:w-5" />
                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#FFD21F] transition-all duration-200 group-hover:border-[#FFD21F]/60 group-hover:bg-[#FFD21F] group-hover:text-[#052D1B] min-[390px]:h-5 min-[390px]:w-5">
                    <ArrowUpRight className="h-2.5 w-2.5 stroke-[2.2] min-[390px]:h-3 min-[390px]:w-3" />
                  </span>
                </div>
                <h2 className="relative font-sans font-bold text-white transition-colors group-hover:text-[#FFD21F]">
                  {cardContent[key].title}
                </h2>
                <p className="relative mt-1 font-normal text-white/85">
                  {cardContent[key].sub}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Organic Olive-Green & White Wave Transition */}
        <div className="relative -mb-px w-full bg-[#052D1B] leading-none">
          <svg
            viewBox="0 0 768 44"
            preserveAspectRatio="none"
            className="block h-5 w-full sm:h-7"
            aria-hidden="true"
          >
            <path
              d="M0,24 C180,2 380,6 560,22 C660,32 720,26 768,16 L768,44 L0,44 Z"
              fill="#64812B"
            />
            <path
              d="M0,32 C190,10 390,14 570,30 C670,39 730,34 768,26 L768,45 L0,45 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
