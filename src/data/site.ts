export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  if (path === '/') return `${BASE}/`;
  return `${BASE}${path}`;
}

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export interface VerticalItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  details: string;
  capabilities: string[];
  image?: string;
  icon: string;
  featured?: boolean;
}

export interface PillarItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface InsightArticle {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  takeaways: string[];
}

export const SITE = {
  name: 'serverpark.',
  tagline: 'Global Technology. Indian Scale.',
  category: 'Data Centre Infrastructure & Technology Enablement',
  corePositioning:
    "Connecting global infrastructure capabilities with India's digital growth.",
  brandPromise: 'Global access. Local execution. Scalable infrastructure.',
  longTermAmbition:
    "Building the technology and supply chain ecosystem behind India's digital infrastructure future.",
  email: 'partnerships@serverpark.in',
  location: 'Mumbai · Bengaluru · Hyderabad · Delhi NCR',
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Solutions',
    href: withBase('/solutions'),
    description: 'Cooling, power, compute, components and modular systems',
  },
  {
    label: 'For Data Centres',
    href: withBase('/data-centres'),
    description: 'Technology access, sourcing and procurement',
  },
  {
    label: 'For Global Partners',
    href: withBase('/global-partners'),
    description: 'India market entry, distribution and localization',
  },
  {
    label: 'About',
    href: withBase('/about'),
    description: 'Vision, capabilities and partnership ecosystem',
  },
  {
    label: 'Insights',
    href: withBase('/insights'),
    description: 'Infrastructure trends, technology and market intelligence',
  },
];

export const DATA_CENTRE_JOURNEY = {
  label: 'For Data Centre Developers & Operators',
  headline: 'World-class infrastructure. Without borders.',
  summary:
    'Access global technologies, specialized components and infrastructure solutions through a single strategic partner in India.',
  image: withBase('/images/audience-operators.jpg'),
  href: withBase('/data-centres'),
  cta: 'Explore Operator Solutions',
  capabilities: [
    'Global technology sourcing',
    'Competitive procurement',
    'Supply chain optimization',
    'Local technical coordination',
    'Technology discovery and evaluation',
  ],
};

export const PARTNER_JOURNEY = {
  label: 'For Global Manufacturers & Technology Partners',
  headline: "Your gateway to India's data centre market.",
  summary:
    'Enter, establish and scale your business in India without having to build an entire local commercial and operational ecosystem from scratch.',
  image: withBase('/images/audience-partners.jpg'),
  href: withBase('/global-partners'),
  cta: 'Explore Partner Programs',
  capabilities: [
    'Market entry and expansion',
    'Customer acquisition',
    'Sales and distribution',
    'Local representation',
    'Localization and assembly opportunities',
  ],
};

export const VERTICALS: VerticalItem[] = [
  {
    id: 'cooling',
    code: '01',
    title: 'Cooling & Thermal Management',
    summary:
      'Liquid cooling, immersion cooling, CDUs, heat exchangers and thermal management components.',
    details:
      'As AI and high-density GPU clusters push rack power densities past 50 kW and 100 kW, conventional air cooling reaches physical limits. We connect Indian operators with proven global thermal architectures engineered for tropical ambient conditions.',
    capabilities: [
      'Direct-to-chip liquid cooling & CDUs',
      'Single-phase and two-phase immersion systems',
      'Rear-door heat exchangers (RDHx)',
      'High-efficiency adiabatic & free-cooling chillers',
    ],
    image: withBase('/images/vertical-cooling.jpg'),
    icon: 'ph:thermometer-cold',
    featured: true,
  },
  {
    id: 'power',
    code: '02',
    title: 'Power & Energy Infrastructure',
    summary:
      'Power distribution, UPS, busways, energy storage and power management.',
    details:
      'Reliable, high-efficiency electrical chains are foundational to hyperscale uptime. We enable access to high-density power distribution, modular UPS topologies, and grid-interactive energy storage tailored to Indian grid conditions.',
    capabilities: [
      'Overhead & rack-level busway systems',
      'High-efficiency modular UPS architectures',
      'Medium-voltage switchgear & transformers',
      'Battery energy storage (BESS) & microgrid controls',
    ],
    image: withBase('/images/vertical-power.jpg'),
    icon: 'ph:lightning',
    featured: true,
  },
  {
    id: 'compute',
    code: '03',
    title: 'Racks & Compute Infrastructure',
    summary:
      'High-density racks, enclosures, containment systems and AI-ready infrastructure.',
    details:
      'Physical compute environments designed for heavy liquid-cooled AI racks, high-weight floor loading, precision airflow containment, and rapid structured deployment at hyperscale.',
    capabilities: [
      'High-load AI server cabinets & seismic frames',
      'Hot and cold aisle containment architectures',
      'High-density vertical rack PDUs',
      'Structured fiber & power raceway systems',
    ],
    image: withBase('/images/vertical-compute.jpg'),
    icon: 'ph:hard-drives',
    featured: true,
  },
  {
    id: 'components',
    code: '04',
    title: 'Specialized Components',
    summary:
      'Connectors, manifolds, valves, sensors, pumps and specialized engineering components.',
    details:
      'Mission-critical sub-assemblies that determine reliability in high-density environments. We source precision-engineered components directly from global tier-one specialists with full traceability.',
    capabilities: [
      'Dripless quick-disconnect (QD) couplings',
      'Stainless-steel rack & row manifolds',
      'Precision flow, leak & thermal sensors',
      'Redundant coolant pumps & control valves',
    ],
    image: withBase('/images/vertical-components.jpg'),
    icon: 'ph:cpu',
  },
  {
    id: 'modular',
    code: '05',
    title: 'Modular Infrastructure',
    summary:
      'Prefabricated systems, modular data centres and scalable infrastructure solutions.',
    details:
      'Factory-integrated, pre-tested infrastructure modules that compress deployment timelines across edge sites, enterprise campuses, and phased hyperscale expansions.',
    capabilities: [
      'Prefabricated power & cooling skids',
      'Containerized AI & edge compute modules',
      'Rapid-deployment mechanical plants',
      'Standardized repeatable campus blocks',
    ],
    image: withBase('/images/vertical-modular.jpg'),
    icon: 'ph:cube',
    featured: true,
  },
  {
    id: 'intelligent',
    code: '06',
    title: 'Intelligent Infrastructure',
    summary:
      'DCIM, monitoring, automation, energy optimization and infrastructure intelligence.',
    details:
      'Software and instrumentation layers that unify power, cooling, and rack telemetry, enabling predictive maintenance, PUE optimization, and automated capacity management.',
    capabilities: [
      'Data Centre Infrastructure Management (DCIM)',
      'Real-time thermal & power telemetry',
      'Automated BMS / EPMS integration',
      'AI-assisted energy & PUE optimization',
    ],
    image: withBase('/images/vertical-intelligent.jpg'),
    icon: 'ph:chart-line-up',
  },
];

export const BUSINESS_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Global Technology Access',
    summary:
      'Bring specialized and emerging infrastructure technologies to India.',
    detail:
      'Direct technical pathways to proven international engineering leaders across thermal, power, compute, and modular infrastructure.',
  },
  {
    number: '02',
    title: 'Market Enablement',
    summary:
      'Help international manufacturers establish and grow their Indian business.',
    detail:
      'Local business development, operator engagement, technical pre-sales, and commercial expansion without building an Indian entity from scratch.',
  },
  {
    number: '03',
    title: 'Supply Chain Integration',
    summary:
      'Simplify procurement, distribution and commercial coordination.',
    detail:
      'Single-point commercial execution bridging global factory lead times, compliance standards, and project delivery schedules in India.',
  },
  {
    number: '04',
    title: 'Strategic Localization',
    summary:
      'Enable local assembly and value addition where economics, regulations or customer requirements justify it.',
    detail:
      'Long-term commitment to India through supply chain resilience, shorter lead times, and commercially competitive local assembly partnerships.',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'liquid-cooling-readiness-indian-hyperscale',
    category: 'Thermal Infrastructure',
    date: 'Q4 2026',
    readTime: '5 min read',
    title: 'Preparing Indian Data Centres for 100 kW+ AI Rack Densities',
    excerpt:
      'Why ambient climate conditions in Mumbai, Chennai, and Hyderabad require tailored CDU and heat-rejection architectures for next-generation liquid cooling.',
    body: [
      'India is entering an unprecedented buildout cycle driven by sovereign AI clusters, cloud region expansions, and enterprise digital transformation. As rack power densities move from 15 kW toward 60 kW to 120 kW, traditional air-cooled whitespace encounters fundamental thermodynamic and floor-space constraints.',
      'Direct-to-chip liquid cooling and rear-door heat exchangers allow operators to capture 70% to 85% of server heat directly into a closed water loop. In high-ambient Indian metros, higher supply water temperatures enabled by liquid cooling significantly expand free-cooling hours and reduce mechanical chiller load.',
      'Successful deployment, however, depends on more than selecting a Coolant Distribution Unit (CDU). Operators must coordinate manifold standards, dripless quick-disconnect couplings, water chemistry filtration, and local commissioning expertise from the earliest design stage.',
    ],
    takeaways: [
      'Higher facility water temperatures unlock major PUE improvements in warm Indian climates.',
      'Standardizing quick-disconnect couplings and rack manifolds reduces multi-vendor integration risk.',
      'Early coordination between global OEM engineers and local MEP contractors prevents commissioning delays.',
    ],
  },
  {
    slug: 'strategic-localization-global-oems-india',
    category: 'Market Strategy',
    date: 'Q4 2026',
    readTime: '4 min read',
    title: 'Strategic Localization: How Global OEMs Win in India Without Over-Extending',
    excerpt:
      'A phased approach to market entry, commercial representation, and local assembly that matches capital commitment to real Indian demand.',
    body: [
      'International data centre equipment manufacturers recognize India as one of the fastest-growing infrastructure markets globally. Yet entering directly with wholly owned subsidiaries, local factories, and regional sales teams carries heavy upfront capital risk and long regulatory timelines.',
      'Conversely, relying solely on transactional importers limits technical positioning, leaves operators without lifecycle support, and erodes margin competitiveness on large hyperscale tenders.',
      'Strategic localization bridges this gap: starting with structured commercial representation and technical pre-sales, maturing into integrated supply chain coordination, and selectively moving into local assembly and value addition where project volume, lead times, and regulatory frameworks justify it.',
    ],
    takeaways: [
      'Phased market entry aligns capital deployment with contracted Indian operator demand.',
      'Local technical representation is decisive during hyperscale design-in and specification phases.',
      'Selective local assembly improves lead times, compliance alignment, and long-term customer confidence.',
    ],
  },
  {
    slug: 'modular-power-skids-compressing-deployment-timelines',
    category: 'Power & Modular',
    date: 'Q3 2026',
    readTime: '4 min read',
    title: 'Prefabricated Power & Cooling Skids for Rapid Campus Scaling',
    excerpt:
      'How factory-tested modular blocks reduce on-site construction bottlenecks and bring predictable quality to phased megawatt rollouts.',
    body: [
      'Speed to market has become the defining metric for Indian colocation and hyperscale developers. Skilled MEP labour shortages, monsoon construction windows, and multi-vendor site coordination frequently push conventional stick-built timelines past initial targets.',
      'Prefabricated electrical rooms, modular UPS skids, and containerized chiller plants shift critical integration work from the job site to controlled factory environments. Each block arrives pre-wired, factory witness-tested, and ready for crane placement.',
      'By pairing global modular engineering designs with structured local site coordination, developers can align capital expenditure directly with tenant ramp schedules while maintaining consistent international quality benchmarks.',
    ],
    takeaways: [
      'Factory witness testing eliminates major on-site commissioning defects before equipment ships.',
      'Phased modular blocks align power and cooling CapEx directly with actual IT load uptake.',
      'Standardized repeatable architectures simplify multi-city expansion across India.',
    ],
  },
];
