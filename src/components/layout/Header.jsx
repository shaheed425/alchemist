import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Globe, Heart, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useDonationModal } from '../../context/DonationModalContext.jsx';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { openDonationModal } = useDonationModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap text-[12.5px] xl:text-[13.5px] font-bold transition-colors ${
      isActive ? 'text-[#FFD21F] underline decoration-[#FFD21F] decoration-2 underline-offset-8' : 'text-white hover:text-[#FFD21F]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[#052D1B]/95 backdrop-blur-md">
      <div className="container-editorial flex h-[66px] items-center justify-between gap-2 px-3 sm:h-[74px] sm:px-6 lg:h-[76px] lg:gap-5 lg:px-8">
        <Link to="/" className="flex min-w-0 shrink items-center lg:shrink-0" onClick={() => setMobileOpen(false)}>
          <img
            src="/navbar-signboard.png"
            alt="Academy of Alchemists Foundation"
            loading="eager"
            className="block h-[48px] w-auto max-w-[180px] object-contain object-left min-[375px]:h-[52px] min-[375px]:max-w-[210px] sm:h-[58px] sm:max-w-[235px] lg:h-[60px] lg:max-w-none xl:h-[62px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Main navigation">
          <NavLink to="/" className={navLinkClass} end>
            {t.nav.home}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t.nav.about}
          </NavLink>
          <NavLink to="/projects" className={navLinkClass}>
            {t.nav.projects}
          </NavLink>

          {/* Education & Wellness Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-bold text-white transition-colors hover:text-[#FFD21F] xl:text-sm"
            >
              {t.nav.educationWellness}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-56 rounded-md border border-white/15 bg-[#052D1B] py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              <Link
                to="/courses"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.allCourses}
              </Link>
              <Link
                to="/yoga-classes"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.yogaClasses}
              </Link>
              <Link
                to="/courses?category=Workshops"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.workshops}
              </Link>
              <Link
                to="/courses?category=Siddha"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.siddhaLearning}
              </Link>
            </div>
          </div>

          {/* More Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-bold text-white transition-colors hover:text-[#FFD21F] xl:text-sm"
            >
              {t.nav.more}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full z-50 w-64 rounded-md border border-white/15 bg-[#052D1B] py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              <Link
                to="/#social-initiatives"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.socialInitiatives}
              </Link>
              <Link
                to="/research"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.researchPage}
              </Link>
              <Link
                to="/siddha-catalogue"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.catalogue}
              </Link>
              <Link
                to="/gallery"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.gallery}
              </Link>
              <Link
                to="/get-involved"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.getInvolved}
              </Link>
              <Link
                to="/contact"
                className="block px-4 py-2 text-sm font-bold text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]"
              >
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ml' : 'en')}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/25 px-2 py-1.5 text-xs font-bold text-white transition-colors hover:border-[#FFD21F]/60 hover:text-[#FFD21F]"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            {lang === 'en' ? 'EN / ML' : 'ML / EN'}
          </button>
          <button
            type="button"
            onClick={() => openDonationModal()}
            className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#FFD21F] px-3 py-1.5 text-xs font-bold text-[#052D1B] transition-all hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#FFD21F] xl:px-4 xl:py-2 xl:text-[13px]"
          >
            <Heart className="h-3.5 w-3.5 shrink-0 text-[#052D1B]" />
            {t.nav.donateNow}
          </button>
        </div>

        {/* Mobile Header Actions */}
        <div className="flex shrink-0 items-center gap-1 min-[375px]:gap-1.5 sm:gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => openDonationModal()}
            className="inline-flex h-[30px] shrink-0 items-center gap-1 rounded-[6px] bg-[#FFD21F] px-2 text-[10px] font-bold text-[#052D1B] transition-all hover:brightness-105 min-[375px]:h-[33px] min-[375px]:text-[10.5px] sm:h-[38px] sm:gap-1.5 sm:px-2.5 sm:text-xs"
          >
            <Heart className="h-3 w-3 shrink-0 text-[#052D1B] sm:h-3.5 sm:w-3.5" />
            <span className="whitespace-nowrap">Donate</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[6px] border border-white/25 text-white hover:bg-white/10 min-[375px]:h-[33px] min-[375px]:w-[33px] sm:h-10 sm:w-10"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4 min-[375px]:h-[17px] min-[375px]:w-[17px] sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 min-[375px]:h-[17px] min-[375px]:w-[17px] sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-out Navigation */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#052D1B] lg:hidden">
          <nav className="container-editorial flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {[
              { to: '/', label: t.nav.home },
              { to: '/about', label: t.nav.about },
              { to: '/projects', label: t.nav.projects },
              { to: '/#social-initiatives', label: t.nav.socialInitiatives },
              { to: '/courses', label: t.nav.allCourses },
              { to: '/yoga-classes', label: t.nav.yogaClasses },
              { to: '/research', label: t.nav.researchPage },
              { to: '/siddha-catalogue', label: t.nav.catalogue },
              { to: '/gallery', label: t.nav.gallery },
              { to: '/get-involved', label: t.nav.getInvolved },
              { to: '/contact', label: t.nav.contact },
              { to: '/donate', label: t.nav.donateNow },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-bold ${
                    isActive ? 'bg-[#0c3d26] text-[#FFD21F]' : 'text-white hover:bg-[#0c3d26] hover:text-[#FFD21F]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-xs font-bold text-white/70">Language</span>
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'ml' : 'en')}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/25 px-3 py-1.5 text-xs font-bold text-white hover:border-[#FFD21F]/60 hover:text-[#FFD21F]"
              >
                <Globe className="h-3.5 w-3.5" />
                {lang === 'en' ? 'Switch to Malayalam' : 'Switch to English'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
