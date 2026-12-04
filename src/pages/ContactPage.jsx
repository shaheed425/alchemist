import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { FOUNDATION } from '../data/foundation.js';

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us"
        description={`Contact ${FOUNDATION.name} in ${FOUNDATION.location} via phone, WhatsApp, or email.`}
        canonicalPath="/contact"
      />

      <PageHero
        eyebrow="Reach Out"
        title="Contact Us"
        description="For course enquiries, volunteering, CSR partnerships, or donation assistance, connect with us directly."
        icon={Phone}
        variant="contact"
        desktopImageSrc="/heroes/contact-hero.webp"
        mobileImageSrc="/heroes/contact-hero-mobile.webp"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-lg border border-forest/15 bg-ivory p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-leaf" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-forest">Address</h2>
                  <p className="mt-1 text-sm text-muted">
                    {FOUNDATION.name}
                    <br />
                    {FOUNDATION.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-forest/15 bg-ivory p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-leaf" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-forest">
                    Phone & WhatsApp
                  </h2>
                  <p className="mt-1 text-sm text-muted">{FOUNDATION.phoneDisplay}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={FOUNDATION.whatsappUrl('Hello, I have a general enquiry.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs"
                    >
                      <MessageCircle className="h-4 w-4" />
                      General WhatsApp Enquiry
                    </a>
                    <a
                      href={FOUNDATION.whatsappUrl(
                        'Hello, I would like to enquire about volunteering or CSR partnerships.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline text-xs"
                    >
                      Volunteering / CSR
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-forest/15 bg-ivory p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-leaf" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-forest">Email</h2>
                  <a
                    href={`mailto:${FOUNDATION.email}`}
                    className="mt-1 block break-all text-sm text-forest underline"
                  >
                    {FOUNDATION.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-forest/15 bg-ivory p-6 lg:col-span-6">
            <h2 className="font-serif text-2xl font-semibold text-forest">Location</h2>
            <p className="mt-2 text-sm text-muted">
              Thrissur – 680013, Kerala, India. Exact Google Maps pin will be embedded upon final
              verification of campus/office coordinates.
            </p>
            <div className="mt-4 flex h-64 items-center justify-center rounded-lg border border-dashed border-forest/25 bg-white text-center text-xs text-muted">
              Map embed pending exact coordinate verification (Thrissur – 680013, Kerala)
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

