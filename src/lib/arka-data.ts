export const ARKA_BRAND = {
  name: 'Arka Engineering Solutions',
  shortName: 'ARKA',
  leadershipRole: 'Business Head & Managing Director',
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
    'Mechanical Design, Native 3D CAD, GD&T Drawings & Ansys FEA/CFD Simulation Under Mutual NDA',
  responseSla: 'Instant NDA Receipt · < 24h Quote',
  shiftHours: 'US Morning (EST/PST) & Europe Business Hours (CET/GMT)',
} as const;

export type ServiceGroup =
  | 'Design & Drafting'
  | 'Simulation & Conversion'
  | 'Manufacturing Support'
  | 'Automation & Teams';

export interface ArkaServiceSpec {
  slug: string;
  title: string;
  group: ServiceGroup;
  shortDesc: string;
  summary: string;
  inputs: string[];
  deliverables: string[];
  standards: string[];
  turnaround: string;
  startingAnchor: string;
  imageSrc: string;
}

export const ARKA_SERVICES: readonly ArkaServiceSpec[] = [
  {
    slug: 'cad-drafting-3d-modelling',
    title: 'CAD Drafting & 3D Modelling',
    group: 'Design & Drafting',
    shortDesc: 'Parametric 3D models, manufacturing & GA drawings, GD&T, and PDM-synchronized BOMs.',
    summary:
      'Production-ready parametric 3D assemblies authored natively inside your SolidWorks, Autodesk Inventor, Creo, Solid Edge, or Siemens NX templates with full revision traceability.',
    inputs: ['.STEP / .IGES exports', 'Redlined 2D PDFs', 'Legacy native models', 'Concept sketches & load specs'],
    deliverables: ['Native parametric 3D assemblies', 'Synchronized BOM & hardware tables', 'STEP AP242 / Parasolid packs', 'Clearance & clash audit'],
    standards: ['ASME Y14.5-2018', 'ISO GPS', 'DIN EN ISO'],
    turnaround: '48–72 Hours (Initial Review)',
    startingAnchor: 'Itemized NDA Quote',
    imageSrc: '/images/hero-gearbox-cad.jpg',
  },
  {
    slug: '2d-drawings-gdnt',
    title: '2D Drawings From 3D Models',
    group: 'Design & Drafting',
    shortDesc: 'Manufacturing drawings detailed from your finished 3D models in your CAD & template.',
    summary:
      'Unambiguous manufacturing prints derived directly from your master 3D CAD—covering functional datum targets, geometric tolerances, surface roughness, and exploded spare-parts views.',
    inputs: ['3D .SLDPRT / .SLDASM / .STEP', 'Client drawing border & layer spec', 'Target CNC or casting process'],
    deliverables: ['2D PDF + Native .SLDDRW / .IDW / .DWG', 'GD&T datum & tolerance stack-up', 'Exploded assembly & spare-parts sheets'],
    standards: ['ASME Y14.5-2018', 'ISO 1101 / ISO GPS', 'BS 8888', 'AS 1100'],
    turnaround: '24–48 Hours',
    startingAnchor: 'Fixed-Price or Hourly Cap',
    imageSrc: '/images/hero-gearbox-cad.jpg',
  },
  {
    slug: 'product-design-dfm',
    title: 'Product Design & Development',
    group: 'Design & Drafting',
    shortDesc: 'Concept-to-production mechanical design engineered with DFM and DFA optimization.',
    summary:
      'Mechanical product engineering tuned for tooling economics—balancing structural ribs, draft angles, parting lines, and snap-fit assembly speed before cutting steel.',
    inputs: ['Industrial design surfacing', 'Target unit economics & EAU', 'PCB & thermal keep-out zones'],
    deliverables: ['DFM / DFA teardown matrix', 'Tooling-ready 3D CAD', 'Tolerance & stack-up workbook', 'Toolmaker review support'],
    standards: ['ASME Y14.5', 'ISO 2768', 'CE Mechanical Readiness'],
    turnaround: '1–2 Weeks',
    startingAnchor: 'Fixed Scope Upon Review',
    imageSrc: '/images/cnc-prototype-part.jpg',
  },
  {
    slug: 'machine-spm-design',
    title: 'Machine & Equipment Design',
    group: 'Design & Drafting',
    shortDesc: 'Special-purpose machines (SPMs), conveyors, fixtures, gearboxes, and industrial drives.',
    summary:
      'End-to-end mechanical architecture for Special Purpose Machines, assembly stations, pneumatic/servo fixtures, and multi-axis industrial equipment ready for US and European floors.',
    inputs: ['Takt time & throughput targets', 'URS / Process brief', 'Plant floor footprint & safety envelope'],
    deliverables: ['Parametric SPM 3D machine model', 'Pneumatic & actuator sizing pack', 'Machined & off-the-shelf BOM', 'EU 2023/1230 guarding check'],
    standards: ['EU Machinery Regulation 2023/1230', 'ANSI / OSHA', 'ISO 12100'],
    turnaround: '1–3 Weeks',
    startingAnchor: 'Scoped Milestone SOW',
    imageSrc: '/images/sheet-metal-spm.jpg',
  },
  {
    slug: 'medical-equipment-design',
    title: 'Medical Equipment Design',
    group: 'Design & Drafting',
    shortDesc: 'Carts, enclosures, laboratory fixtures, and design-transfer packages under your QMS.',
    summary:
      'Precision mechanical engineering for analytical instruments, fluidic cartridges, and clinical carts—engineered for IP sealing, wipe-down durability, and rapid field maintenance.',
    inputs: ['System architecture & PCBA STEP', 'IEC / sterilization criteria', 'Target enclosure polymer or alloy'],
    deliverables: ['Sheet-metal & molded enclosure CAD', 'DFM & service-access review', 'Revision-controlled DHF drawing set'],
    standards: ['ISO 13485 Doc Support', 'IEC 60601 Clearance', 'ISO GPS'],
    turnaround: '1–3 Weeks',
    startingAnchor: 'Dedicated Seat or Milestone',
    imageSrc: '/images/cnc-prototype-part.jpg',
  },
  {
    slug: 'fea-cfd-simulation',
    title: 'FEA & CFD Simulation',
    group: 'Simulation & Conversion',
    shortDesc: 'Structural, thermal, modal, fatigue, and flow analysis in Ansys with auditable reports.',
    summary:
      'Physics-driven stress, vibration, thermal dissipation, and CFD flow verification inside Ansys Mechanical and Fluent to catch structural or thermal failure modes ahead of tooling.',
    inputs: ['3D CAD (.STEP / .SLDASM)', 'Operating loads & boundary conditions', 'Alloy specs & target safety factors'],
    deliverables: ['Meshed Ansys simulation archive', 'Stress, deflection & FoS contours', 'Lightweighting & rib redesign notes'],
    standards: ['ASME BPVC Sec VIII', 'Eurocode', 'VDI 2230 Bolted Joints'],
    turnaround: '48–96 Hours',
    startingAnchor: 'Itemized Simulation Quote',
    imageSrc: '/images/fea-stress-simulation.jpg',
  },
  {
    slug: 'reverse-engineering-cad-conversion',
    title: 'Reverse Engineering & CAD Conversion',
    group: 'Simulation & Conversion',
    shortDesc: 'Point-cloud/scan rebuilds, 2D-to-3D conversion, and CAD platform migration.',
    summary:
      'Transform 3D laser scans (captured with our USA and European on-ground partners) or legacy paper blueprints into clean, editable feature-tree CAD models.',
    inputs: ['3D STL / E57 / Point cloud', 'Legacy 2D TIFF/PDF drawings', 'Physical sample via US/EU partner'],
    deliverables: ['Feature-tree parametric 3D CAD', 'Scan-to-CAD deviation color map', 'Updated 2D shop print package'],
    standards: ['ASME Y14.5', 'ISO 2768-mK'],
    turnaround: '3–5 Days',
    startingAnchor: 'Fixed-Scope SOW',
    imageSrc: '/images/hero-gearbox-cad.jpg',
  },
  {
    slug: 'sheet-metal-fabrication-dxf',
    title: 'Plastic & Sheet Metal Design',
    group: 'Manufacturing Support',
    shortDesc: 'Injection-molded plastic enclosures, draft/rib DFM, K-factor sheet metal & flat DXFs.',
    summary:
      'Production-ready molded plastic housings (draft angles, ribs, snap-fits, parting lines) and precision sheet metal assemblies engineered with shop-calibrated K-factors, corner reliefs, and 1:1 flat patterns.',
    inputs: ['3D enclosure concept or STEP', 'Target resin / mold-flow or V-die chart', 'DFM & tooling constraints'],
    deliverables: ['Draft-verified plastic & sheet metal 3D CAD', '1:1 flat-pattern DXFs & mold DFM notes', 'Enclosure BOM & fastener schedules'],
    standards: ['DIN 6935', 'ISO 2768', 'ISO 13920'],
    turnaround: '24–48 Hours',
    startingAnchor: 'Fixed Scope or Hourly Cap',
    imageSrc: '/images/sheet-metal-spm.jpg',
  },
  {
    slug: 'structural-steel-detailing',
    title: 'Structural Steel Detailing',
    group: 'Manufacturing Support',
    shortDesc: 'Shop and erection drawings for platforms, frames, supports, and plant steel.',
    summary:
      'Detailing for industrial equipment skids, lifting lugs, access platforms, and heavy weldments complete with gusset plates, bolt schedules, and erection GA drawings.',
    inputs: ['Equipment footprint & dead/live loads', 'Structural brief or redlines', 'AISC or EN steel profile spec'],
    deliverables: ['Shop assembly & single-part sheets', 'NC1 / DXF beam & plate files', 'Material take-off (MTO) & bolt list'],
    standards: ['AISC', 'EN 1090 / Eurocode 3', 'AWS D1.1'],
    turnaround: '3–7 Days',
    startingAnchor: 'Itemized Project Quote',
    imageSrc: '/images/sheet-metal-spm.jpg',
  },
  {
    slug: 'rapid-prototyping',
    title: '3D Printing & Prototyping',
    group: 'Manufacturing Support',
    shortDesc: 'Functional prototypes, fixtures, 5-axis CNC trials, and USA/EU partner coordination.',
    summary:
      'Move smoothly from verified CAD to physical test articles—coordinating CNC machining, FDM/resin printing, sheet-metal trials, and CMM inspection with vetted regional partners.',
    inputs: ['Finalized 3D STEP + GD&T print', 'Alloy, hardness & finish spec', 'Delivery corridor (US / EU / IN)'],
    deliverables: ['First-article hardware runs', 'CMM dimensional inspection pack', 'Production vendor transfer kit'],
    standards: ['ISO 2768-f/m', 'RoHS / REACH Material Certs'],
    turnaround: '5–10 Business Days',
    startingAnchor: 'Scoped Upon Drawing Review',
    imageSrc: '/images/cnc-prototype-part.jpg',
  },
  {
    slug: 'cad-automation',
    title: 'CAD & Engineering Automation',
    group: 'Automation & Teams',
    shortDesc: 'Drawing, DXF, BOM, and rule-based iLogic / SolidWorks API automation tools.',
    summary:
      'Compress custom order engineering from days to minutes with SolidWorks API macros, DriveWorks modules, or Autodesk Inventor iLogic rules tied directly to your sizing tables.',
    inputs: ['Master modular product CAD', 'Excel / ERP parameter matrices', 'Output print & BOM rules'],
    deliverables: ['Validated iLogic / API automation suite', 'Order-to-CAD template pack', 'Internal engineering handover guide'],
    standards: ['PDM / Vault Safe', 'Version-Controlled Source'],
    turnaround: '2–4 Weeks',
    startingAnchor: 'Fixed Milestone SOW',
    imageSrc: '/images/hero-gearbox-cad.jpg',
  },
  {
    slug: 'dedicated-cad-teams',
    title: 'Dedicated CAD Draughtsman',
    group: 'Automation & Teams',
    shortDesc: 'A named mechanical draughtsman or engineering pod working inside your CAD & PDM.',
    summary:
      'Expand your R&D bandwidth immediately without local hiring lag. Embedded engineers operate natively inside your PDM/VPN during European afternoon and North American morning windows.',
    inputs: ['CAD / PDM environment brief', 'Monthly deliverable roadmap', 'Company QA & title-block specs'],
    deliverables: ['Full-time dedicated engineer seat', 'Senior second-pass QA verification', 'Weekly velocity & milestone log'],
    standards: ['Mutual NDA & IP Assignment', 'ISO/ASME Native Workflows'],
    turnaround: 'Onboard in 5 Business Days',
    startingAnchor: 'Monthly Retainer Agreement',
    imageSrc: '/images/sheet-metal-spm.jpg',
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
    pdmReady: 'SolidWorks PDM / 3DEXPERIENCE',
    headline: 'Native SolidWorks Mechanical Engineering & Detailing',
    summary: 'Parametric machine design, sheet-metal K-factor assemblies, weldments, and DriveWorks/API automation delivered natively in your exact SolidWorks release.',
    capabilities: ['Multi-body sheet metal & weldments', 'Large assembly interference & BOM sync', 'SimulationXpress & SolidWorks Simulation', 'Custom title blocks & PDM check-in'],
  },
  {
    slug: 'inventor',
    name: 'Autodesk Inventor',
    vendor: 'Autodesk',
    nativeFormats: '.IPT · .IAM · .IDW / .DWG',
    pdmReady: 'Autodesk Vault Ready',
    headline: 'Autodesk Inventor 3D Modelling, iLogic & Vault Workflows',
    summary: 'Full-tree Inventor parts, Frame Generator skids, Tube & Pipe routing, and iLogic rule-based configurators built for North American & European OEMs.',
    capabilities: ['Frame Generator structural skids', 'Sheet metal flat-pattern & punch tables', 'iLogic automated product configurators', 'Vault revision & iProperties alignment'],
  },
  {
    slug: 'creo',
    name: 'PTC Creo',
    vendor: 'PTC',
    nativeFormats: '.PRT · .ASM · .DRW',
    pdmReady: 'Windchill PDM Compatible',
    headline: 'PTC Creo Parametric Surfacing, Tooling & Heavy Equipment CAD',
    summary: 'Top-down skeleton modelling, complex plastic/casting surfacing, and Windchill-ready assembly detailing for industrial and medical equipment makers.',
    capabilities: ['Top-down skeleton assemblies', 'Draft-angle & core/cavity DFM prep', 'ISO GPS & ASME Y14.5 manufacturing prints', 'Creo Simulate structural checks'],
  },
  {
    slug: 'solid-edge',
    name: 'Solid Edge',
    vendor: 'Siemens Digital Industries',
    nativeFormats: '.PAR · .PSM · .ASM · .DFT',
    pdmReady: 'Teamcenter / Built-in Data Mgmt',
    headline: 'Siemens Solid Edge Synchronous & Ordered Sheet-Metal CAD',
    summary: 'Fast synchronous modification of legacy imports alongside ordered sheet-metal enclosures, harness routing, and clean fabrication .DFT / .DXF packages.',
    capabilities: ['Synchronous import healing & edits', 'Precision .PSM sheet-metal bend tables', 'Machine frame & piping assemblies', 'Clean .DFT manufacturing drawings'],
  },
  {
    slug: 'siemens-nx',
    name: 'Siemens NX',
    vendor: 'Siemens Digital Industries',
    nativeFormats: '.PRT · Master Model Concept',
    pdmReady: 'Teamcenter Enterprise Ready',
    headline: 'Siemens NX High-Complexity Assemblies & Automotive/Aero Tooling',
    summary: 'Enterprise NX master-model assemblies, complex surface continuity, fixture/jig tooling, and PMI/MBD annotation ready for Tier-1 OEM compliance.',
    capabilities: ['Master-model 2D/3D associativity', 'Fixture, jig & assembly tooling design', 'PMI / Model-Based Definition (MBD)', 'STEP AP242 & JT exchange packages'],
  },
  {
    slug: 'autocad',
    name: 'AutoCAD',
    vendor: 'Autodesk',
    nativeFormats: '.DWG · .DXF',
    pdmReady: 'Layer / Xref Standard Compliant',
    headline: 'AutoCAD Mechanical Drafting, P&IDs & Paper-to-CAD Migration',
    summary: 'Clean, layer-disciplined 2D fabrication prints, P&IDs, plant layouts, and legacy paper/PDF-to-DWG conversions matching your exact CAD standards.',
    capabilities: ['Legacy paper/PDF to layered DWG', '1:1 CNC & laser-cutting DXF cleanup', 'Plant, conveyor & skid GA layouts', 'Mechanical & structural fabrication sets'],
  },
  {
    slug: 'ansys',
    name: 'Ansys FEA & CFD',
    vendor: 'Ansys',
    nativeFormats: '.WBPJ · Workbench / Fluent',
    pdmReady: 'ASME / Eurocode Report Packs',
    headline: 'Ansys Structural FEA, Thermal & CFD Engineering Validation',
    summary: 'Validate stress, modal frequency, fatigue life, thermal heat-sinks, and fluid pressure drops before committing to CNC or mold steel.',
    capabilities: ['Linear & nonlinear contact FEA', 'Modal & harmonic vibration analysis', 'Steady/transient thermal & CFD flow', 'Weight reduction & rib optimization'],
  },
] as const;

export const DRAWING_STANDARDS = [
  { code: 'ASME Y14.5', region: 'USA & North America', detail: 'GD&T datum schemes & tolerance stack-ups' },
  { code: 'ISO GPS / 1101', region: 'Europe & Global', detail: 'Geometrical product specifications' },
  { code: 'DIN EN ISO', region: 'Germany & DACH', detail: 'European shop drawing & weld tolerances' },
  { code: 'BS 8888', region: 'United Kingdom', detail: 'UK technical product documentation' },
  { code: 'EU 2023/1230', region: 'European Union', detail: 'Machinery safety & CE readiness checks' },
] as const;

export const WORK_CASE_STUDIES = [
  {
    id: 'cs-01',
    slug: 'helical-bevel-gearbox-3d-gdnt',
    title: 'Multi-Stage Helical Bevel Gearbox Redesign & Prints',
    sector: 'Power Transmission & Gearboxes',
    region: 'Germany (EU)',
    cadPlatform: 'SolidWorks + Ansys',
    standard: 'DIN EN ISO / ISO GPS',
    inputFormat: 'Legacy 2D TIFF drawings + housing cast scan',
    deliverables: '48-part parametric .SLDASM + 36 GD&T manufacturing prints + bearing preload stack-up',
    outcomeMetric: '18% housing mass reduction · Zero assembly interference',
    summary: 'Rebuilt legacy European gearbox documentation into full parametric SolidWorks assemblies with validated shaft deflection.',
    imageSrc: '/images/hero-gearbox-cad.jpg',
    imageAlt: '3D CAD cutaway of an industrial helical bevel gearbox assembly',
  },
  {
    id: 'cs-02',
    slug: 'medical-diagnostic-enclosure-dfm',
    title: 'IP54 Point-of-Care Diagnostic Enclosure (DFM/DFA)',
    sector: 'Diagnostic & Clinical Hardware',
    region: 'Boston, USA',
    cadPlatform: 'PTC Creo',
    standard: 'ASME Y14.5-2018',
    inputFormat: 'Industrial design surface shell + PCB STEP',
    deliverables: 'Injection-molded ABS/PC enclosure + internal sheet-metal chassis + mold-flow draft audit',
    outcomeMetric: '32% fastener count reduction · 4-week pilot turnaround',
    summary: 'Engineered snap-fit bosses, EMI shielding ribs, and CNC aluminum test fixtures coordinated with US prototype partners.',
    imageSrc: '/images/cnc-prototype-part.jpg',
    imageAlt: 'Precision CNC machined aluminum and medical hardware prototype component',
  },
  {
    id: 'cs-03',
    slug: 'automated-packaging-spm-cell',
    title: 'High-Speed Carton Pick-and-Place SPM Cell',
    sector: 'Automated Packaging Machinery',
    region: 'Netherlands (EU)',
    cadPlatform: 'Autodesk Inventor',
    standard: 'ISO GPS · EU 2023/1230',
    inputFormat: 'Line throughput brief (90 cartons/min) + floor layout DWG',
    deliverables: 'Full Inventor SPM assembly + laser-cut DXF guards + pneumatic actuator BOM',
    outcomeMetric: 'Delivered in 18 days · Passed EU CE guarding review',
    summary: 'Designed servo-driven gantry, stainless washdown framing, and interlocked safety guarding ready for Dutch shop fabrication.',
    imageSrc: '/images/sheet-metal-spm.jpg',
    imageAlt: 'Automated special purpose machinery and precision sheet-metal assembly line',
  },
  {
    id: 'cs-04',
    slug: 'ev-battery-coldplate-fea-cfd',
    title: 'Thermal & Structural FEA for Industrial Inverter Skid',
    sector: 'Power Electronics & Energy Systems',
    region: 'Michigan, USA',
    cadPlatform: 'Ansys + Siemens NX',
    standard: 'ASME Y14.5',
    inputFormat: 'Siemens NX .PRT assembly + 12 kW thermal load profile',
    deliverables: 'Conjugate heat transfer CFD + seismic/forklift shock FEA + fin geometry optimization',
    outcomeMetric: '11.4°C peak junction drop · Verified 2.4x safety factor',
    summary: 'Simulated thermal bottlenecks and structural lifting lugs prior to die extrusion, avoiding costly prototype re-tooling.',
    imageSrc: '/images/fea-stress-simulation.jpg',
    imageAlt: 'Ansys finite element stress and thermal contour simulation on machined bracket',
  },
  {
    id: 'cs-05',
    slug: 'stainless-food-processing-hopper-dxf',
    title: 'Batch Sheet-Metal Flat Patterns for Washdown Skids',
    sector: 'Plastic, Sheet Metal & Enclosures',
    region: 'United Kingdom',
    cadPlatform: 'Solid Edge',
    standard: 'BS 8888',
    inputFormat: 'Concept STEP models (140+ sheet parts)',
    deliverables: '1:1 Laser DXFs + K-factor bend prints + TIG weldment schedules',
    outcomeMetric: '99.6% first-pass laser fit · 48h batch delivery',
    summary: 'Standardized bend allowances and tab-and-slot self-fixturing across 140 stainless panels for a UK enclosure OEM.',
    imageSrc: '/images/sheet-metal-spm.jpg',
    imageAlt: 'Precision formed stainless steel sheet-metal enclosure and plastic assembly',
  },
  {
    id: 'cs-06',
    slug: 'cnc-5axis-robotic-wrist-fixture',
    title: '5-Axis CNC Machined Robotic End-of-Arm Tooling',
    sector: 'Robotics & Factory Automation',
    region: 'Germany (EU)',
    cadPlatform: 'SolidWorks',
    standard: 'DIN EN ISO',
    inputFormat: 'Client payload envelope + vacuum cup spec',
    deliverables: '7075-T6 lightweighted gripper CAD + CMM datum prints + prototype validation',
    outcomeMetric: '41% inertia reduction · Local EU partner CMM sign-off',
    summary: 'Topology-guided pocketing reduced robot wrist mass while preserving positional repeatability.',
    imageSrc: '/images/cnc-prototype-part.jpg',
    imageAlt: '5-axis CNC machined aerospace-grade aluminum robotic tooling bracket',
  },
] as const;

export const INDUSTRY_SECTORS = [
  { name: 'Gearboxes & Power Transmission', count: 'DIN EN ISO · AGMA', focus: 'Cast housings, bearing preload stack-ups, shaft FEA' },
  { name: 'Packaging & Converting Machinery', count: 'ASME Y14.5 · OSHA', focus: 'Flow-wrap, cartoners, servo gantries, safety guarding' },
  { name: 'Textile & Process Machinery', count: 'ISO 12100 · EU 2023/1230', focus: 'High-speed spindles, roller assemblies, frame weldments' },
  { name: 'Industrial Machinery & Presses', count: 'ASME BPVC · FEA', focus: 'Heavy hydraulic presses, fixtures, SPM stations' },
  { name: 'Medical & Laboratory Equipment', count: 'ISO 13485 · DFM/DFA', focus: 'Cleanroom housings, carts, diagnostic enclosures' },
  { name: 'Plastic, Sheet Metal & Steel', count: 'DIN 6935 · BS 8888', focus: 'Molded enclosures, K-factor flat DXFs, plant steel' },
  { name: 'Agricultural Equipment', count: 'EN 1090 · AWS D1.1', focus: 'Heavy weldments, hydraulic linkages, structural skids' },
  { name: 'Pumps, Valves & Fluid Handling', count: 'Ansys CFD · ASME', focus: 'Impeller flow paths, pressure housings, cavitation checks' },
] as const;

export const TRUST_PILLARS = [
  {
    title: 'Pre-Modelling Technical Audit',
    desc: 'Every input package is checked upfront for datum ambiguities, missing tolerances, and manufacturability risks before engineering hours accrue.',
  },
  {
    title: 'Independent Senior Peer Review',
    desc: 'Every deliverable passes a structured second-engineer check covering interference clearance, GD&T completeness, and BOM accuracy.',
  },
  {
    title: 'Native Template & PDM Parity',
    desc: 'Engineers build directly inside your SolidWorks, Inventor, Creo, NX, or Vault/Windchill structure with clean feature trees.',
  },
  {
    title: 'Encrypted Mutual NDA & IP Custody',
    desc: 'Every RFQ file drop mandates explicit Mutual NDA consent, issuing a timestamped receipt and isolated workspace transfer.',
  },
  {
    title: 'Milestone & Hourly Cost Certainty',
    desc: 'Itemized USD, EUR, or GBP proposals split clearly across modelling, simulation, detailing, and QA gates.',
  },
  {
    title: 'Local Site & Prototyping Support',
    desc: 'When on-site plant walkdowns, 3D laser scanning, or regional prototype trials are needed, our regional US and European engineering liaisons coordinate locally.',
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    id: 'pilot_project',
    title: 'Fixed-Price Project',
    hours: 'Defined Deliverable Scope',
    pricing: 'Itemized NDA Quote',
    sla: '48 – 72 Hr Kickoff',
    desc: 'Prove our GD&T precision, native PDM hygiene, and DFM clarity on a single sub-assembly or shop-drawing pack with itemized USD, EUR, or GBP scoping.',
  },
  {
    id: 'dedicated_cad_seat',
    title: 'Dedicated Engineer',
    hours: 'Full-Time Embedded Seat',
    pricing: 'Monthly Retainer Agreement',
    sla: '5-Day Onboarding',
    desc: 'A named mechanical engineer embedded directly into your CAD/PDM stack with daily Europe afternoon and US morning overlap.',
  },
  {
    id: 'concept_to_manufacturing',
    title: 'Hourly with a Cap',
    hours: 'Flexible Engineering Hours',
    pricing: 'Approved Rate & Hour Ceiling',
    sla: 'Weekly Timesheet & Partner QA',
    desc: 'Ideal for evolving R&D, FEA iterations, and concept-to-manufacturing engineering with transparent weekly hour caps.',
  },
] as const;

export const REGIONAL_DESKS = {
  usa: {
    region: 'United States & North America',
    currency: 'USD ($)',
    standards: 'ASME Y14.5-2018 · ANSI · AISC · AWS D1.1',
    overlapWindow: '8:00 AM – 1:00 PM EST (Full US East Morning Overlap)',
    partnerCapabilities: [
      'On-site US engineering support for plant walkdowns & 3D laser scanning',
      'Coordinated US rapid prototyping & CNC/sheet-metal manufacturing liaison',
      'Strict Mutual NDA & US-compliant IP isolation workflows',
    ],
  },
  europe: {
    region: 'Europe (Germany, UK, Netherlands, Nordics, Italy)',
    currency: 'EUR (€) / GBP (£)',
    standards: 'ISO GPS · DIN EN ISO · BS 8888 · EU Machinery Reg 2023/1230 (CE)',
    overlapWindow: '9:00 AM – 6:00 PM CET / GMT (Full European Afternoon Overlap)',
    partnerCapabilities: [
      'Regional European engineering support across DE, UK, NL, Nordics & IT for site visits & 3D scanning',
      'EU GDPR-compliant engineering data handling & Mutual NDA execution',
      'CE Machinery Directive / EU 2023/1230 risk & guarding CAD documentation',
    ],
  },
} as const;

export const ENGINEERING_INSIGHTS = [
  {
    tag: 'GD&T Standards',
    title: 'ASME Y14.5 vs. ISO GPS: Preventing Cross-Atlantic Tolerance Rejects',
    summary:
      'How envelope principle differences (Rule #1 vs. ISO 8015 independency) affect CNC machined bores and European supplier inspections.',
  },
  {
    tag: 'EU Compliance',
    title: 'Preparing Machine Guarding & Risk CAD for EU Machinery Regulation 2023/1230',
    summary:
      'Key mechanical documentation, safety-distance interlocks, and BOM traceability milestones ahead of European CE transitions.',
  },
  {
    tag: 'Sheet Metal DFM',
    title: 'Calibrating K-Factor & Bend Deductions Across Stainless and Aluminum',
    summary:
      'Why press-brake V-die tooling tables prevent cumulative enclosure hole drift across multi-bend chassis.',
  },
] as const;
