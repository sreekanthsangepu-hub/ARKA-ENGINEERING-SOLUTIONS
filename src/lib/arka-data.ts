export const ARKA_BRAND = {
  name: 'Arka Engineering Solutions',
  legalName: 'ARKA ENGINEERING SOLUTIONS LLP',
  shortName: 'ARKA',
  headline: 'Plastic Product Design & Development',
  subHeadline: 'From Concept to Manufacturing',
  leadershipRole: 'Engineering & Product Development Desk',
  email: 'info@arkaengineeringsolutions.com',
  phoneDisplay: '+91 9030752525',
  phoneE164: '+919030752525',
  indiaPhone: '+91 9030752525',
  address:
    'The District Building, 12th Floor, The District, Myscape Road, Financial District, Nanakramguda, Hyderabad, Telangana – 500032, India.',
  addressLines: [
    'The District Building',
    '12th Floor, The District',
    'Myscape Road, Financial District',
    'Nanakramguda, Hyderabad',
    'Telangana – 500032, India.',
  ],
  tagline:
    'Plastic product design and development company based in Hyderabad, India, focused on plastic component design and injection moulding design for manufacturability (DFM).',
  responseSla: 'Mutual NDA · Scope Confirmed Before Engagement',
  shiftHours: 'India (IST) · UK/EU (GMT/CET) · UAE (GST) · USA Overlap',
  engagementNote:
    'Project-specific capabilities and deliverables will be confirmed before engagement. Portfolio examples shown are clearly identified demonstration projects.',
} as const;

export type ServiceGroup =
  | 'Plastic Component Design'
  | 'Injection Moulding DFM'
  | 'Product Design & Development'
  | 'Engineering Documentation';

export interface ArkaServiceSpec {
  slug: string;
  title: string;
  group: ServiceGroup;
  shortDesc: string;
  summary: string;
  bullets: string[];
  inputs: string[];
  deliverables: string[];
  standards: string[];
  turnaround: string;
  startingAnchor: string;
  imageSrc: string;
  faqs: { q: string; a: string }[];
}

export const JOB_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Send What You Have',
    desc: 'Share CAD files, sketches, or redlined PDFs through our Mutual NDA intake.',
  },
  {
    step: '02',
    title: 'Query Sheet & Scope',
    desc: 'We list missing dimensions, resin specs, or datum ambiguities upfront before modelling.',
  },
  {
    step: '03',
    title: 'Native CAD & DFM',
    desc: 'Engineers build natively in SolidWorks or Siemens NX with practical injection moulding DFM.',
  },
  {
    step: '04',
    title: 'QA Check & Handover',
    desc: 'Structured tolerance, interference, and BOM check prior to final delivery.',
  },
] as const;

export const ARKA_SERVICES: readonly ArkaServiceSpec[] = [
  {
    slug: 'plastic-component-design',
    title: 'Plastic Component Design',
    group: 'Plastic Component Design',
    shortDesc:
      '3D modelling of plastic components, enclosure & housing design, and wall thickness, rib, boss & draft engineering.',
    summary:
      'Practical 3D CAD modelling and component development for injection-moulded plastic parts, enclosures, and housings—engineered in SolidWorks and Siemens NX for manufacturability.',
    bullets: [
      '3D modelling of plastic components',
      'Component development and design modifications',
      'Wall thickness, ribs, bosses and draft considerations',
      'Plastic enclosure and housing design',
    ],
    inputs: [
      'Concept sketches or industrial design surfaces',
      'PCB / internal assembly keep-out zones',
      'Target polymer & tooling constraints',
    ],
    deliverables: [
      'Native SolidWorks / Siemens NX 3D CAD models',
      'Rib, boss & uniform wall-thickness geometry',
      'STEP / IGES exchange files for tooling review',
    ],
    standards: ['ISO 20457 Plastic Mouldings', 'ASME Y14.5', 'ISO GPS'],
    turnaround: 'Confirmed Per Project Scope',
    startingAnchor: 'Project-Based or Dedicated Resource',
    imageSrc: '/images/cnc-prototype-part.jpg',
    faqs: [
      {
        q: 'Which CAD formats do you deliver?',
        a: 'Native SolidWorks (.SLDPRT / .SLDASM) or Siemens NX (.PRT) with clean, editable feature trees, alongside neutral .STEP / .IGES files.',
      },
      {
        q: 'Do you design enclosures from industrial design surfaces or sketches?',
        a: 'Yes. We convert concept surfaces or hand sketches into production-ready plastic housings with ribs, screw bosses, snap-fits, and uniform wall thickness.',
      },
    ],
  },
  {
    slug: 'injection-moulding-dfm',
    title: 'Injection Moulding DFM',
    group: 'Injection Moulding DFM',
    shortDesc:
      'Design for manufacturability reviews covering draft angles, wall thickness, rib & boss optimisation, and parting lines.',
    summary:
      'Pre-tooling injection moulding DFM reviews that identify sink-mark, warpage, undercut, and parting-line risks early—helping you reduce design iterations before committing to mould steel.',
    bullets: [
      'Design for manufacturability reviews',
      'Draft angle assessment',
      'Wall thickness evaluation',
      'Rib and boss optimisation',
      'Parting-line and tooling feasibility considerations',
    ],
    inputs: [
      'Existing 3D CAD (.SLDPRT / .PRT / .STEP)',
      'Target resin grade & surface finish',
      'Expected production volume & gating preference',
    ],
    deliverables: [
      'Actionable DFM review report',
      'Draft angle & wall-thickness evaluation notes',
      'Parting-line & tooling feasibility recommendations',
    ],
    standards: ['SPI / VDI Surface Finish', 'ISO 20457', 'Tooling DFM Guidelines'],
    turnaround: 'Confirmed Per Project Scope',
    startingAnchor: 'Paid Pilot or Fixed Scope',
    imageSrc: '/images/fea-stress-simulation.jpg',
    faqs: [
      {
        q: 'What does an Injection Moulding DFM review cover?',
        a: 'Draft angle sufficiency, uniform wall thickness, rib-to-wall ratios (sink-mark risk), boss coring, undercuts/side-actions, and parting-line feasibility.',
      },
      {
        q: 'Can you also update our 3D CAD after the DFM review?',
        a: 'Yes. We can deliver the actionable DFM report alone or implement all agreed geometry fixes directly in your SolidWorks or Siemens NX files.',
      },
    ],
  },
  {
    slug: 'product-design-development',
    title: 'Product Design & Development',
    group: 'Product Design & Development',
    shortDesc:
      'Product assembly modelling, component integration, design optimisation, and engineering changes & revisions.',
    summary:
      'End-to-end mechanical product assembly modelling, multi-component integration, and structured design iterations from concept through manufacturing release.',
    bullets: [
      'Product assembly modelling',
      'Component integration',
      'Design optimisation',
      'Engineering changes and revisions',
    ],
    inputs: [
      'Product requirements brief or reference assembly',
      'Bought-out component / fastener specs',
      'Engineering change requests (ECR / ECO)',
    ],
    deliverables: [
      'Parametric multi-part 3D assemblies',
      'Clearance, fit & interference verification',
      'Revision-controlled CAD release package',
    ],
    standards: ['ASME Y14.5', 'ISO 2768', 'Client CAD Standards'],
    turnaround: 'Confirmed Per Project Scope',
    startingAnchor: 'Project-Based or Long-Term Partnership',
    imageSrc: '/images/hero-gearbox-cad.jpg',
    faqs: [
      {
        q: 'Can you handle overflow engineering change orders (ECOs)?',
        a: 'Yes. We support existing product lines with assembly updates, component integration, interference checks, and controlled revision releases.',
      },
      {
        q: 'How are project deliverables and timelines confirmed?',
        a: 'Every project begins with a written query sheet and scope confirmation before engineering hours begin.',
      },
    ],
  },
  {
    slug: 'engineering-documentation',
    title: 'Engineering Documentation',
    group: 'Engineering Documentation',
    shortDesc:
      '2D manufacturing drawings, 3D CAD models, Bills of Materials (BOM), and design revision documentation.',
    summary:
      'Clear, manufacturing-ready 2D production drawings, synchronized Bills of Materials (BOM), and traceable revision documentation aligned with your template and drawing standards.',
    bullets: [
      '2D manufacturing drawings',
      '3D CAD models',
      'Bill of Materials (BOM)',
      'Design revision documentation',
    ],
    inputs: [
      'Approved 3D CAD parts & assemblies',
      'Client title block & drawing border template',
      'Target inspection & tolerance standard',
    ],
    deliverables: [
      '2D manufacturing drawings (PDF + native .SLDDRW / .PRT)',
      'Structured Bill of Materials (BOM)',
      'Design revision history & ECO log',
    ],
    standards: ['ASME Y14.5', 'ISO GPS / 1101', 'BS 8888'],
    turnaround: 'Confirmed Per Project Scope',
    startingAnchor: 'Overflow Support or Fixed Scope',
    imageSrc: '/images/sheet-metal-spm.jpg',
    faqs: [
      {
        q: 'Do you use our company title blocks and drawing standards?',
        a: 'Yes. Drawings are detailed inside your exact border/template following ISO 20457, ASME Y14.5, ISO GPS, or BS 8888.',
      },
      {
        q: 'What is included in a release documentation pack?',
        a: '2D manufacturing PDFs, native drawing files (.SLDDRW / .PRT), structured Bills of Materials (BOM), and revision history logs.',
      },
    ],
  },
] as const;

export interface CadPlatformSpec {
  slug: string;
  name: string;
  vendor: string;
  nativeFormats: string;
  pdmReady: string;
  headline: string;
  summary: string;
  capabilities: string[];
}

export const CAD_PLATFORMS: readonly CadPlatformSpec[] = [
  {
    slug: 'solidworks',
    name: 'SolidWorks',
    vendor: 'Dassault Systèmes',
    nativeFormats: '.SLDPRT · .SLDASM · .SLDDRW',
    pdmReady: 'Native Feature Tree & PDM Ready',
    headline: 'Native SolidWorks Plastic Component & Assembly Engineering',
    summary:
      'Parametric plastic part modelling, enclosure assemblies, draft/thickness checks, BOMs, and 2D manufacturing drawings delivered natively in SolidWorks.',
    capabilities: [
      'Plastic housing & enclosure 3D modelling',
      'Rib, boss, snap-fit & draft-angle features',
      'Multi-component product assembly & BOM sync',
      '2D manufacturing drawings & revision control',
    ],
  },
  {
    slug: 'siemens-nx',
    name: 'Siemens NX',
    vendor: 'Siemens Digital Industries',
    nativeFormats: '.PRT · Master Model Concept',
    pdmReady: 'Master-Model & Teamcenter Ready',
    headline: 'Siemens NX Plastic Product Design, DFM & Tooling Readiness',
    summary:
      'High-precision Siemens NX parametric modelling, master-model 2D/3D associativity, parting-line evaluation, and engineering change revisions.',
    capabilities: [
      'Complex plastic component & housing CAD',
      'Draft angle & parting-line feasibility checks',
      'Master-model 2D drawings & BOM packages',
      'STEP AP242 & Parasolid exchange packs',
    ],
  },
] as const;

export const DRAWING_STANDARDS = [
  { code: 'ISO 20457', region: 'Plastic Mouldings', detail: 'Tolerances & acceptance conditions for plastic parts' },
  { code: 'ASME Y14.5', region: 'USA & Global', detail: 'GD&T datum schemes & tolerance stack-ups' },
  { code: 'ISO GPS / 1101', region: 'Europe & India', detail: 'Geometrical product specifications' },
  { code: 'BS 8888', region: 'United Kingdom', detail: 'UK technical product documentation' },
] as const;

export const WORK_CASE_STUDIES = [
  {
    id: 'demo-01',
    slug: 'handheld-electronics-plastic-enclosure-dfm',
    title: 'Demonstration Project: Handheld Enclosure Plastic Design & DFM',
    sector: 'Electrical and Electronic Enclosures',
    region: 'Demonstration Sample',
    cadPlatform: 'SolidWorks',
    standard: 'ISO 20457 · ISO GPS',
    inputFormat: 'Concept envelope & PCB keep-out geometry',
    deliverables: 'Upper/lower ABS housing CAD + rib/boss layout + draft & parting-line DFM review',
    outcomeMetric: 'Demonstration Sample · Uniform wall thickness & zero undercuts',
    summary:
      'Clearly identified demonstration project illustrating uniform wall thickness, screw boss sizing, snap-fit geometry, and parting-line review before tooling.',
    imageSrc: '/images/cnc-prototype-part.jpg',
    imageAlt: 'Demonstration plastic enclosure housing CAD and DFM model',
  },
  {
    id: 'demo-02',
    slug: 'automotive-interior-trim-dfm-review',
    title: 'Demonstration Project: Automotive Moulded Bracket & Rib Optimisation',
    sector: 'Automotive Components',
    region: 'Demonstration Sample',
    cadPlatform: 'Siemens NX',
    standard: 'ISO 20457 · ASME Y14.5',
    inputFormat: 'Initial 3D STEP part model',
    deliverables: 'DFM assessment report + rib/boss sink-mark reduction + 2D manufacturing drawing',
    outcomeMetric: 'Demonstration Sample · Reduced sink-mark & warpage risk',
    summary:
      'Demonstration sample showing rib-to-wall thickness ratios, coring recommendations, and draft angle correction for reliable injection moulding.',
    imageSrc: '/images/fea-stress-simulation.jpg',
    imageAlt: 'Demonstration automotive plastic component DFM evaluation',
  },
  {
    id: 'demo-03',
    slug: 'consumer-product-assembly-documentation',
    title: 'Demonstration Project: Consumer Product Assembly & BOM Release',
    sector: 'Consumer Products',
    region: 'Demonstration Sample',
    cadPlatform: 'SolidWorks',
    standard: 'BS 8888 · ISO 2768',
    inputFormat: 'Multi-part concept assembly',
    deliverables: 'Full product assembly CAD + indented BOM + 2D manufacturing & revision sheets',
    outcomeMetric: 'Demonstration Sample · Manufacturing-ready release kit',
    summary:
      'Demonstration sample showcasing component integration, clearance checks, Bill of Materials (BOM), and revision-controlled 2D drawings.',
    imageSrc: '/images/hero-gearbox-cad.jpg',
    imageAlt: 'Demonstration product assembly CAD and engineering documentation',
  },
] as const;

export const INDUSTRY_SECTORS = [
  {
    name: 'Automotive components',
    count: 'Plastic Trim & Brackets',
    focus: 'Interior/under-hood moulded parts, clips, housings, DFM checks',
  },
  {
    name: 'Consumer products',
    count: 'Concept to Tooling',
    focus: 'Ergonomic shells, snap-fit enclosures, assembly integration',
  },
  {
    name: 'Electrical and electronic enclosures',
    count: 'PCB & DIN Housings',
    focus: 'Bosses, vents, sealing lips, wall-thickness & draft optimisation',
  },
  {
    name: 'Industrial equipment',
    count: 'Covers & Functional Parts',
    focus: 'Durable moulded guards, manifolds, 2D drawings & BOMs',
  },
  {
    name: 'Plastic injection moulding',
    count: 'Tooling Feasibility',
    focus: 'Pre-tooling DFM reviews, parting-line & undercut assessments',
  },
  {
    name: 'Product development companies',
    count: 'Overflow & Dedicated CAD',
    focus: 'SolidWorks & Siemens NX modelling, ECOs, revision packages',
  },
] as const;

export const TRUST_PILLARS = [
  {
    title: 'Specialist Focus on Plastic Component Engineering',
    desc: 'Dedicated expertise in plastic housings, enclosures, ribs, bosses, and snap-fit assemblies rather than generic drafting.',
  },
  {
    title: 'Practical Injection Moulding DFM Understanding',
    desc: 'Every part is reviewed for draft angles, uniform wall thickness, sink-mark prevention, parting lines, and tooling feasibility.',
  },
  {
    title: 'Flexible Project-Based Engineering Support',
    desc: 'Engage us for individual DFM reviews, component modifications, or full CAD-to-drawing packages without long-term lock-in.',
  },
  {
    title: 'Dedicated Offshore Engineering Capacity',
    desc: 'Scale your SolidWorks and Siemens NX design bandwidth cleanly for overflow workloads or ongoing product development.',
  },
  {
    title: 'Cost-Effective Engineering Services from India',
    desc: 'Based in Hyderabad, India, delivering practical, manufacturable CAD output with responsive overlap for India, UK, UAE, and USA teams.',
  },
  {
    title: 'Commitment to Quality & Timely Delivery',
    desc: 'Structured pre-engagement scoping and clear revision documentation—project-specific capabilities and deliverables confirmed upfront.',
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    id: 'project_based',
    title: 'Project-Based Engineering Services',
    hours: 'Defined Scope & Deliverables',
    pricing: 'Confirmed Before Engagement',
    sla: 'Milestone-Based Delivery',
    desc: 'Well-defined plastic component modelling, injection moulding DFM review, or 2D engineering documentation packages.',
  },
  {
    id: 'dedicated_resources',
    title: 'Dedicated Engineering Resources',
    hours: 'Dedicated CAD Capacity',
    pricing: 'Monthly Engagement',
    sla: 'Direct Team Integration',
    desc: 'Dedicated SolidWorks or Siemens NX engineering capacity aligned to your design standards and product roadmap.',
  },
  {
    id: 'overflow_workloads',
    title: 'Design Support for Overflow Workloads',
    hours: 'On-Demand Bandwidth',
    pricing: 'Flexible Scoping',
    sla: 'Rapid Backlog Relief',
    desc: 'Practical engineering support when internal teams face peak product development, ECOs, or drawing-release deadlines.',
  },
  {
    id: 'paid_pilot',
    title: 'Paid Pilot Projects',
    hours: 'Single Component or DFM Check',
    pricing: 'Scoped Pilot Proposal',
    sla: 'Low-Risk Evaluation',
    desc: 'Start with a focused component or DFM review to evaluate CAD quality, communication, and turnaround before scaling.',
  },
  {
    id: 'long_term_partnership',
    title: 'Long-Term Engineering Partnerships',
    hours: 'Ongoing Product Lifecycle',
    pricing: 'Custom Retainer / SOW',
    sla: 'Continuous Support',
    desc: 'Trusted ongoing partnership supporting product manufacturers and injection moulding businesses from concept to manufacturing.',
  },
] as const;

export const TARGET_MARKETS = [
  {
    name: 'India',
    code: 'IN',
    detail: 'Hyderabad HQ · Local & pan-India product manufacturers and moulders',
    href: '/contact',
  },
  {
    name: 'USA',
    code: 'US',
    detail: 'ASME Y14.5 · EST/PST overlap for US product & tooling teams',
    href: '/usa',
  },
  {
    name: 'United Kingdom',
    code: 'UK',
    detail: 'BS 8888 / ISO GPS · GMT overlap for UK product & moulding firms',
    href: '/europe',
  },
  {
    name: 'UAE',
    code: 'AE',
    detail: 'GST time-zone aligned · Industrial & consumer product development',
    href: '/contact',
  },
] as const;

export const REGIONAL_DESKS = {
  usa: {
    region: 'United States',
    currency: 'USD ($)',
    standards: 'ASME Y14.5 · ISO 20457 · SolidWorks & Siemens NX',
    overlapWindow: 'US Morning Overlap (EST / PST)',
    partnerCapabilities: [
      'Plastic component 3D CAD modelling & enclosure development',
      'Pre-tooling injection moulding DFM reviews (draft, wall thickness, ribs & bosses)',
      '2D manufacturing drawings, BOMs & revision documentation',
    ],
  },
  europe: {
    region: 'United Kingdom & Europe',
    currency: 'GBP (£) / EUR (€)',
    standards: 'BS 8888 · ISO GPS · ISO 20457 · SolidWorks & Siemens NX',
    overlapWindow: 'UK & Europe Business Hours Overlap (GMT / CET)',
    partnerCapabilities: [
      'Plastic product design & injection moulding DFM for UK & European manufacturers',
      'Engineering changes, assembly integration & overflow CAD support',
      '2D manufacturing drawings & BOM documentation aligned to BS 8888 / ISO GPS',
    ],
  },
} as const;
