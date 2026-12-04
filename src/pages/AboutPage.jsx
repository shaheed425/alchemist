import { motion, MotionConfig } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { ABOUT_CONTENT, FOUNDATION, PROPOSED_CAMPUS } from '../data/foundation.js';
import { useDonationModal } from '../context/DonationModalContext.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export function AboutPage() {
  const { openDonationModal } = useDonationModal();

  return (
    <MotionConfig reducedMotion="user">
      <Seo
        title="About Us"
        description={`Learn about ${FOUNDATION.name}, our heritage, vision, mission, values, and proposed integrated campus in Thrissur, Kerala.`}
        canonicalPath="/about"
      />

      <PageHero
        eyebrow={FOUNDATION.legalType}
        title="About Academy of Alchemists Foundation"
        description={ABOUT_CONTENT.whoWeAre}
        icon={Leaf}
        desktopImageSrc="/heroes/about-hero.webp"
        mobileImageSrc="/heroes/about-hero-mobile.webp"
        imagePosition="object-[center_65%]"
        contentMaxWidthClass="max-w-[740px]"
        overlayStyle={{
          background:
            'linear-gradient(90deg, rgba(8, 35, 25, 0.78) 0%, rgba(8, 35, 25, 0.65) 25%, rgba(8, 35, 25, 0.42) 50%, rgba(8, 35, 25, 0.15) 75%, rgba(8, 35, 25, 0.05) 100%)',
        }}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {[
              {
                title: 'Foundation History & Heritage',
                body: ABOUT_CONTENT.historyAndHeritage,
              },
              {
                title: 'Education, CME & Traditional Studies',
                body: ABOUT_CONTENT.educationAndCme,
              },
              {
                title: 'Heritage & Professional Community',
                body: ABOUT_CONTENT.heritageCommunity,
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx * 0.08}
                variants={fadeUp}
              >
                <h2 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink/85">{item.body}</p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6 lg:col-span-5">
            {[
              { heading: 'Our Vision', text: ABOUT_CONTENT.vision },
              { heading: 'Our Mission', text: ABOUT_CONTENT.mission },
              { heading: 'Our Purpose', text: ABOUT_CONTENT.purpose },
            ].map((card, idx) => (
              <motion.div
                key={card.heading}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx * 0.1}
                variants={fadeUp}
                whileHover={{ y: -3 }}
                className="rounded-lg border border-forest/15 bg-ivory p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="font-serif text-xl font-semibold text-forest">{card.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="border-y border-forest/10 bg-ivory py-14 sm:py-20">
        <div className="container-editorial">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="font-serif text-3xl font-semibold text-forest"
          >
            Our Core Values
          </motion.h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx * 0.08}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="rounded-lg border border-forest/15 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="font-serif text-xl font-semibold text-forest">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Non-Profit Commitment, Proposed Campus, Leadership Message */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial grid gap-10 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="space-y-6"
          >
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Non-Profit Commitment
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {ABOUT_CONTENT.nonProfitCommitment}
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Partnership & Collaboration
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {ABOUT_CONTENT.partnership}
              </p>
            </div>
            <div className="rounded-lg border border-gold/40 bg-gold-soft/40 p-6">
              <h3 className="font-serif text-xl font-semibold text-forest">Leadership Message</h3>
              <p className="mt-2 text-sm italic leading-relaxed text-ink/85">
                “{ABOUT_CONTENT.leadershipMessage}”
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.1}
            variants={fadeUp}
            className="rounded-xl border border-forest/15 bg-ivory p-7"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-leaf">
              {PROPOSED_CAMPUS.statusBadge}
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-forest">
              {PROPOSED_CAMPUS.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{PROPOSED_CAMPUS.summary}</p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink/85">
              {PROPOSED_CAMPUS.facilities.map((f) => (
                <li key={f.name} className="border-l-2 border-gold pl-3">
                  <strong>{f.name}:</strong> {f.description}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => openDonationModal('Proposed Campus Development')}
                className="btn-gold"
              >
                Support Foundation Initiatives
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
