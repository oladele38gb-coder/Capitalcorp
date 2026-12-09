/**
 * Site content. Facts are taken from the current capitalcorplimited.com
 * (About, Sectors, Contact pages), with typos corrected.
 * Anything marked TODO(client) still needs confirmation from Capital Corp.
 */

export const company = {
  name: "Capital Corp",
  legalName: "Capital Corp Limited",
  tagline: "Investing across sectors",
  email: "enquiries@capitalcorplimited.com",
  phone: "+234 708 642 9380",
  phoneHref: "tel:+2347086429380",
  address: {
    line1: "6 Babatunde Jose Street",
    line2: "Off Adetokunbo Ademola Street",
    city: "Victoria Island, Lagos 106104",
    country: "Nigeria",
  },
  mapQuery: "6 Babatunde Jose Street, Victoria Island, Lagos",
  // TODO(client): real social profile URLs. Hidden until provided.
  socials: [] as { label: string; href: string }[],
  // TODO(client): RC number and licences (CBN etc.).
  rcNumber: null as string | null,
};

export const about = {
  intro:
    "Capital Corp is a diversified investment holding company. We identify, acquire and nurture priority businesses across financial services, technology, energy, marine and real estate.",
  philosophy:
    "Our investment philosophy is grounded in a disciplined approach to value, combined with a proactive, opportunistic mindset and a knack for identifying opportunities.",
  vision: "To be a composite investment company creating wealth for our shareholders.",
  mission:
    "To invest in the major sectors of the economy, leveraging resources and relationships to run an efficient and profitable organisation.",
  ethos: {
    lead: "Our ethos rests on a tripod:",
    pillars: ["Professionalism", "Integrity", "Excellence"],
  },
  raisonDetre:
    "To create value by taking advantage of the potential inherent in an economy of over 200 million people.",
  compass:
    "A precision instrument for finding direction to a destination. First used by Chinese navigators to cross uncharted waters, the compass reflects how we work: we read the landscape carefully to reach our investment objectives.",
  pedigree:
    "With a cumulative experience of over 100 years and deal execution in excess of ₦50bn, our team brings an invaluable edge to the benefit of our clients.",
};

// TODO(client): confirm and extend these figures (years operating, AUM, deals advised).
export const stats = [
  { value: "100+", label: "Years of combined team experience" },
  { value: "₦50bn+", label: "In deals executed by our team" },
  { value: "7", label: "Portfolio companies under management" },
  { value: "4", label: "Core sectors of the Nigerian economy" },
];

export type SectorSlug = "finance" | "technology" | "energy" | "real-estate";

export type Sector = {
  slug: SectorSlug;
  name: string;
  short: string;
  headline: string;
  summary: string;
  aim: string;
  image: string;
  imageAlt: string;
  focus: string[];
  companies: string[]; // portfolio ids
  extra?: { title: string; body: string; aim: string; focus: string[] };
};

export const sectors: Sector[] = [
  {
    slug: "finance",
    name: "Finance",
    short: "Lending, fintech and foreign exchange",
    headline: "Financial services built for a growing economy",
    summary:
      "We identify opportunities within the financial services sector, including consumer and SME lending, fintech and bureau de change operations.",
    aim: "We aim to leverage disruptive technology and evolving consumer preferences to drive growth and enhance value creation.",
    image: "/images/finance.jpg",
    imageAlt: "Lagos business district at dusk",
    focus: ["Consumer lending", "SME lending", "Fintech", "Bureau de change"],
    companies: ["fundit", "swiftbanq", "tradecorp-bdc"],
  },
  {
    slug: "technology",
    name: "Technology",
    short: "Digital transformation and e-commerce",
    headline: "Technology that opens new frontiers",
    summary:
      "We have invested in a technology company positioned for digital transformation.",
    aim: "Our aim is to deploy disruptive technology and innovation to create new frontiers in the digital and e-commerce space.",
    image: "/images/technology.jpg",
    imageAlt: "Engineers collaborating in a modern technology workspace",
    focus: ["Digital transformation", "E-commerce", "Digital platforms"],
    companies: ["myfundit"],
  },
  {
    slug: "energy",
    name: "Energy",
    short: "Oil & gas services and marine assets",
    headline: "Critical services across the energy value chain",
    summary:
      "Leveraging our expertise in the energy sector, we have investments in companies created to provide critical services and solutions to the oil and gas industry.",
    aim: "We aim to drive value creation throughout the energy value chain.",
    image: "/images/energy.jpg",
    imageAlt: "TES Marine crew at work on a vessel deck beside an offshore platform",
    focus: ["Oil & gas services", "Diving support", "Vessel charter", "Technical support"],
    companies: ["tes-marine", "tradecorp-energy"],
    extra: {
      title: "Marine",
      body: "Recognising the strategic importance of the marine sector to the oil services industry, we have invested in marine assets including vessels, boats and diving spreads.",
      aim: "We aim to unlock value in the marine sector while promoting sustainability, efficiency and environmental stewardship.",
      focus: ["Vessels & boats", "Diving spreads", "Offshore support"],
    },
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    short: "Residential property development",
    headline: "Homes that help close the housing gap",
    summary:
      "Our real estate investment strategy is the development of residential properties for sale.",
    aim: "We aim to help bridge the housing deficit in the country with our developments.",
    image: "/images/real-estate.jpg",
    imageAlt: "Contemporary residential development in Lagos",
    focus: ["Residential development", "Homes for sale", "Housing delivery"],
    companies: ["park-royale"],
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);

export type Company = {
  id: string;
  name: string;
  sector: SectorSlug;
  description: string;
  logo?: string; // path in /public; when absent a wordmark is rendered
  url?: string;
  featured: boolean; // shown on the portfolio wall
};

export const portfolio: Company[] = [
  {
    id: "tes-marine",
    name: "TES Marine & Energy Services",
    sector: "energy",
    description:
      "Offshore marine services for the oil and gas industry: time charter, diving support, and technical support.",
    logo: "/logos/tes-marine.svg",
    url: "https://tesmarine.com.ng",
    featured: true,
  },
  {
    id: "fundit",
    name: "Fundit Finance Company",
    sector: "finance",
    description: "Fast, digital access to loans and investment products for individuals and businesses.",
    logo: "/logos/fundit.svg",
    url: "https://fundit.com.ng",
    featured: true,
  },
  {
    id: "tradecorp-bdc",
    name: "Tradecorp Bureau de Change",
    sector: "finance",
    description: "Foreign exchange services for individuals and corporates.",
    featured: true,
  },
  {
    id: "swiftbanq",
    name: "Swiftbanq Credit Solutions",
    sector: "finance",
    description: "Credit solutions for consumers and small businesses.",
    logo: "/logos/swiftbanq.png",
    featured: true,
  },
  {
    id: "park-royale",
    name: "Park Royale",
    sector: "real-estate",
    description: "Residential property development for sale.",
    featured: true,
  },
  {
    id: "tradecorp-energy",
    name: "Tradecorp Energy Services",
    sector: "energy",
    description: "Services and solutions to the oil and gas industry.",
    featured: false,
  },
  {
    id: "myfundit",
    name: "myFundit Technologies",
    sector: "technology",
    description: "Technology company positioned for digital transformation.",
    logo: "/logos/myfundit-technologies.svg",
    featured: true,
  },
];

export const getCompany = (id: string) => portfolio.find((c) => c.id === id);

export const services = [
  {
    group: "Capital raising",
    items: ["Fund raising", "Project finance", "Transaction structuring"],
  },
  {
    group: "Valuation & analysis",
    items: ["Business valuation", "Financial modelling", "Due diligence"],
  },
  {
    group: "Restructuring & M&A",
    items: ["Debt restructuring", "Corporate restructuring", "Mergers & acquisitions"],
  },
  {
    group: "Markets",
    items: ["Foreign exchange arbitrage"],
  },
];

export const nav = [
  { href: "/about", label: "About" },
  { href: "/sectors", label: "Sectors" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/currency-converter", label: "Currency Converter" },
];
