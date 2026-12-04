import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { Logo } from '../common/Logo.jsx';
import { FOUNDATION } from '../../data/foundation.js';
import { useDonationModal } from '../../context/DonationModalContext.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';

export function Footer() {
  const { openDonationModal } = useDonationModal();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-forest/15 bg-forest text-white">
      <div className="container-editorial py-6 sm:py-10 md:py-14">
        <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 space-y-2.5 rounded-xl border border-white/15 bg-white/5 p-3.5 md:col-span-1 md:space-y-4 md:rounded-none md:border-0 md:bg-transparent md:p-0">
            <Logo lightText className="h-9 w-9 md:h-10 md:w-10" />
            <p className="text-xs leading-relaxed text-white/80 md:text-sm">
              {t.footer.description}
            </p>
            <button
              type="button"
              onClick={() => openDonationModal()}
              className="btn-gold px-3.5 py-1.5 text-xs md:px-5 md:py-2.5"
            >
              {t.footer.supportBtn}
            </button>
          </div>

          {/* Quick Navigation */}
          <div className="rounded-xl border border-white/15 bg-white/5 p-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0">
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-gold md:text-xs">
              {t.footer.foundationHeading}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-white/80 md:mt-4 md:space-y-2.5 md:text-sm">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/projects" className="hover:text-white">Our Projects</Link></li>
              <li><Link to="/research" className="hover:text-white">Knowledge & Research</Link></li>
              <li><Link to="/siddha-catalogue" className="hover:text-white">Siddha Catalogue</Link></li>
              <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
              <li><Link to="/get-involved" className="hover:text-white">Get Involved & CSR</Link></li>
            </ul>
          </div>

          {/* Learning & Programmes */}
          <div className="rounded-xl border border-white/15 bg-white/5 p-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0">
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-gold md:text-xs">
              {t.footer.learningHeading}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-white/80 md:mt-4 md:space-y-2.5 md:text-sm">
              <li><Link to="/courses" className="hover:text-white">All 12 Courses</Link></li>
              <li><Link to="/yoga-classes" className="hover:text-white">Yoga Classes</Link></li>
              <li><Link to="/courses/pg-diploma-in-pulse-diagnosis" className="hover:text-white">Pulse Diagnosis</Link></li>
              <li><Link to="/courses/samagra-vaidyam-ayurveda-studies" className="hover:text-white">Samagra Vaidyam</Link></li>
              <li><Link to="/donate" className="hover:text-white">Donate</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 rounded-xl border border-white/15 bg-white/5 p-3.5 md:col-span-1 md:rounded-none md:border-0 md:bg-transparent md:p-0">
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-gold md:text-xs">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-white/80 md:mt-4 md:space-y-3 md:text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold md:h-4 md:w-4" />
                <span>{FOUNDATION.location}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-gold md:h-4 md:w-4" />
                <a href={`tel:${FOUNDATION.phoneRaw}`} className="hover:text-white">
                  {FOUNDATION.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold md:h-4 md:w-4" />
                <a href={`mailto:${FOUNDATION.email}`} className="break-all hover:text-white">
                  {FOUNDATION.email}
                </a>
              </li>
              <li className="pt-0.5">
                <a
                  href={FOUNDATION.whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 px-3 py-1 text-xs font-medium text-white hover:bg-white/10 md:py-1.5"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold md:h-4 md:w-4" />
                  {t.footer.whatsappBtn}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-2.5 border-t border-white/15 pt-4 text-xs text-white/70 sm:flex-row sm:items-center md:mt-12 md:gap-4 md:pt-8">
          <p>
            © {new Date().getFullYear()} {FOUNDATION.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 md:gap-5">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/donation-policy" className="hover:text-white">Donation Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

