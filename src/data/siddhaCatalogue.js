/**
 * Traditional Siddha Preparations Catalogue (46 Entries)
 * & Purified Pashanam / Mineral Materials (11 Entries)
 *
 * Strictly informational & educational reference.
 * No medical benefits, ingredients, dosage, pricing, or regulatory claims are added.
 */

export const CATALOGUE_NOTICE = {
  informationalOnly:
    'IMPORTANT: This page is not medical advice, a prescription or a recommendation to use any product.',
  regulatoryNote:
    'Purified Pashanam and other mineral materials are listed separately from finished preparations. Their identity, composition, classification, testing, storage, handling and permitted supply conditions must be verified by the responsible manufacturer or licence-holder.',
  sourcePendingNote:
    'Malayalam transliterations are pending client verification; verified original English preparation names are displayed until approved.',
};

export const SIDDHA_CATEGORIES = [
  'All Categories',
  'Chooranam',
  'Kudineer / Kashayam',
  'Lehyam / Rasayanam',
  'Thailam',
  'Parpam / Chendooram',
  'Other Traditional Forms',
];

const RAW_PREPARATIONS = [
  ['Agasthiar Massage Oil', 'Thailam'],
  ['Annabhedi Sendooram', 'Parpam / Chendooram'],
  ['Aya Chendooram', 'Parpam / Chendooram'],
  ['Arumukha Sudar Thailam (Block Oil)', 'Thailam'],
  ['Dry Ginger Processed', 'Other Traditional Forms'],
  ['Gandhaka Milaku Parpam', 'Parpam / Chendooram'],
  ['Gouri Chintarmani Sendooram', 'Parpam / Chendooram'],
  ['Idivallathi Melugu', 'Other Traditional Forms'],
  ['Jalashamaka Karpam', 'Other Traditional Forms'],
  ['Jalashamaka Choornam', 'Chooranam'],
  ['Kalanchaka Thailam', 'Thailam'],
  ['Kamakala Rasa Melugu', 'Other Traditional Forms'],
  ['Kamba Vatha Thailam', 'Thailam'],
  ['Kannoli Thailam', 'Thailam'],
  ['Karisalai Neyyu', 'Other Traditional Forms'],
  ['Karisalai Thailam', 'Thailam'],
  ['Kesa Siddhi', 'Other Traditional Forms'],
  ['Malliyathi Choornam', 'Chooranam'],
  ['Milaku Gandhaka Parpam', 'Parpam / Chendooram'],
  ['Nadukku Milakai Thailam', 'Thailam'],
  ['Navamoola Thylam', 'Thailam'],
  ['Nava Moolakkalimbu', 'Other Traditional Forms'],
  ['Nava Pashana Kettu', 'Other Traditional Forms'],
  ['Nava Pashana Mani', 'Other Traditional Forms'],
  ['Nava Pashana Sendooram', 'Parpam / Chendooram'],
  ['Nava Peenasa Thailam', 'Thailam'],
  ['Navatha Choornam', 'Chooranam'],
  ['Padikara Karuppu', 'Other Traditional Forms'],
  ['Pakka Vatha Thailam', 'Thailam'],
  ['Pavizha Bhashmam', 'Parpam / Chendooram'],
  ['Poora Mathirai', 'Other Traditional Forms'],
  ['Poora Melugu', 'Other Traditional Forms'],
  ['Rasa Gandhi Melugu', 'Other Traditional Forms'],
  ['Rasa Mani', 'Other Traditional Forms'],
  ['Rasa Melugu', 'Other Traditional Forms'],
  ['Sravana Thailam', 'Thailam'],
  ['Thanga Uram', 'Other Traditional Forms'],
  ['Thiri Moorthy Tab', 'Other Traditional Forms'],
  ['Thurishu Chunnam', 'Other Traditional Forms'],
  ['Vajeekarana Lehyam', 'Lehyam / Rasayanam'],
  ['Vajeekarana Choornam', 'Chooranam'],
  ['Valai Thailam', 'Thailam'],
  ['Vatha Narayana Thailam', 'Thailam'],
  ['Vellai Melugu', 'Other Traditional Forms'],
  ['Vellai Padana Pathangam', 'Other Traditional Forms'],
  ['Vethantha Thailam', 'Thailam'],
];

export const SIDDHA_PREPARATIONS = RAW_PREPARATIONS.map(([name, category], i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `siddha-${num}`,
    serialNo: num,
    entryType: 'traditional_preparation',
    name,
    nameEn: name,
    nameMl: '', // Verified Malayalam name to be populated once approved by client
    category,
    displayOrder: i + 1,
    isPublished: true,
    traditionalReference: 'Classical Siddha Heritage — Informational Entry',
  };
});

const RAW_PASHANAM = [
  'Gandhakam Purified',
  'Gouri Pashanam Purified',
  'Jathi Lingam / Chayilyam Purified',
  'Mrithar Shinki Purified',
  'Pooram Purified',
  'Rasam Purified',
  'Rasa Senduram Purified',
  'Sikappu Purified',
  'Thalagam / Aritharam Purified*',
  'Veeram Purified',
  'Vellai Pashanam Purified',
];

export const PURIFIED_PASHANAM_ENTRIES = RAW_PASHANAM.map((name, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `pashanam-${num}`,
    serialNo: num,
    entryType: 'purified_mineral_material',
    name,
    nameEn: name,
    nameMl: '',
    classification: 'Informational Mineral-Material Reference',
    displayOrder: i + 1,
    isPublished: true,
    safetyNote:
      'Listed separately from finished preparations. Identity, composition, classification, testing, storage, handling and permitted supply conditions must be verified by the responsible manufacturer or licence-holder.',
  };
});
