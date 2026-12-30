// ─────────────────────────────────────────────────────────────
//  Edit this file to update the website. No other code changes needed.
// ─────────────────────────────────────────────────────────────
// Builds a correct image URL whether the site is hosted at the root or in a subfolder.
const img = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const CONTACT = {
  owner: 'Ranjith Acharya',
  whatsappNumber: '919008961220', // country code + number, no "+" or spaces
  phoneDisplay: '+91 90089 61220',
  deskHours: 'Mon–Sat 9AM–7PM',
};

export const HERO = {
  image: '/images/hero.jpg',
  alt: 'Futuristic cantilevered travertine and louvre residence engineered by Vision Associates',
  captionLeft: 'VISION ASSOCIATES // CANTILEVERED TRAVERTINE & SOLAR LOUVRE RESIDENCE',
  captionRight: '4,120 SQ.FT • NET-ZERO READY',
  stats: [
    { value: '42+', label: 'Homes Delivered' },
    { value: 'IS-456', label: 'Seismic Compliance' },
    { value: '14 mo', label: 'Avg. Turnkey Build' },
  ],
};

// `icon` must match a key in components/icons.js
export const SERVICES = [
  {
    id: 'Construction',
    title: 'Construction',
    tag: 'VISION ASSOCIATES • TURNKEY RCC STRUCTURES',
    icon: 'construction',
    featured: true,
    text: 'End-to-end residential construction with M30-grade concrete quality checks, post-tensioned slabs for column-free spans, concealed automation conduits, and thermal envelope insulation.',
    footnote: '10-Year Structural Warranty',
  },
  {
    id: 'Interior Designing',
    title: 'Interior Designing',
    tag: 'AIRA INTERIOR AND CONTRACTORS • KOTESHWARA',
    icon: 'interior',
    featured: true,
    text: 'Turnkey interior designing contracts by Aira Interior and Contractors, Koteshwara—featuring acoustic coffered ceilings, fluted stone joinery, modular kitchens, and smart climate lighting.',
    footnote: 'Aira Interior • 3D BIM + Millwork',
  },
  {
    id: 'Consulting',
    title: 'Consulting',
    tag: 'STRUCTURAL & SEISMIC ADVISORY',
    icon: 'consulting',
    text: 'Soil-bearing evaluation, structural drawing peer review, column-grid optimization, and independent site quality audits.',
    footnote: 'Site & Plan Review',
  },
  {
    id: 'Valuation',
    title: 'Valuation',
    tag: 'CERTIFIED ASSET APPRAISAL',
    icon: 'valuation',
    text: 'Registered engineer valuation reports for residential plots, completed villas, mortgage financing, and capital-gains assessment.',
    footnote: 'Bank & Legal Ready',
  },
  {
    id: 'Estimation',
    title: 'Estimation',
    tag: 'BOQ & COST FORECASTING',
    icon: 'estimation',
    text: 'Line-item Bill of Quantities covering reinforcement steel, concrete volume, finishing materials, and milestone payment schedules.',
    footnote: 'Zero-Surprise Budgets',
  },
];

// Options in the enquiry dropdown. `value` must match a SERVICES id.
export const SERVICE_OPTIONS = [
  { value: 'Construction', label: 'Construction (Turnkey Home)' },
  { value: 'Consulting', label: 'Engineering Consulting' },
  { value: 'Valuation', label: 'Property Valuation' },
  { value: 'Estimation', label: 'BOQ & Cost Estimation' },
  { value: 'Interior Designing', label: 'Interior Designing — Aira Interior & Contractors' },
];

// Add a new completed house by copying one block and dropping its photo in /public/images.
export const PROJECTS = [
  {
    code: 'PRJ-2025-04 • KOTESHWARA',
    title: 'Koteshwara Curved-Portico Villa',
    shortTitle: 'Curved-Portico Villa',
    listMeta: 'Koteshwara • Turnkey Build',
    image: '/images/project-1.jpg',
    summary: 'Two-story contemporary residence featuring a vaulted cantilevered portico, slate-grey stone cladding, toughened glass balcony railing, and interlocked courtyard paving.',
    plot: '40 × 60 ft',
    area: '3,420 sq.ft',
    structure: 'Curved RCC',
    duration: '12 Months',
    notes: 'Turnkey construction and exterior elevation by Vision Associates, Koteshwara. Engineered with a curved RCC carport shell, up-down architectural facade sconces, and stone-clad structural piers.',
  },
  {
    code: 'PRJ-2025-02 • KUNDAPURA',
    title: 'Jali-Screen Modern Residence',
    shortTitle: 'Jali-Screen Residence',
    listMeta: 'Kundapura • Construction + Interiors',
    image: '/images/project-2.jpg',
    summary: 'Flat-roof minimalist home with a full-height geometric laser-cut jali screen, recessed stone-clad sit-out, and cantilevered flat carport.',
    plot: '35 × 55 ft',
    area: '2,980 sq.ft',
    structure: 'Flat-Slab RCC',
    duration: '11 Months',
    notes: 'Features a double-height stairwell ventilated through a custom CNC jali screen, teakwood fenestration, and seamless granite-finish courtyard paving.',
  },
  {
    code: 'PRJ-2024-11 • KOTESHWARA',
    title: 'Vaulted Portico Wing',
    shortTitle: 'Vaulted Portico Wing',
    listMeta: 'Koteshwara • Side Elevation',
    image: '/images/project-3.jpg',
    summary: 'Side-perspective view showcasing the pitched shingle-accented portico roof, split-level terrace slabs, and landscaped perimeter lawn.',
    plot: '40 × 60 ft',
    area: '3,420 sq.ft',
    structure: 'Composite RCC',
    duration: '12 Months',
    notes: 'Designed for coastal Karnataka monsoon drainage with sloped overhang slabs, concealed rainwater downspouts, and weather-shield exterior coatings.',
  },
  {
    code: 'PRJ-2024-07 • KUNDAPURA',
    title: 'Glass-Balcony Courtyard Villa',
    shortTitle: 'Glass-Balcony Villa',
    listMeta: 'Kundapura • Corner Elevation',
    image: '/images/project-4.jpg',
    summary: 'Corner-elevation residence highlighting the cantilevered upper glass balcony, ochre-framed double-height window bay, and vertical stone cladding.',
    plot: '38 × 55 ft',
    area: '3,150 sq.ft',
    structure: 'Framed RCC',
    duration: '11 Months',
    notes: 'Includes full structural engineering, itemized BOQ estimation, and bespoke interior lighting with toughened laminated glass balustrades.',
  },
];
