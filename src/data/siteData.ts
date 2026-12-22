export type ServiceCategory = 'all' | 'plumbing' | 'sanitaryware' | 'drainage';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  scope: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  location: string;
  timeline: string;
  metric: string;
  summary: string;
  challenge: string;
  solution: string;
  materials: string[];
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  diagramLabel?: string;
  diagramSpecs?: { label: string; value: string }[];
}

export interface ProcessStep {
  index: string;
  title: string;
  duration: string;
  description: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_sanitary_suite_1797823244260.jpg',
  alt: 'Modern minimalist bathroom fitted with brushed steel wall-mounted mixer, rainfall shower, and wall-hung sanitaryware',
};

export const SAI_BABA_PORTRAIT = {
  src: '/src/assets/images/sai_baba_portrait_1797824208212.jpg',
  alt: 'Reverent portrait of Shirdi Sai Baba seated calmly in white attire',
};

export const HIGHLIGHTS = [
  { value: '15+ Years', label: 'Field experience across homes & sites' },
  { value: '24–48 hr', label: 'On-site inspection & estimate turnaround' },
  { value: '100% Tested', label: 'Hydrostatic pressure check before sealing' },
  { value: 'Full Scope', label: 'New builds, renovations & urgent repairs' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'concealed-piping',
    index: '01',
    title: 'Concealed Piping & Rough-In',
    category: 'plumbing',
    categoryLabel: 'Plumbing',
    scope: 'Residential · Commercial',
    summary:
      'Complete hot and cold water supply layouts using CPVC, PPR, and copper lines with balanced pressure zoning and shut-off manifolds.',
    highlights: [
      'Hot and cold line routing with thermal insulation',
      'Pressure testing at 10 bar prior to wall plastering',
      'Independent bathroom isolation valves for easy maintenance',
    ],
    image: '/src/assets/images/service_concealed_piping_1797823242916.jpg',
    imageAlt: 'Neatly aligned brass manifold with insulated CPVC and copper plumbing lines mounted on a masonry wall',
    featured: true,
  },
  {
    id: 'sanitaryware-installation',
    index: '02',
    title: 'Sanitaryware & Fixture Fitting',
    category: 'sanitaryware',
    categoryLabel: 'Sanitaryware',
    scope: 'Homes · Offices · Showrooms',
    summary:
      'Precision alignment and watertight sealing for wall-hung toilets, concealed cisterns, countertop basins, diverters, and thermostatic mixers.',
    highlights: [
      'Wall-hung WC frames and concealed flush tank setup',
      'Single-lever mixers, rainfall showers, and glass partition prep',
      'Silicone perimeter sealing and flow-rate calibration',
    ],
    image: '/src/assets/images/service_sanitary_fixtures_1797823244775.jpg',
    imageAlt: 'Contemporary white wall-hung ceramic basin with brushed steel single-lever mixer faucet and running clear water',
    featured: true,
  },
  {
    id: 'bathroom-renovation',
    index: '03',
    title: 'Full Bathroom Remodeling',
    category: 'sanitaryware',
    categoryLabel: 'Sanitaryware',
    scope: 'Turnkey Upgrade',
    summary:
      'End-to-end wet-area upgrades including dismantling old lines, floor slope correction, waterproofing coats, fixture swaps, and final testing.',
    highlights: [
      'Old galvanized pipe replacement with modern CPVC/UPVC',
      'Dedicated wet and dry zone drainage gradient planning',
    ],
  },
  {
    id: 'water-tanks-pumps',
    index: '04',
    title: 'Storage Tanks & Booster Pumps',
    category: 'plumbing',
    categoryLabel: 'Plumbing',
    scope: 'Apartments · Villas',
    summary:
      'Overhead and underground tank connections, automatic float valves, pressure booster pumps, and solar or heat-pump hot water integration.',
    highlights: [
      'Non-return valves and overflow line routing',
      'Low-pressure top-floor booster system setup',
    ],
  },
  {
    id: 'drainage-swr',
    index: '05',
    title: 'SWR Drainage & Soil Lines',
    category: 'drainage',
    categoryLabel: 'Drainage & Repair',
    scope: 'Multi-Storey · Plots',
    summary:
      'Odor-free soil, waste, and rainwater drainage stacks engineered with proper venting, floor traps, inspection chambers, and backflow guards.',
    highlights: [
      'Multi-floor UPVC SWR vertical stack installation',
      'Anti-odor traps and rooftop rainwater harvesting tie-ins',
    ],
  },
  {
    id: 'leak-detection-repair',
    index: '06',
    title: 'Leak Tracing & Repair Work',
    category: 'drainage',
    categoryLabel: 'Drainage & Repair',
    scope: 'Same-Day Assessment',
    summary:
      'Targeted diagnostics and permanent repairs for wall seepage, dripping concealed valves, blocked kitchen or floor drains, and faulty flush mechanisms.',
    highlights: [
      'Minimal-cut repair approach protecting finished tiles',
      'Concealed cistern gasket and cartridge servicing',
    ],
  },
  {
    id: 'commercial-plumbing',
    index: '07',
    title: 'Commercial & Office Restrooms',
    category: 'plumbing',
    categoryLabel: 'Plumbing',
    scope: 'Retail · Clinics · Offices',
    summary:
      'High-usage washroom fit-outs built for continuous daily traffic, including sensor faucets, concealed urinal flushers, and centralized drainage headers.',
    highlights: [
      'Sensor-operated taps and water-saving aerators',
      'Scheduled off-hour execution to minimize disruption',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'greenview-villa',
    title: 'Greenview Residence Bathrooms',
    type: 'Residential Sanitary Fit-Out',
    location: 'Private Villa',
    timeline: 'Completed in 3 Weeks',
    metric: '5 Full Bathrooms · 0 Post-Handover Leaks',
    summary:
      'Complete concealed plumbing rough-in, pressure-balanced hot water loop, and wall-hung sanitaryware installation across three floors.',
    challenge:
      'Upper-floor showers experienced uneven pressure whenever lower-floor outlets ran simultaneously, and floor traps needed clean slopes inside thin slab depths.',
    solution:
      'Installed a dedicated ring-main supply header with individual bathroom isolation valves, upgraded to insulated CPVC hot-water lines, and recessed frameless linear shower drains.',
    materials: ['Schedule 40 & 80 CPVC', 'Concealed Cistern Frames', 'Stainless Linear Drains', 'Thermostatic Mixers'],
    deliverables: [
      'Concealed hot/cold line layout and 10 bar hydrostatic test',
      'Installation of 5 wall-hung WCs, dual vanity basins, and rain showers',
      'Dedicated overhead tank manifold and booster pump connection',
    ],
    image: '/src/assets/images/project_villa_bath_1797823243059.jpg',
    imageAlt: 'Finished modern residential bathroom with frameless glass shower, wall-mounted toilet, and dual ceramic vanity basins',
  },
  {
    id: 'meridian-office-floor',
    title: 'Meridian Workspace Restrooms',
    type: 'Commercial Restroom Build',
    location: 'Corporate Office Floor',
    timeline: 'Completed in 4 Weeks',
    metric: '18 Fixture Points · 35% Water Savings',
    summary:
      'High-traffic male, female, and pantry plumbing lines fitted with touchless sensor faucets, low-flow flush valves, and accessible wash stations.',
    challenge:
      'Work had to finish inside an active commercial building without interrupting adjacent floor water supply or exceeding night-shift acoustic limits.',
    solution:
      'Isolated floor risers using new ball-valve headers, prefabricated vertical waste assemblies off-site, and fitted metered aerators across all undermount basins.',
    materials: ['UPVC SWR Heavy-Duty Stacks', 'Sensor Chrome Faucets', 'Low-Flow Aerators', 'Braided SS Connectors'],
    deliverables: [
      'Continuous 10-basin counter supply and drainage manifold',
      'Concealed urinal flush valve calibration and odor-trap venting',
      'Pantry RO line routing and floor trap grease interceptors',
    ],
    image: '/src/assets/images/project_commercial_restroom_1797823244303.jpg',
    imageAlt: 'Modern commercial restroom corridor with row of ceramic undermount basins, sensor faucets, and backlit mirrors',
  },
  {
    id: 'shanti-apartments-repipe',
    title: 'Shanti Residency Shaft Re-Piping',
    type: 'Residential Society Retrofit',
    location: '4-Storey Apartment Block',
    timeline: 'Completed in 18 Days',
    metric: '16 Apartments · 12 Bar Line Tested',
    summary:
      'Replaced corroded external iron risers and cracked drainage stacks across four vertical shafts with UV-stabilized CPVC and silent SWR piping.',
    challenge:
      'Recurring dampness along bedroom walls and low water pressure on top-floor units required full shaft replacement while keeping households supplied daily.',
    solution:
      'Sequenced work one vertical shaft at a time with temporary bypass lines, installed labeled apartment shut-off valves, and pressure-tested each riser before re-cladding.',
    materials: ['UV-Stabilized CPVC Risers', 'Rubber-Ring SWR Pipes', 'Brass Gate Valves', 'GI Clamps & Rubber Cushions'],
    deliverables: [
      'Full dismantling and disposal of rusted vertical supply shafts',
      'New terrace header loop with balanced down-take pipes per floor',
      'Leak-checked chamber reconnections and waterproof collar sealing',
    ],
    diagramLabel: 'Vertical Riser & Manifold Retrofit',
    diagramSpecs: [
      { label: 'Floors Covered', value: 'G + 4 Levels' },
      { label: 'Total Units', value: '16 Apartments' },
      { label: 'Test Pressure', value: '12 Bar / 24 hr' },
      { label: 'Primary Lines', value: 'CPVC + SWR' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Site Inspection',
    duration: 'Day 1',
    description:
      'We inspect water pressure, existing pipe routes, floor slopes, and fixture positions in person before quoting any work.',
  },
  {
    index: '02',
    title: 'Itemized Estimate',
    duration: '24–48 hrs',
    description:
      'You receive a clear breakdown separating labor, pipe specs, sanitary fittings, and timeline so there are no surprise charges.',
  },
  {
    index: '03',
    title: 'Execution & Testing',
    duration: 'On Schedule',
    description:
      'Our technicians install every line level and plumb, followed by pressure testing on concealed joints prior to tiling or plastering.',
  },
  {
    index: '04',
    title: 'Handover & Support',
    duration: 'Final Check',
    description:
      'We test flush rates, mixer temperature balance, drainage flow, and show you where every shut-off valve is located.',
  },
];

export const MATERIAL_STANDARDS = [
  {
    title: 'Piping Systems',
    detail: 'CPVC (hot & cold), UPVC (cold supply), PPR (high-temp loops), and rubber-ring SWR drainage stacks.',
  },
  {
    title: 'Sanitary Fixtures',
    detail: 'Wall-hung closets, concealed cistern frames, sensor faucets, thermostatic diverters, and vanity basins.',
  },
  {
    title: 'Sealing & Slopes',
    detail: 'Anti-fungal neutral silicone joints, proper trap water seals, and 1:50 wet-floor drainage gradient checks.',
  },
  {
    title: 'Quality Verification',
    detail: 'Manometer pressure holds before masonry closure plus full flow verification across simultaneous outlets.',
  },
];

export const CONTACT_DETAILS = {
  owner: 'Suresh Mahunta',
  managedBy: 'Soumyajit Mahunta',
  phones: [
    { display: '+91 97418 72240', href: 'tel:+919741872240' },
    { display: '+91 78048 06092', href: 'tel:+917804806092' },
  ],
  email: 'saienterprises.plumbing@gmail.com',
  emailHref: 'mailto:saienterprises.plumbing@gmail.com',
  address: '#84, 1st Main Road, Krishnayanapalya, Bangalore 560038',
  hours: 'Mon – Sat, 8:00 AM – 8:00 PM',
  serviceArea: 'Bangalore, Bhubaneswar, Delhi, Hyderabad, Pune & Andhra Pradesh',
  emergencyNote: 'Urgent leak visits available during working hours and by prior call on Sundays.',
};

export const SERVICE_REGIONS = [
  'Bangalore',
  'Bhubaneswar',
  'Delhi',
  'Hyderabad',
  'Pune',
  'Andhra Pradesh',
];
