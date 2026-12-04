import { useMemo, useState } from 'react';
import { FlaskConical, MessageCircle, Search, ShieldAlert } from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { PageHero } from '../components/common/PageHero.jsx';
import { SiddhaMedicineLabel } from '../components/siddha/SiddhaMedicineLabel.jsx';
import {
  CATALOGUE_NOTICE,
  PURIFIED_PASHANAM_ENTRIES,
  SIDDHA_CATEGORIES,
  SIDDHA_PREPARATIONS,
} from '../data/siddhaCatalogue.js';
import { FOUNDATION } from '../data/foundation.js';

export function SiddhaCataloguePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');

  const filteredPreparations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SIDDHA_PREPARATIONS.filter((item) => {
      const matchesCat = category === 'All Categories' || item.category === category;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.serialNo.includes(q);
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  return (
    <>
      <Seo
        title="Traditional Siddha Catalogue"
        description="Informational reference catalogue of 46 traditional Siddha preparations and 11 purified Pashanam materials."
        canonicalPath="/siddha-catalogue"
      />

      <PageHero
        eyebrow="Informational Heritage Reference"
        title="Traditional Siddha Catalogue"
        description="An educational and informational reference of classical Siddha preparation heritage (46 traditional preparations and 11 purified Pashanam & mineral entries)."
        icon={FlaskConical}
        variant="siddha"
        desktopImageSrc="/heroes/siddha-hero.webp"
        mobileImageSrc="/heroes/siddha-hero-mobile.webp"
        imagePosition="object-[center_75%]"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-editorial space-y-10">
          {/* Mandatory Informational & Regulatory Disclaimers */}
          <div className="space-y-3 rounded-lg border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              Important Informational & Responsible-Use Notice
            </div>
            <p>{CATALOGUE_NOTICE.informationalOnly}</p>
            <p>{CATALOGUE_NOTICE.regulatoryNote}</p>
            <p className="font-medium text-forest">{CATALOGUE_NOTICE.sourcePendingNote}</p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search preparation name or #..."
                className="w-full rounded-md border border-forest/25 py-2.5 pl-10 pr-4 text-sm focus:border-forest focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:flex md:flex-wrap">
              {SIDDHA_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`truncate rounded-full px-3 py-2 text-center text-xs font-medium transition-colors first:col-span-2 sm:first:col-span-3 md:px-3.5 md:py-1.5 md:first:col-span-1 ${
                    category === cat
                      ? 'bg-forest text-white'
                      : 'border border-forest/20 bg-ivory text-forest hover:bg-forest/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* 46 Traditional Preparations — Uniform Branded Sticker Cards */}
          <div>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Traditional Siddha Preparations ({filteredPreparations.length} of 46)
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPreparations.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-forest/15 bg-white p-3.5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <SiddhaMedicineLabel
                    medicineId={item.id}
                    serialNo={item.serialNo}
                    medicineNameMl={item.nameMl || ''}
                    medicineNameEn={item.name}
                    category={item.category}
                  />

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-forest/10 px-1 pt-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-forest px-1.5 py-0.5 font-mono text-[10px] font-semibold text-gold">
                          #{item.serialNo}
                        </span>
                        <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-leaf">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-muted">{item.traditionalReference}</p>
                    </div>
                    <a
                      href={FOUNDATION.whatsappUrl(
                        `Hello Academy of Alchemists Foundation, I have a general informational enquiry regarding: ${item.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-forest/20 px-3 py-1.5 text-xs font-semibold text-forest hover:bg-ivory"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Enquire
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 11 Purified Pashanam & Mineral Material Entries */}
          <div className="pt-6">
            <h2 className="font-serif text-2xl font-semibold text-forest">
              Purified Pashanam & Mineral Material References ({PURIFIED_PASHANAM_ENTRIES.length} Entries)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {CATALOGUE_NOTICE.regulatoryNote}
            </p>
            <p className="mt-1 text-[11px] italic text-amber-800">
              * Note on entry #09 (Thalagam / Aritharam Purified*): Asterisk preserved from source
              list; footnote clarification pending client verification.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PURIFIED_PASHANAM_ENTRIES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-forest/15 bg-ivory/60 p-5"
                >
                  <div className="flex items-center justify-between text-xs text-leaf">
                    <span className="font-semibold uppercase">{item.classification}</span>
                    <span className="font-mono">#{item.serialNo}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-forest">{item.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.safetyNote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
