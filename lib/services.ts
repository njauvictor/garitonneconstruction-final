// Construction Services Data — Garitonne Construction
// Used by: service cards on homepage, app/services/[slug]/page.tsx, navbar, footer

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceSeo {
  title?: string;
  description?: string;
  keywords?: string[] | string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface Service {
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  intro: string;
  heroImage: string;
  gallery: string[];
  points: string[];
  features: ServiceFeature[];
  faqs: ServiceFAQ[];
  icon: string;
  seo?: ServiceSeo;
  sortOrder?: number;
}

export const services: Service[] = [
  // ── 1 ─────────────────────────────────────────────────────────────
  {
    slug: 'general-building-construction',
    title: 'General Building Construction',
    kicker: 'Residential, commercial and industrial',
    tagline: 'End-to-end building construction from private homes to commercial towers and industrial facilities.',
    intro:
      'Garitonne Construction delivers complete general building construction across residential, commercial, institutional, and industrial sectors. From concept design and approvals through construction and project handover, our team builds residential houses, bungalows, maisonettes, luxury homes, apartments, commercial office blocks, shopping malls, hotels, schools, hospitals, warehouses, churches, and factories.',
    heroImage: '/Building on Construction.webp',
    gallery: [
      '/tall building under construction.webp',
      '/construction1.jpg',
      '/construction2.webp',
    ],
    points: [
      'Residential houses, bungalows & maisonettes',
      'Luxury homes, apartments & residential estates',
      'Commercial office blocks, shopping malls & retail centres',
      'Hotels, hospitality, schools & healthcare facilities',
      'Warehouses, factories & production facilities',
      'Churches & institutional buildings',
    ],
    features: [
      {
        title: 'Residential Developments',
        description: 'Bespoke bungalows, maisonettes, luxury homes, multi-unit apartments, and gated residential estates built with enduring craftsmanship.',
      },
      {
        title: 'Commercial & Hospitality',
        description: 'Modern commercial office blocks, shopping malls, retail centres, hotels, and hospitality complexes engineered for business performance.',
      },
      {
        title: 'Institutional & Healthcare',
        description: 'Purpose-built schools, educational institutions, hospitals, healthcare facilities, churches, and community centres meeting strict statutory codes.',
      },
      {
        title: 'Industrial & Warehousing',
        description: 'High-span warehouses, factories, and production facilities designed for heavy operational loads, logistics efficiency, and durability.',
      },
    ],
    faqs: [
      {
        q: 'What types of buildings does Garitonne Construction handle?',
        a: 'We construct residential houses, bungalows, maisonettes, luxury homes, apartments, commercial office blocks, shopping malls, hotels, schools, hospitals, warehouses, churches, and industrial factories.',
      },
      {
        q: 'Can Garitonne manage a building project from concept to handover?',
        a: 'Yes. We take projects from concept design through detailed design, statutory approvals, full construction, and final project handover.',
      },
      {
        q: 'Do you work on both private and institutional tenders?',
        a: 'Yes. We partner with private homeowners, real estate developers, corporate clients, churches, schools, and industrial operators across Kenya.',
      },
    ],
    icon: 'Building2',
  },

  // ── 2 ─────────────────────────────────────────────────────────────
  {
    slug: 'civil-engineering-infrastructure',
    title: 'Civil Engineering & Infrastructure',
    kicker: 'Roads, drainage and infrastructure',
    tagline: 'Road construction, drainage systems, earthworks, retaining walls, and cabro paving built to last.',
    intro:
      'Strong infrastructure forms the backbone of every lasting development. Garitonne Construction executes comprehensive civil engineering works — including road construction and rehabilitation, access roads and driveways, bulk earthworks, excavation and backfilling, stormwater drainage, culverts and box culverts, retaining walls, gabion works, concrete pavements, and cabro paving.',
    heroImage: '/road.webp',
    gallery: [
      '/road1.webp',
      '/concrete drainage pipesat 13.13.58.webp',
      '/road drainage pipes - concretr.webp',
    ],
    points: [
      'Road construction, rehabilitation & access roads',
      'Bulk earthworks, site preparation, excavation & backfilling',
      'Drainage systems & stormwater management',
      'Culverts, box culverts & concrete pavements',
      'Retaining walls & gabion erosion control works',
      'Driveways, cabro paving & surfacing',
    ],
    features: [
      {
        title: 'Roads & Access Pavements',
        description: 'Full road construction and rehabilitation, estate access roads, concrete pavements, and interlocking cabro paving and surfacing.',
      },
      {
        title: 'Earthworks & Site Preparation',
        description: 'Bulk earthworks, clearing, grading, precision excavation, backfilling, and compaction using our own heavy plant fleet.',
      },
      {
        title: 'Drainage & Culverts',
        description: 'Engineered stormwater management, concrete drainage pipes, precast culverts, and reinforced box culverts to protect sites from flooding.',
      },
      {
        title: 'Retaining Walls & Gabions',
        description: 'Structural masonry and reinforced concrete retaining walls alongside gabion basket works for slope stabilisation and erosion protection.',
      },
    ],
    faqs: [
      {
        q: 'Do you handle both estate driveways and major road rehabilitation?',
        a: 'Yes. Our civil engineering team delivers everything from residential cabro driveways and access roads to full road rehabilitation, culverts, and stormwater drainage.',
      },
      {
        q: 'How do you ensure drainage and roadworks last through heavy rains?',
        a: 'We engineer proper sub-base compaction, gradient profiling, stormwater channels, culverts, and gabion or retaining wall protection tailored to local soil and rainfall conditions.',
      },
      {
        q: 'Can you supply and lay cabro paving and kerbstones?',
        a: 'Yes. We handle excavation, sub-base preparation, kerb laying, and precision cabro paving for driveways, parking yards, and commercial walkways.',
      },
    ],
    icon: 'Route',
  },

  // ── 3 ─────────────────────────────────────────────────────────────
  {
    slug: 'architectural-design-services',
    title: 'Architectural Design Services',
    kicker: 'Concept design to statutory approvals',
    tagline: 'Functional, buildable architectural designs ready for county approvals and construction.',
    intro:
      'Great construction starts with thoughtful design. Garitonne Construction provides integrated architectural design services — translating client briefs into concept designs, detailed architectural drawings, 3D visualisations, and complete approval submissions so your project moves smoothly from paper to site.',
    heroImage: '/tall building under construction.webp',
    gallery: [
      '/Building on Construction.webp',
      '/interior construction finishing.webp',
      '/construction1.jpg',
    ],
    points: [
      'Concept design & spatial planning',
      'Detailed architectural working drawings',
      '3D renders & exterior/interior visualisations',
      'County & regulatory approval submissions',
      'Buildability & cost-effective design alignment',
      'Seamless handover to construction teams',
    ],
    features: [
      {
        title: 'Concept & Master Planning',
        description: 'Site analysis, massing studies, and functional floor plans tailored to your plot, budget, and operational goals.',
      },
      {
        title: 'Detailed Working Drawings',
        description: 'Comprehensive construction-ready architectural sets coordinated directly with structural and MEP engineers.',
      },
      {
        title: 'Approvals & Compliance',
        description: 'Preparation and submission of architectural packages for county government, NCA, and statutory authority approvals.',
      },
      {
        title: 'Design-to-Build Continuity',
        description: 'Because our designers work alongside our site builders, details are practical, cost-controlled, and ready for rapid execution.',
      },
    ],
    faqs: [
      {
        q: 'Can Garitonne design my project and then build it?',
        a: 'Yes. Our integrated model takes a project from concept design through detailed design, approvals, construction, and final project handover.',
      },
      {
        q: 'Do you assist with county building approvals?',
        a: 'Yes. We prepare the complete architectural documentation required for statutory and county approvals before mobilisation.',
      },
      {
        q: 'Can you adapt or value-engineer existing architectural plans?',
        a: 'Yes. We review existing drawings for buildability, structural efficiency, and material cost optimisation without compromising architectural intent.',
      },
    ],
    icon: 'DraftingCompass',
  },

  // ── 4 ─────────────────────────────────────────────────────────────
  {
    slug: 'structural-engineering-design',
    title: 'Structural Engineering & Design',
    kicker: 'Reinforced concrete and steel',
    tagline: 'Safe, efficient reinforced concrete and structural steel engineering and site execution.',
    intro:
      'Garitonne Construction delivers rigorous structural engineering, design, and on-site structural works. From deep foundations and reinforced concrete slabs to multi-storey frames and structural steelwork, we engineer structures for lasting stability, code compliance, and material efficiency.',
    heroImage: '/reinforce building steel rebar.webp',
    gallery: [
      '/Reinforced Concrete Slab.webp',
      '/construction worker laying concretee 2026-11-29 at 13.13.58 (1).webp',
      '/Building on Construction.webp',
    ],
    points: [
      'Reinforced concrete frame design & construction',
      'Structural steel fabrication & erection',
      'Foundations, footings, columns & suspended slabs',
      'Retaining structures & load-bearing walls',
      'Bar bending schedules & rebar quality control',
      'Structural assessments & integrity upgrades',
    ],
    features: [
      {
        title: 'Reinforced Concrete Works',
        description: 'Precision formwork, high-tensile rebar placement, and vibrated concrete casting for foundations, columns, beams, and slabs.',
      },
      {
        title: 'Structural Steelwork',
        description: 'Design, fabrication, and erection of portal frames, roof trusses, mezzanines, and industrial steel structures.',
      },
      {
        title: 'Foundation Engineering',
        description: 'Pad, strip, raft, and reinforced foundations engineered to suit site geotechnical conditions.',
      },
      {
        title: 'Quality & Testing Control',
        description: 'Strict concrete mix verification, steel grade checks, and curing supervision on every structural pour.',
      },
    ],
    faqs: [
      {
        q: 'Do you handle both structural design and on-site steel/concrete works?',
        a: 'Yes. We provide structural engineering design as well as full execution of reinforced concrete and structural steel works.',
      },
      {
        q: 'Can you carry out structural alterations or extensions on existing buildings?',
        a: 'Yes. We assess existing load paths and design safe structural reinforcement for vertical extensions, openings, and refurbishments.',
      },
      {
        q: 'How do you guarantee concrete and steel quality?',
        a: 'We follow strict bar-bending schedules, verify steel diameters and concrete mix ratios, and supervise every pour through proper curing.',
      },
    ],
    icon: 'Cog',
  },

  // ── 5 ─────────────────────────────────────────────────────────────
  {
    slug: 'mep-services',
    title: 'Mechanical, Electrical & Plumbing (MEP)',
    kicker: 'Mechanical, electrical and plumbing',
    tagline: 'Integrated building systems — power, lighting, water supply, drainage, and HVAC.',
    intro:
      'Modern buildings rely on dependable mechanical, electrical, and plumbing infrastructure. Garitonne Construction coordinates and installs complete MEP services for residential, commercial, healthcare, and industrial buildings — ensuring safe, energy-efficient, and maintainable systems from first-fix to commissioning.',
    heroImage: '/construction2.webp',
    gallery: [
      '/concrete drainage pipesat 13.13.58.webp',
      '/interior construction finishing.webp',
      '/construction worker at work.webp',
    ],
    points: [
      'Electrical distribution, lighting & backup power',
      'Domestic water supply, pumping & storage systems',
      'Sanitary plumbing, foul & stormwater drainage',
      'HVAC, mechanical ventilation & extraction',
      'Firefighting, alarm & safety installations',
      'Testing, commissioning & as-built documentation',
    ],
    features: [
      {
        title: 'Electrical Installations',
        description: 'Main distribution boards, structured cabling, architectural lighting, earthing, and generator/solar backup integration.',
      },
      {
        title: 'Plumbing & Water Systems',
        description: 'Pressurised cold and hot water reticulation, borehole connections, elevated tanks, and sanitaryware installation.',
      },
      {
        title: 'Mechanical & HVAC',
        description: 'Air conditioning, kitchen and basement ventilation, and mechanical extraction systems sized for comfort and efficiency.',
      },
      {
        title: 'Coordinated First & Second Fix',
        description: 'Seamless alignment of conduits, pipework, and ductwork with structural and interior finishing schedules.',
      },
    ],
    faqs: [
      {
        q: 'Are MEP works coordinated with architectural and structural drawings?',
        a: 'Yes. Our MEP team coordinates sleeves, chases, and risers early during structural works to avoid costly rework during finishes.',
      },
      {
        q: 'Do you handle both residential and commercial MEP installations?',
        a: 'Yes. We execute MEP packages for private homes, apartment blocks, offices, malls, hotels, schools, hospitals, and factories.',
      },
      {
        q: 'Do you test and commission all systems before handover?',
        a: 'Every electrical circuit, pressure line, drainage gradient, and mechanical unit is tested and commissioned prior to project handover.',
      },
    ],
    icon: 'Zap',
  },

  // ── 6 ─────────────────────────────────────────────────────────────
  {
    slug: 'renovation-and-refurbishment',
    title: 'Renovation & Refurbishment',
    kicker: 'Repairs, alterations and upgrades',
    tagline: 'Transforming existing buildings through structural repairs, alterations, and modern upgrades.',
    intro:
      'Whether modernising an ageing commercial block, repairing structural defects, or remodelling a residential home, Garitonne Construction delivers targeted renovation and refurbishment works. We extend building lifespans, improve functionality, and upgrade finishes with minimal disruption.',
    heroImage: '/construction1.jpg',
    gallery: [
      '/interior construction finishing.webp',
      '/kitchen cabinets.webp',
      '/construction worker layin tiles on driveway.webp',
    ],
    points: [
      'Building repairs & structural remediation',
      'Internal layout alterations & extensions',
      'Roofing, waterproofing & damp-proofing upgrades',
      'Facade restoration & external cladding',
      'MEP modernisation & energy upgrades',
      'Phased works for occupied buildings',
    ],
    features: [
      {
        title: 'Structural Repairs & Alterations',
        description: 'Safe demolition, lintel and beam insertions, crack remediation, and space reconfiguration.',
      },
      {
        title: 'Waterproofing & Roof Upgrades',
        description: 'Solving persistent leaks, roof replacements, terrace membranes, and external weatherproofing.',
      },
      {
        title: 'Facility Modernisation',
        description: 'Upgrading outdated offices, retail spaces, schools, and homes to contemporary standards.',
      },
      {
        title: 'Clean, Phased Execution',
        description: 'Dust containment, noise scheduling, and safe site hoarding when working in occupied properties.',
      },
    ],
    faqs: [
      {
        q: 'Can you renovate a building while tenants or staff remain inside?',
        a: 'Yes. We plan phased work zones, protective hoarding, and clear scheduling so occupied premises stay safe and operational.',
      },
      {
        q: 'Do you diagnose underlying issues like dampness or cracks before repainting?',
        a: 'Yes. We identify and fix root causes — plumbing leaks, waterproofing failure, or structural movement — before applying final finishes.',
      },
      {
        q: 'Can you extend an existing house or commercial building?',
        a: 'Yes. Our structural and building teams assess existing foundations and execute extensions and vertical additions safely.',
      },
    ],
    icon: 'Wrench',
  },

  // ── 7 ─────────────────────────────────────────────────────────────
  {
    slug: 'interior-finishes-and-fit-outs',
    title: 'Interior Finishes & Fit-Outs',
    kicker: 'Interior and exterior finishes',
    tagline: 'Precision interior and exterior finishes, custom joinery, tiling, and turnkey commercial fit-outs.',
    intro:
      'The final impression of any building lives in its finishes. Garitonne Construction executes high-grade interior and exterior finishes and commercial fit-outs — from plastering, screeding, stone cladding, and exterior facades to gypsum ceilings, porcelain tiling, custom kitchen cabinets, and office partitioning.',
    heroImage: '/interior construction finishing.webp',
    gallery: [
      '/kitchen cabinets.webp',
      '/construction worker layin tiles on driveway.webp',
      '/construction2.webp',
    ],
    points: [
      'Custom kitchen cabinets, wardrobes & joinery',
      'Floor & wall tiling, terrazzo & natural stone',
      'Gypsum ceilings, acoustic partitions & drywalls',
      'Interior & exterior plastering, painting & textures',
      'Exterior facades, balustrades & paving finishes',
      'Commercial office, retail & hospitality fit-outs',
    ],
    features: [
      {
        title: 'Bespoke Cabinetry & Joinery',
        description: 'Modern kitchen cabinets, wardrobes, reception desks, and timber doors crafted with clean lines and durable hardware.',
      },
      {
        title: 'Tiling & Stone Finishes',
        description: 'Precision porcelain, ceramic, marble, and exterior stone laying with laser-levelled alignment.',
      },
      {
        title: 'Ceilings, Partitions & Painting',
        description: 'Gypsum bulkheads, recessed lighting coves, glass office partitions, and multi-coat architectural painting.',
      },
      {
        title: 'Exterior Finishes',
        description: 'Weather-resistant exterior coatings, stone cladding, boundary finishes, and driveway tiling.',
      },
    ],
    faqs: [
      {
        q: 'Do you handle both residential interiors and commercial office fit-outs?',
        a: 'Yes. We fit out luxury homes, apartments, corporate offices, retail stores, hotels, and healthcare interiors.',
      },
      {
        q: 'Can you fabricate and install custom kitchen cabinets?',
        a: 'Yes. We supply and install modern fitted kitchens, islands, countertops, and built-in storage tailored to your space.',
      },
      {
        q: 'Do you provide exterior finishing as well as interiors?',
        a: 'Yes. Our scope covers both interior fit-outs and exterior wall finishes, cladding, and driveway/patio tiling.',
      },
    ],
    icon: 'Paintbrush',
  },

  // ── 8 ─────────────────────────────────────────────────────────────
  {
    slug: 'project-management-consultancy',
    title: 'Construction Project Management & Consultancy',
    kicker: 'Supervision, planning and cost control',
    tagline: 'Disciplined site supervision, programme planning, cost control, and seamless project handover.',
    intro:
      'Delivering a construction project on time and within budget requires experienced leadership on site and at the planning table. Garitonne Construction provides end-to-end project management and consultancy — covering feasibility, Bills of Quantities (BOQ), procurement, programme scheduling, site supervision, quality assurance, and formal project handover.',
    heroImage: '/construction worker at work.webp',
    gallery: [
      '/tall building under construction.webp',
      '/Reinforced Concrete Slab.webp',
      '/road1.webp',
    ],
    points: [
      'Full-time site supervision & trade coordination',
      'Master programme planning & milestone tracking',
      'Cost control, BOQ preparation & valuation',
      'Quality assurance, safety & compliance audits',
      'Risk management & value engineering',
      'Commissioning & structured project handover',
    ],
    features: [
      {
        title: 'Planning & Scheduling',
        description: 'Realistic critical-path programmes that coordinate design, approvals, procurement, and site trades without bottlenecks.',
      },
      {
        title: 'Cost Control & Valuations',
        description: 'Transparent budgeting, BOQ cost tracking, variation control, and regular financial reporting.',
      },
      {
        title: 'Site Supervision & QA/QC',
        description: 'Dedicated site engineers and foremen enforcing workmanship standards, material specs, and site safety daily.',
      },
      {
        title: 'Concept-to-Handover Governance',
        description: 'Single-point accountability from concept design and approvals right through snagging and final key handover.',
      },
    ],
    faqs: [
      {
        q: 'Can I hire Garitonne purely for project management and supervision?',
        a: 'Yes. We offer standalone construction project management and consultancy as well as full turnkey contracting.',
      },
      {
        q: 'How do you keep clients updated on progress and costs?',
        a: 'We provide structured progress reports, site inspection logs, programme updates, and clear cost valuations at agreed milestones.',
      },
      {
        q: 'What does project handover include?',
        a: 'Formal snagging and rectification, system testing and commissioning, as-built documentation, and maintenance guidance.',
      },
    ],
    icon: 'ClipboardList',
  },

  // ── 9 ─────────────────────────────────────────────────────────────
  {
    slug: 'material-supply-and-delivery',
    title: 'Material Supply & Delivery',
    kicker: 'Reliable construction logistics',
    tagline: 'Direct sourcing and timely site delivery of quality-verified construction materials.',
    intro:
      'Project delays often start with inconsistent material supply. Garitonne Construction supports both our own build sites and third-party contractors with reliable material supply and delivery — sourcing certified cement, reinforcement steel, aggregates, precast concrete drainage pipes, culverts, cabro blocks, and finishing materials delivered directly to your site.',
    heroImage: '/road drainage pipes - concretr.webp',
    gallery: [
      '/concrete drainage pipesat 13.13.58.webp',
      '/reinforce building steel rebar.webp',
      '/construction worker laying concretee 2026-11-29 at 13.13.58 (1).webp',
    ],
    points: [
      'Ballast, sand, hardcore & crushed aggregates',
      'Cement, reinforcement steel & structural mesh',
      'Precast concrete drainage pipes & culverts',
      'Cabro paving blocks, kerbstones & channels',
      'Timely tipper & flatbed site delivery',
      'Quality-verified supplier network',
    ],
    features: [
      {
        title: 'Bulk Civil Materials',
        description: 'Graded hardcore, murram, ballast, river sand, and quarry dust delivered in bulk to keep earthworks and concrete teams moving.',
      },
      {
        title: 'Precast Concrete Products',
        description: 'Heavy-duty concrete drainage pipes, box culverts, kerbstones, and interlocking cabro paving blocks.',
      },
      {
        title: 'Structural Steel & Cement',
        description: 'Certified high-tensile rebar, BRC mesh, structural steel sections, and standard-grade cement.',
      },
      {
        title: 'Scheduled Site Logistics',
        description: 'Coordinated dispatch to match site storage capacity and pour schedules, preventing downtime.',
      },
    ],
    faqs: [
      {
        q: 'Do you supply materials to sites outside Nairobi?',
        a: 'Yes. We coordinate bulk material supply and scheduled deliveries across Nairobi and surrounding counties in Kenya.',
      },
      {
        q: 'Can I order precast concrete drainage pipes and cabro blocks through Garitonne?',
        a: 'Yes. We supply precast drainage pipes, culverts, kerbs, and cabro paving materials alongside full installation if required.',
      },
      {
        q: 'How do you ensure material quality?',
        a: 'All materials are sourced from vetted quarries and certified manufacturers, with volume and grade verification upon dispatch and delivery.',
      },
    ],
    icon: 'PackageCheck',
  },

  // ── 10 ────────────────────────────────────────────────────────────
  {
    slug: 'plant-machinery-equipment-hire',
    title: 'Plant, Machinery & Equipment Hire',
    kicker: 'Machinery and construction equipment',
    tagline: 'Well-maintained earthmovers, excavators, roller compactors, and site equipment for hire.',
    intro:
      'Garitonne Construction maintains a dependable fleet of heavy plant, machinery, and construction equipment available for both internal projects and external hire. From excavators and earthmovers to vibratory roller compactors, tippers, and concrete equipment, our machinery is serviced to perform reliably under demanding site conditions.',
    heroImage: '/eart movers- caterpilla.webp',
    gallery: [
      '/roller-compactor.webp',
      '/road.webp',
      '/road1.webp',
    ],
    points: [
      'Excavators & heavy earthmovers',
      'Vibratory roller compactors for roads & pads',
      'Site grading, trenching & haulage equipment',
      'Concrete mixers, vibrators & compaction tools',
      'Experienced, safety-certified machine operators',
      'Flexible daily, weekly & project-term hire',
    ],
    features: [
      {
        title: 'Earthmoving Fleet',
        description: 'Tracked and wheeled excavators, backhoes, and loaders for bulk excavation, trenching, and site clearing.',
      },
      {
        title: 'Compaction & Road Plant',
        description: 'Heavy-duty roller compactors and plate compactors for road sub-bases, driveways, and foundation pads.',
      },
      {
        title: 'Trained Operators & Maintenance',
        description: 'Hire packages available with experienced operators and preventive field servicing to minimise site downtime.',
      },
      {
        title: 'Rapid Mobilisation',
        description: 'Prompt low-loader transport and mobilisation to your construction or civil engineering site.',
      },
    ],
    faqs: [
      {
        q: 'Do your machinery hire rates include an operator?',
        a: 'Yes, we provide experienced, safety-trained operators with our heavy plant, and can structure dry or wet hire terms depending on project needs.',
      },
      {
        q: 'What types of compaction and earthmoving equipment do you have?',
        a: 'Our fleet includes earthmovers, excavators, vibratory roller compactors, and supporting site construction equipment.',
      },
      {
        q: 'How quickly can equipment be mobilised to site?',
        a: 'Contact our plant desk on +254 707 290 012 with your site location and duration for immediate availability and mobilisation scheduling.',
      },
    ],
    icon: 'Truck',
  },
];

/** Convenience lookup by slug */
export const servicesBySlug = Object.fromEntries(
  services.map((s) => [s.slug, s])
) as Record<string, Service>;
