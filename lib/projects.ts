// Construction Projects Data — Garitonne Construction
// Used by: /projects (listing page), /projects/[slug] (dynamic project page), homepage showcases

export interface ProjectStat {
  label: string;
  value: string;
}

export interface ProjectFAQ {
  q: string;
  a: string;
}

export interface ProjectGalleryImage {
  src: string;
  caption: string;
  stage?: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export type ProjectCategory =
  | "Commercial"
  | "Residential"
  | "Civil & Infrastructure"
  | "Industrial & Logistics"
  | "Healthcare & Institutional";

export interface ProjectSeo {
  title?: string;
  description?: string;
  keywords?: string[] | string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface Project {
  slug: string;
  title: string;
  kicker: string;
  category: ProjectCategory;
  client: string;
  location: string;
  year: string;
  duration: string;
  value: string;
  status: "Completed" | "Under Construction" | "Phased Delivery";
  builtArea: string;
  tagline: string;
  intro: string;
  overview: string;
  challenge: string;
  solution: string;
  impact: string;
  heroImage: string;
  gallery: ProjectGalleryImage[];
  stats: ProjectStat[];
  scope: string[];
  keyHighlights: ProjectHighlight[];
  faqs: ProjectFAQ[];
  testimonial?: ProjectTestimonial;
  seo?: ProjectSeo;
  sortOrder?: number;
}

export const projects: Project[] = [
  // ── 1. Multi-Storey Commercial Office Block ──────────────────────
  {
    slug: "garitonne-commercial-office-block",
    title: "Westlands Commercial Office Block",
    kicker: "Commercial Office & Retail Development",
    category: "Commercial",
    client: "Private Commercial Developers",
    location: "Nairobi, Kenya",
    year: "Completed 2025",
    duration: "22 Months",
    value: "Turnkey Contract",
    status: "Completed",
    builtArea: "14,500 m²",
    tagline:
      "Multi-storey commercial office block and retail podium delivered from concept design and approvals through turnkey handover.",
    intro:
      "Garitonne Construction delivered this modern multi-storey commercial office block from architectural and structural design through statutory approvals, reinforced concrete frame construction, full MEP services, and interior fit-outs.",
    overview:
      "Designed to serve corporate tenants and ground-floor retail businesses, the development combines a high-strength reinforced concrete structural frame with coordinated mechanical, electrical, and plumbing installations and contemporary exterior and interior finishes.",
    challenge:
      "Tight urban site access required carefully sequenced material deliveries, vertical hoisting, and zero-disruption site hoarding alongside adjacent operating commercial premises.",
    solution:
      "Our project management team implemented just-in-time material supply and delivery, strict rebar and concrete slab quality control, and parallel MEP first-fix scheduling to maintain steady floor-cycle progress.",
    impact:
      "Handed over on schedule with full county approvals, reliable backup power and water systems, and move-in-ready commercial office suites.",
    heroImage: "/tall building under construction.webp",
    gallery: [
      {
        src: "/reinforce building steel rebar.webp",
        caption: "High-tensile steel reinforcement and column rebar cage inspection prior to concrete casting.",
        stage: "Structural Works",
      },
      {
        src: "/Reinforced Concrete Slab.webp",
        caption: "Reinforced concrete suspended slab formwork and casting.",
        stage: "Superstructure",
      },
      {
        src: "/interior construction finishing.webp",
        caption: "Interior finishes, ceiling bulkheads, and commercial fit-out works.",
        stage: "Finishes & Fit-Out",
      },
    ],
    stats: [
      { label: "Gross Floor Area", value: "14,500 m²" },
      { label: "Delivery Scope", value: "Design to Handover" },
      { label: "Safety Record", value: "Zero LTI" },
      { label: "Completion", value: "On Schedule" },
    ],
    scope: [
      "Architectural Design & Statutory Approvals",
      "Structural Engineering & Reinforced Concrete Frame",
      "Mechanical, Electrical & Plumbing (MEP)",
      "Interior & Exterior Finishes & Fit-Outs",
      "Construction Project Management & Supervision",
    ],
    keyHighlights: [
      {
        title: "Concept-to-Handover Delivery",
        description: "Single-point accountability covering design, county approvals, construction, and commissioning.",
      },
      {
        title: "Engineered Concrete & Steel",
        description: "Verified rebar detailing and vibrated concrete slabs built for multi-storey commercial loads.",
      },
      {
        title: "Integrated MEP Systems",
        description: "Coordinated power distribution, lighting, plumbing, and ventilation installed cleanly.",
      },
    ],
    faqs: [
      {
        q: "Did Garitonne handle both the structural build and interior fit-outs?",
        a: "Yes. We executed the full reinforced concrete superstructure, MEP installations, and final interior and exterior finishes.",
      },
      {
        q: "How were project costs controlled during construction?",
        a: "Through detailed BOQ planning, direct material supply logistics, and disciplined weekly site supervision.",
      },
    ],
    testimonial: {
      quote:
        "Garitonne Construction managed every stage from approvals to final finishes with impressive discipline, clear cost control, and reliable site supervision.",
      author: "Project Director",
      role: "Development Representative",
      company: "Commercial Real Estate Client",
    },
  },

  // ── 2. Civil Engineering: Road, Drainage & Culverts ─────────────
  {
    slug: "regional-road-drainage-culverts",
    title: "Access Road Rehabilitation & Stormwater Drainage",
    kicker: "Civil Engineering & Infrastructure",
    category: "Civil & Infrastructure",
    client: "Infrastructure & Estate Consortium",
    location: "Kiambu & Nairobi Corridor",
    year: "Completed 2025",
    duration: "10 Months",
    value: "Civil Works Package",
    status: "Completed",
    builtArea: "8.4 km",
    tagline:
      "Full road construction and rehabilitation, bulk earthworks, concrete drainage pipes, box culverts, and cabro paving.",
    intro:
      "Garitonne Construction executed a comprehensive civil engineering package featuring earthworks, excavation and backfilling, heavy-duty stormwater drainage pipes, culverts, retaining structures, and compacted road pavements.",
    overview:
      "Seasonal stormwater runoff had previously undermined access routes and surrounding plots. Our civil engineering team re-engineered the road profile, installed precast concrete drainage lines and box culverts, stabilised slopes, and compacted a durable wearing course.",
    challenge:
      "High groundwater and heavy seasonal rains demanded rapid trenching, immediate pipe bedding, and disciplined compaction to keep the corridor passable for residents and deliveries.",
    solution:
      "Deploying our own earthmovers and vibratory roller compactors, we sequenced excavation, concrete pipe laying, backfilling, and roadbed compaction in tight daily sections.",
    impact:
      "Eliminated seasonal flooding, improved heavy-vehicle access year-round, and delivered durable concrete and cabro-paved surfaces.",
    heroImage: "/road.webp",
    gallery: [
      {
        src: "/concrete drainage pipesat 13.13.58.webp",
        caption: "Precast concrete stormwater drainage pipes staged and aligned for trench installation.",
        stage: "Drainage Systems",
      },
      {
        src: "/road drainage pipes - concretr.webp",
        caption: "Heavy-duty concrete culvert pipes and roadside drainage infrastructure.",
        stage: "Culvert Works",
      },
      {
        src: "/roller-compactor.webp",
        caption: "Vibratory roller compactor consolidating road sub-base layers.",
        stage: "Compaction & Surfacing",
      },
    ],
    stats: [
      { label: "Road & Access Length", value: "8.4 km" },
      { label: "Drainage Scope", value: "Culverts & Pipes" },
      { label: "Plant Fleet", value: "Company-Owned" },
      { label: "Flood Resilience", value: "100%" },
    ],
    scope: [
      "Earthworks, Site Preparation, Excavation & Backfilling",
      "Road Construction & Rehabilitation",
      "Stormwater Drainage Systems & Concrete Pipes",
      "Culverts, Box Culverts & Retaining Walls",
      "Concrete Pavements & Cabro Paving",
    ],
    keyHighlights: [
      {
        title: "In-House Heavy Plant",
        description: "Direct mobilisation of Garitonne earthmovers and roller compactors eliminated equipment delays.",
      },
      {
        title: "Stormwater Protection",
        description: "Engineered pipe gradients, culverts, and gabion/retaining works protect the roadbed.",
      },
      {
        title: "Durable Surfacing",
        description: "Properly compacted sub-bases finished with concrete pavements and interlocking cabro.",
      },
    ],
    faqs: [
      {
        q: "What drainage structures were included in this project?",
        a: "We installed precast concrete drainage pipes, culverts, stormwater channels, and slope-retaining structures.",
      },
    ],
  },

  // ── 3. Luxury Residential Maisonettes & Estate Finishes ─────────
  {
    slug: "karen-luxury-maisonettes-estate",
    title: "Luxury Maisonettes & Residential Estate",
    kicker: "Residential Houses, Maisonettes & Fit-Outs",
    category: "Residential",
    client: "Private Homeowners & Estate Developers",
    location: "Karen & Lang'ata, Nairobi",
    year: "Completed 2024",
    duration: "16 Months",
    value: "Turnkey Residential",
    status: "Completed",
    builtArea: "6,800 m²",
    tagline:
      "Bespoke residential maisonettes featuring reinforced concrete structures, custom kitchen cabinetry, and cabro driveways.",
    intro:
      "Garitonne Construction built this gated residential enclave from initial site clearing and architectural detailing to custom interior finishes, fitted kitchen cabinets, and landscaped cabro driveways.",
    overview:
      "Each home was constructed with solid structural masonry and reinforced concrete slabs, full MEP reticulation, high-end interior tiling and joinery, and neatly paved external driveways and perimeter drainage.",
    challenge:
      "Balancing bespoke interior finishing details across multiple residential units while maintaining a unified handover schedule.",
    solution:
      "We ran dedicated finishing crews for plastering, tiling, kitchen cabinetry, and external cabro driveway paving in parallel with final MEP testing.",
    impact:
      "Delivered refined, move-in-ready luxury homes with durable structural bones and standout interior and exterior craftsmanship.",
    heroImage: "/Building on Construction.webp",
    gallery: [
      {
        src: "/kitchen cabinets.webp",
        caption: "Custom-fitted modern kitchen cabinetry and stone countertops installed by our finishes team.",
        stage: "Interior Finishes",
      },
      {
        src: "/interior construction finishing.webp",
        caption: "Precision interior wall, ceiling, and flooring finishing works.",
        stage: "Fit-Out Stage",
      },
      {
        src: "/construction worker layin tiles on driveway.webp",
        caption: "Skilled artisans laying exterior driveway paving and tiling.",
        stage: "External Works",
      },
    ],
    stats: [
      { label: "Built Area", value: "6,800 m²" },
      { label: "Scope", value: "Full Turnkey" },
      { label: "Joinery", value: "Custom Kitchens" },
      { label: "External Paving", value: "Cabro & Tiles" },
    ],
    scope: [
      "Architectural & Structural Design",
      "General Building Construction (Maisonettes & Luxury Homes)",
      "MEP Installations (Electrical, Plumbing & Solar)",
      "Interior Finishes, Kitchen Cabinets & Joinery",
      "Access Driveways, Cabro Paving & Drainage",
    ],
    keyHighlights: [
      {
        title: "Crafted Interior Finishes",
        description: "Bespoke kitchen cabinets, porcelain tiling, and clean architectural paintwork.",
      },
      {
        title: "Complete External Works",
        description: "Paved driveways, perimeter walls, and estate stormwater drainage delivered together.",
      },
    ],
    faqs: [
      {
        q: "Does Garitonne build individual residential houses and bungalows too?",
        a: "Yes. We construct individual bungalows, maisonettes, luxury homes, and multi-unit residential estates.",
      },
    ],
  },

  // ── 4. Industrial Warehouse & Production Facility ─────────────────
  {
    slug: "industrial-warehouse-production-hub",
    title: "Industrial Warehouse & Production Facility",
    kicker: "Warehouses, Factories & Heavy Slabs",
    category: "Industrial & Logistics",
    client: "Manufacturing & Logistics Group",
    location: "Mombasa Road / Athi River",
    year: "Completed 2025",
    duration: "14 Months",
    value: "Design & Build",
    status: "Completed",
    builtArea: "11,200 m²",
    tagline:
      "Heavy-duty industrial warehouse and production facility with reinforced concrete slabs, steel frames, and loading yards.",
    intro:
      "Built for high-volume manufacturing and warehousing operations, this project showcases Garitonne Construction's capability in industrial buildings, reinforced concrete pavements, and heavy civil site preparation.",
    overview:
      "The facility includes wide-span structural steel bays, high-load reinforced concrete floor slabs, integrated MEP power and drainage systems, and compacted heavy-truck loading aprons.",
    challenge:
      "Supporting heavy forklift and machinery point loads required precision sub-base compaction and thick reinforced concrete slab casting without surface cracking.",
    solution:
      "We prepared the site with heavy earthmovers and roller compactors, laid high-tensile rebar grids, and executed laser-levelled concrete pours with controlled curing.",
    impact:
      "Delivered a durable, low-maintenance industrial production and storage hub ready for immediate operations.",
    heroImage: "/construction1.jpg",
    gallery: [
      {
        src: "/construction worker laying concretee 2026-11-29 at 13.13.58 (1).webp",
        caption: "Casting and levelling heavy-duty reinforced concrete floor slabs.",
        stage: "Concrete Pavements",
      },
      {
        src: "/eart movers- caterpilla.webp",
        caption: "Bulk earthworks and site preparation for the industrial yard.",
        stage: "Earthworks",
      },
      {
        src: "/road1.webp",
        caption: "Heavy-duty access roads and truck marshalling pavement.",
        stage: "Access Infrastructure",
      },
    ],
    stats: [
      { label: "Facility Area", value: "11,200 m²" },
      { label: "Floor Spec", value: "Heavy-Duty RC Slab" },
      { label: "Yard Access", value: "Concrete & Cabro" },
      { label: "Handover", value: "On Budget" },
    ],
    scope: [
      "Bulk Earthworks & Site Preparation",
      "Structural Steel & Reinforced Concrete Works",
      "Warehouse & Factory Building Construction",
      "Industrial MEP & Three-Phase Power",
      "Heavy-Duty Concrete Pavements & Drainage",
    ],
    keyHighlights: [
      {
        title: "High-Load Concrete Floors",
        description: "Reinforced concrete slabs engineered for racking, forklifts, and production machinery.",
      },
      {
        title: "All-Weather Logistics Yard",
        description: "Compacted sub-bases, concrete pavements, and stormwater culverts for heavy trucks.",
      },
    ],
    faqs: [
      {
        q: "Can Garitonne build factories and production facilities from scratch?",
        a: "Yes. We handle site earthworks, structural steel and concrete, MEP services, and industrial yard infrastructure.",
      },
    ],
  },

  // ── 5. Institutional & Healthcare Facility ──────────────────────
  {
    slug: "institutional-healthcare-education-complex",
    title: "Institutional & Healthcare Campus",
    kicker: "Schools, Hospitals & Institutional Buildings",
    category: "Healthcare & Institutional",
    client: "Educational & Community Trust",
    location: "Kenya",
    year: "Completed 2024",
    duration: "18 Months",
    value: "Full Construction",
    status: "Completed",
    builtArea: "9,400 m²",
    tagline:
      "Purpose-built institutional and healthcare facilities featuring compliant MEP systems, durable finishes, and accessible grounds.",
    intro:
      "Garitonne Construction delivered this multi-block institutional complex encompassing classroom and clinical wings, administration offices, internal access roads, and hygienic interior fit-outs.",
    overview:
      "Institutional, educational, and healthcare buildings demand strict adherence to building codes, accessibility standards, and durable, easy-to-maintain finishes. Our team coordinated every discipline from structural concrete to specialised plumbing and electrical installations.",
    challenge:
      "Phased construction adjacent to active institutional operations required strict site safety, noise management, and uninterrupted utility access.",
    solution:
      "Our project management team established clear site boundaries, supervised daily QA/QC checks, and coordinated MEP testing prior to each block handover.",
    impact:
      "Expanded capacity for hundreds of students, patients, and staff with safe, modern, and compliant facilities.",
    heroImage: "/construction2.webp",
    gallery: [
      {
        src: "/construction worker at work.webp",
        caption: "Dedicated site supervision and safety compliance throughout construction.",
        stage: "Site Supervision",
      },
      {
        src: "/Reinforced Concrete Slab.webp",
        caption: "Reinforced concrete structural frame and floor slab works.",
        stage: "Structural Frame",
      },
      {
        src: "/interior construction finishing.webp",
        caption: "Clean, durable interior finishes and acoustic ceiling installations.",
        stage: "Interior Fit-Out",
      },
    ],
    stats: [
      { label: "Campus Area", value: "9,400 m²" },
      { label: "QA/QC Audits", value: "100% Passed" },
      { label: "Site Safety", value: "Zero Incidents" },
      { label: "Delivery", value: "Phased Handover" },
    ],
    scope: [
      "General Building Construction (Institutional & Healthcare)",
      "Structural Engineering & Reinforced Concrete",
      "Mechanical, Electrical & Plumbing (MEP)",
      "Interior & Exterior Finishes",
      "Access Roads, Walkways & Stormwater Drainage",
    ],
    keyHighlights: [
      {
        title: "Code-Compliant Delivery",
        description: "Built to meet educational, healthcare, and institutional safety and accessibility standards.",
      },
      {
        title: "Phased Site Management",
        description: "Safe, well-supervised execution alongside active institutional grounds.",
      },
    ],
    faqs: [
      {
        q: "Does Garitonne construct schools, churches, and hospitals?",
        a: "Yes. Our General Building Construction portfolio includes schools, educational institutions, hospitals, healthcare facilities, and churches.",
      },
    ],
  },

  // ── 6. Commercial Renovation & Refurbishment ────────────────────
  {
    slug: "commercial-renovation-and-fitout",
    title: "Commercial Building Refurbishment & Fit-Out",
    kicker: "Renovation, Alterations & Upgrades",
    category: "Commercial",
    client: "Corporate Asset Owner",
    location: "Nairobi, Kenya",
    year: "Completed 2025",
    duration: "7 Months",
    value: "Refurbishment Contract",
    status: "Completed",
    builtArea: "4,200 m²",
    tagline:
      "Complete structural alterations, MEP upgrades, and contemporary interior and exterior refurbishment.",
    intro:
      "Garitonne Construction revitalised an existing commercial property through targeted structural alterations, roof and facade repairs, modernised MEP services, and turnkey interior fit-outs.",
    overview:
      "Rather than demolishing and rebuilding, our renovation and refurbishment team upgraded the asset's structural integrity, mechanical and electrical efficiency, and visual appeal — extending its commercial life and tenant value.",
    challenge:
      "Uncovering concealed plumbing and electrical wear while keeping ground-floor retail units operational during refurbishment.",
    solution:
      "We executed phased night and weekend noisy works, replaced outdated MEP lines, reinforced altered openings, and delivered crisp modern interior finishes.",
    impact:
      "Increased building occupancy and asset value with minimal downtime for existing tenants.",
    heroImage: "/interior construction finishing.webp",
    gallery: [
      {
        src: "/kitchen cabinets.webp",
        caption: "Custom cabinetry and staff pantry fit-out.",
        stage: "Joinery & Fit-Out",
      },
      {
        src: "/construction worker layin tiles on driveway.webp",
        caption: "Upgraded external courtyard and entrance paving.",
        stage: "Exterior Upgrade",
      },
      {
        src: "/Building on Construction.webp",
        caption: "Refreshed building envelope and facade improvements.",
        stage: "Facade Works",
      },
    ],
    stats: [
      { label: "Refurbished Area", value: "4,200 m²" },
      { label: "Turnaround", value: "7 Months" },
      { label: "Tenant Uptime", value: "Maintained" },
      { label: "Scope", value: "MEP + Finishes" },
    ],
    scope: [
      "Renovation & Refurbishment (Repairs, Alterations & Upgrades)",
      "Structural Alterations & Strengthening",
      "MEP System Modernisation",
      "Interior & Exterior Finishes & Fit-Outs",
      "Project Management & Cost Control",
    ],
    keyHighlights: [
      {
        title: "Zero-Disruption Phasing",
        description: "Carefully sequenced works allowed ground-floor businesses to remain open.",
      },
      {
        title: "Modernised Building Services",
        description: "Upgraded electrical, plumbing, and interior finishes to contemporary Grade-A expectations.",
      },
    ],
    faqs: [
      {
        q: "Can Garitonne handle both structural repairs and cosmetic upgrades?",
        a: "Yes. Our Renovation & Refurbishment team handles repairs, structural alterations, MEP upgrades, and full interior/exterior finishes.",
      },
    ],
  },
];

/** Convenience lookup by slug */
export const projectsBySlug: Record<string, Project> = Object.fromEntries(
  projects.map((p) => [p.slug, p])
);

/** Helper to get project by slug */
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsBySlug[slug];
}

/** Helper to get related projects excluding current */
export function getRelatedProjects(slug: string, limit: number = 3): Project[] {
  const current = projectsBySlug[slug];
  if (!current) return projects.slice(0, limit);

  const sameCategory = projects.filter(
    (p) => p.slug !== slug && p.category === current.category
  );
  const otherCategory = projects.filter(
    (p) => p.slug !== slug && p.category !== current.category
  );

  return [...sameCategory, ...otherCategory].slice(0, limit);
}

/** List of all project categories */
export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Commercial",
  "Residential",
  "Civil & Infrastructure",
  "Industrial & Logistics",
  "Healthcare & Institutional",
];
