export type AssetCategory = "render" | "drawing";

export interface ProjectAsset {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: AssetCategory;
  subCategory: string;
  scale?: string;
  width: number;
  height: number;
  originalFile: string;
  /** Whether drawing uses a light drafting ground that fits cleanly on paper */
  lightGround?: boolean;
}

export interface ProjectSpec {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface ArchitecturalProject {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  studioLabel: string;
  typology: string;
  location: string;
  academicYear: string;
  supervisor: string;
  universityId: string;
  shortDescription: string;
  conceptStatement: string;
  spatialStrategy: string[];
  environmentalResponse: string;
  heroImage: string;
  planHighlightImage: string;
  specs: ProjectSpec[];
  assets: ProjectAsset[];
}

export interface FocusDiscipline {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  keyAspects: string[];
}

export interface SkillCategory {
  category: string;
  code: string;
  description: string;
  tools: {
    name: string;
    role: string;
    proficiency: string;
  }[];
}

export const PERSONAL_INFO = {
  name: "Amer Saleh Al Sedran",
  monogram: "A.S.",
  universityId: "445100150",
  institution: "Najran University — College of Engineering",
  academicStanding: "Fourth-Year Architecture Student",
  headline:
    "Architecture Student at Najran University | Creative Architectural Design | 3D Modeling & Visualization",
  bio: "I am a fourth-year Architecture student at Najran University with a passion for creative architectural design and exploring innovative concepts. My interests include architectural design, interior design, urban planning, and 3D visualization. I enjoy transforming ideas into functional and creative spaces while exploring different architectural styles and approaches.",
  location: "Najran, Saudi Arabia",
  email: "l9y2019@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/amer-saleh-al-sedran-640299452/",
  linkedinLabel: "Amer Saleh Al Sedran | LinkedIn",
  pdfFilename: "Amer_Saleh_Al_Sedran_Portfolio.pdf",
  pdfHref: "/Amer_Saleh_Al_Sedran_Portfolio.pdf",
  portfolioEdition: "Architectural Monograph — Selected Studio Works (2024–2026)",
};

export const FOCUS_DISCIPLINES: FocusDiscipline[] = [
  {
    index: "01",
    title: "Architectural Design",
    subtitle: "Form, Program & Spatial Order",
    description:
      "Developing functional civic and educational complexes grounded in clear circulation spines, structural clarity, and climate-responsive regional massing.",
    keyAspects: [
      "Concept & Massing Evolution",
      "Programmatic Zoning",
      "Scale & Proportion Studies",
    ],
  },
  {
    index: "02",
    title: "Interior Design",
    subtitle: "Atmosphere, Light & Human Scale",
    description:
      "Crafting legible interior sequences — from radial learning pods and daylit atriums to acoustic conference plazas that balance openness with enclosure.",
    keyAspects: [
      "Daylit Atrium Planning",
      "Circulation & Wayfinding",
      "Material & Acoustic Harmony",
    ],
  },
  {
    index: "03",
    title: "Urban Planning",
    subtitle: "Context, Access & Landscape",
    description:
      "Integrating large-footprint sites into Najran's urban fabric with segregated vehicular loops, bus drop-off zones, shaded pedestrian plazas, and microclimate planting.",
    keyAspects: [
      "Site & Solar Orientation",
      "Pedestrian-First Plazas",
      "Transit & Parking Flow",
    ],
  },
  {
    index: "04",
    title: "3D Visualization",
    subtitle: "Modeling, Lighting & Presentation",
    description:
      "Translating CAD and BIM geometry into atmospheric exterior renders, orthographic elevation plates, and high-resolution academic presentation boards.",
    keyAspects: [
      "BIM-to-Render Pipelines",
      "Natural Daylight Simulation",
      "Editorial Graphic Boards",
    ],
  },
];

export const SOFTWARE_SKILLS: SkillCategory[] = [
  {
    category: "BIM & Technical Drafting",
    code: "CAD / BIM",
    description: "Construction documentation, floor plans, sections, and area schedules.",
    tools: [
      {
        name: "Autodesk Revit",
        role: "BIM Modeling, Sections & Schedules",
        proficiency: "Primary Workflow",
      },
      {
        name: "AutoCAD",
        role: "2D Technical Drafting & Site Plans",
        proficiency: "Core Drafting",
      },
    ],
  },
  {
    category: "3D Spatial Modeling",
    code: "FORM / MASS",
    description: "Conceptual massing iterations, curved canopies, and facade articulation.",
    tools: [
      {
        name: "Rhinoceros 3D",
        role: "Complex Geometry & Massing Diagrams",
        proficiency: "Conceptual Modeling",
      },
      {
        name: "SketchUp",
        role: "Rapid Volumetric & Site Studies",
        proficiency: "Schematic Studies",
      },
    ],
  },
  {
    category: "Visualization & Rendering",
    code: "LIGHT / VIZ",
    description: "Real-time architectural lighting, landscaping, and photorealistic perspectives.",
    tools: [
      {
        name: "Lumion",
        role: "Exterior Environments & Site Animation",
        proficiency: "Primary Renderer",
      },
      {
        name: "V-Ray",
        role: "Material Fidelity & Studio Lighting",
        proficiency: "Photoreal Studies",
      },
    ],
  },
  {
    category: "Editorial & Post-Production",
    code: "BOARD / PRINT",
    description: "Monograph layout, diagram refinement, and competition board composition.",
    tools: [
      {
        name: "Adobe Photoshop",
        role: "Post-Processing & Atmospheric Compositing",
        proficiency: "Board Graphics",
      },
      {
        name: "Adobe Illustrator & InDesign",
        role: "Vector Diagrams & Portfolio Publishing",
        proficiency: "Editorial Layout",
      },
    ],
  },
];

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: "school-ai-najran",
    number: "01",
    slug: "ai-in-najran-school",
    title: "AI in Najran — Future School Campus",
    subtitle: "Centralized Innovation Hub & Courtyard Educational Complex",
    studioLabel: "Architectural Design 02 — Design No. 2",
    typology: "Educational / Future-Ready School",
    location: "Al Rawdah District, East Najran, Saudi Arabia",
    academicYear: "Design Studio 02 (Fourth-Year Portfolio Selection)",
    supervisor: "Dr. Omar Humaidan",
    universityId: "445100150",
    shortDescription:
      "An innovation-driven educational campus in Al Rawdah District anchored by a central blue-glazed rotunda dome, radiating lecture halls, and sheltered green classroom courtyards.",
    conceptStatement:
      "Conceived under the theme 'AI in Najran', the school organizes contemporary pedagogy around a luminous circular rotunda topped by a sweeping glazed dome. Rather than isolating classrooms along repetitive corridors, a strong east–west architectural spine links an indoor multi-purpose sports hall on the west to radial auditoriums and AI/technology laboratories at the core, continuing eastward into paired courtyard classroom clusters, administration suites, and a communal dining hall.",
    spatialStrategy: [
      "Central Circular Atrium: Acts as the social and intellectual heart of the campus, distributing sightlines and movement radially into tiered lecture halls and collaborative project studios.",
      "Dual Courtyard Classroom Wings: Twin academic bars wrap planted green micro-courtyards that filter harsh desert glare while bringing calm daylight into every classroom.",
      "Clear Circulation Separation: Ceremonial pedestrian walkways and palm-lined plazas occupy the southern and western frontage, isolating dedicated school bus bays and visitor parking to the southeast.",
      "Active Recreation Belt: Both an enclosed indoor court and a fenced outdoor multi-sport court anchor opposite ends of the campus for year-round student athletics.",
    ],
    environmentalResponse:
      "Located in Najran's Al Rawdah transitional zone between urban oasis and desert (continental dry climate, Northwest / Qibla orientation), the building pairs deep horizontal fascia overhangs, perforated parapet screens, and shaded recessed courtyard pockets to mitigate summer heat gain while welcoming cool winter breezes.",
    heroImage: "/images/school/render-04.jpg",
    planHighlightImage: "/images/school/drawing-ground-floor.jpg",
    specs: [
      { label: "Typology", value: "Educational Campus (K–12 / AI Academy)" },
      { label: "Location", value: "Al Rawdah District, East Najran" },
      { label: "Orientation", value: "Northwest (Qibla Alignment)" },
      { label: "Climate Zone", value: "Continental Dry (Hot Summer / Cool Winter)" },
      { label: "Drawing Scales", value: "Site 1:400  |  Plans & Sections 1:200" },
      { label: "Site Area", value: "[XX,XXX m² — Editable Metric]", isPlaceholder: true },
      { label: "Built-Up Area", value: "[XX,XXX m² — Editable Metric]", isPlaceholder: true },
      { label: "Student Capacity", value: "[XXX Students — Editable Metric]", isPlaceholder: true },
    ],
    assets: [
      // 3D Renders (All 12 photos from first_project_school)
      {
        id: "sch-r-04",
        src: "/images/school/render-04.jpg",
        title: "Ceremonial Axial Approach",
        caption: "Front symmetrical view along the central palm-lined promenade toward the blue-glazed rotunda and dome.",
        category: "render",
        subCategory: "Hero Exterior",
        width: 1280,
        height: 720,
        originalFile: "photo_4_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-02",
        src: "/images/school/render-02.jpg",
        title: "Rotunda & Academic Wing Perspective",
        caption: "Low-angle exterior approach highlighting the continuous glazing ribbon and stepped parapet screen.",
        category: "render",
        subCategory: "Exterior View",
        width: 1280,
        height: 720,
        originalFile: "photo_2_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-01",
        src: "/images/school/render-01.jpg",
        title: "Southwest Aerial Overview",
        caption: "Elevated aerial view capturing the indoor sports block on the left, central dome, and street frontage.",
        category: "render",
        subCategory: "Aerial View",
        width: 1280,
        height: 720,
        originalFile: "photo_1_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-03",
        src: "/images/school/render-03.jpg",
        title: "Avenue & Plaza Aerial Perspective",
        caption: "Oblique bird's-eye view connecting the main perimeter road to the landscaped campus forecourt.",
        category: "render",
        subCategory: "Aerial View",
        width: 1280,
        height: 720,
        originalFile: "photo_3_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-05",
        src: "/images/school/render-05.jpg",
        title: "Entrance Forecourt & Reflecting Pool",
        caption: "Eye-level perspective across the paved public court and flanking reflective water basin.",
        category: "render",
        subCategory: "Plaza & Courtyard",
        width: 1280,
        height: 720,
        originalFile: "photo_5_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-06",
        src: "/images/school/render-06.jpg",
        title: "Outdoor Multi-Sport Recreation Court",
        caption: "Student basketball and handball courts bordered by palm groves along the northeast campus edge.",
        category: "render",
        subCategory: "Campus Life",
        width: 1280,
        height: 720,
        originalFile: "photo_6_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-07",
        src: "/images/school/render-07.jpg",
        title: "North Academic Wing & Landscaped Buffer",
        caption: "Lateral perspective showing rhythmic vertical openings, skylight bands, and shaded perimeter paths.",
        category: "render",
        subCategory: "Exterior View",
        width: 1280,
        height: 720,
        originalFile: "photo_7_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-11",
        src: "/images/school/render-11.jpg",
        title: "East Drop-Off & Parking Aerial",
        caption: "Aerial perspective showing the segregated vehicular parking court, school bus lane, and east classroom block.",
        category: "render",
        subCategory: "Aerial & Access",
        width: 1280,
        height: 720,
        originalFile: "photo_11_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-12",
        src: "/images/school/render-12.jpg",
        title: "Northeast Campus & Courts Aerial",
        caption: "Comprehensive northeast aerial linking the sports complex, courtyard skylights, and bus zone.",
        category: "render",
        subCategory: "Aerial & Access",
        width: 1280,
        height: 720,
        originalFile: "photo_12_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-08",
        src: "/images/school/render-08.jpg",
        title: "Top-Down Rendered Roof & Site View",
        caption: "Orthographic bird's-eye render clarifying roof massing, internal garden courts, and circulation axes.",
        category: "render",
        subCategory: "Site Render",
        width: 1280,
        height: 720,
        originalFile: "photo_8_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-09",
        src: "/images/school/render-09.jpg",
        title: "Rendered North Elevation (Night Study)",
        caption: "High-contrast facade elevation study emphasizing the glowing horizontal datum and central dome.",
        category: "render",
        subCategory: "Elevation Render",
        width: 1280,
        height: 720,
        originalFile: "photo_9_2026-12-02_23-42-04.jpg",
      },
      {
        id: "sch-r-10",
        src: "/images/school/render-10.jpg",
        title: "Rendered West Elevation (Night Study)",
        caption: "Isolated lateral study illustrating facade scoring reliefs and pedestrian entrance scale.",
        category: "render",
        subCategory: "Elevation Render",
        width: 1280,
        height: 720,
        originalFile: "photo_10_2026-12-02_23-42-04.jpg",
      },

      // Architectural Drawings, Plans & Diagrams (Extracted from البوستر.pdf)
      {
        id: "sch-d-gf",
        src: "/images/school/drawing-ground-floor.jpg",
        title: "Ground Floor Plan",
        caption: "Full CAD ground floor organizing the west indoor sports hall, central atrium & radial lecture pods, dual courtyard classroom wings, and east dining hall.",
        category: "drawing",
        subCategory: "Floor Plan",
        scale: "Scale 1:200",
        width: 2600,
        height: 1058,
        originalFile: "البوستر.pdf (Ground Floor 1:200)",
        lightGround: true,
      },
      {
        id: "sch-d-site",
        src: "/images/school/drawing-site-plan.jpg",
        title: "Master Site Plan",
        caption: "Annotated site plan with North orientation, bus drop-off bays, parking layout, landscaped courtyards, and sports courts.",
        category: "drawing",
        subCategory: "Site Plan",
        scale: "Scale 1:400",
        width: 2600,
        height: 1208,
        originalFile: "البوستر.pdf (Site Plan 1:400)",
        lightGround: false,
      },
      {
        id: "sch-d-context",
        src: "/images/school/drawing-site-context.jpg",
        title: "Urban Context & Environmental Analysis",
        caption: "Al Rawdah district mapping (East Najran, adjacent to Najran University) overlaid with prevailing wind arrows and solar arc.",
        category: "drawing",
        subCategory: "Site Analysis",
        scale: "Context Map",
        width: 2520,
        height: 1010,
        originalFile: "البوستر.pdf (Site Analysis)",
        lightGround: true,
      },
      {
        id: "sch-d-sec-aa",
        src: "/images/school/drawing-section-aa.jpg",
        title: "Longitudinal Section A–A",
        caption: "Section cutting through the sports wing, domed central rotunda, planted internal courtyards, and east academic wing.",
        category: "drawing",
        subCategory: "Section",
        scale: "Scale 1:200",
        width: 2600,
        height: 119,
        originalFile: "البوستر.pdf (Section A-A 1:200)",
        lightGround: true,
      },
      {
        id: "sch-d-sec-bb",
        src: "/images/school/drawing-section-bb.jpg",
        title: "Cross Section B–B",
        caption: "Transverse cut revealing the parabolic dome ceiling, structural truss plenum, and clerestory-lit classroom bays.",
        category: "drawing",
        subCategory: "Section",
        scale: "Scale 1:200",
        width: 2600,
        height: 333,
        originalFile: "البوستر.pdf (Section B-B 1:200)",
        lightGround: true,
      },
      {
        id: "sch-d-el-n",
        src: "/images/school/drawing-elevation-north.jpg",
        title: "North Elevation",
        caption: "Primary orthographic elevation showing continuous horizontal rhythm, perforated parapet, and glazed rotunda entry.",
        category: "drawing",
        subCategory: "Elevation",
        scale: "Scale 1:200",
        width: 2600,
        height: 117,
        originalFile: "البوستر.pdf (Elevation North 1:200)",
        lightGround: true,
      },
      {
        id: "sch-d-el-s",
        src: "/images/school/drawing-elevation-side.jpg",
        title: "West / Side Elevation",
        caption: "Lateral orthographic facade detailing geometric wall scoring, deep glazing recesses, and dome silhouette.",
        category: "drawing",
        subCategory: "Elevation",
        scale: "Scale 1:200",
        width: 2600,
        height: 312,
        originalFile: "البوستر.pdf (Side Elevation 1:200)",
        lightGround: true,
      },
    ],
  },
  {
    id: "conference-omni-najran",
    number: "02",
    slug: "omni-najran-conference-center",
    title: "OMNI — Najran Conference Center",
    subtitle: "Civic Exhibition Complex & Modular Plenary Forum",
    studioLabel: "Architectural Design 03 — Design 3 (May 2026)",
    typology: "Civic / Conference & Exhibition Center",
    location: "Najran, Saudi Arabia (17.5504351° N, 44.2783161° E)",
    academicYear: "May 2026 — Design Studio 03",
    supervisor: "Dr. Shukri Elbellahy",
    universityId: "445100150",
    shortDescription:
      "A contemporary civic conference and exhibition hub shaped through subtractive courtyard carving and volumetric shifting to orchestrate grand public arrival alongside high-capacity event logistics.",
    conceptStatement:
      "Developed through an explicit four-stage volumetric methodology — Initial Mass, Subtraction, Addition, and Shift & Rotate — the OMNI Najran Conference Center breaks down a monumental civic footprint into legible, human-scaled pavilions. A grand landscaped pedestrian promenade leads directly into a recessed double-height glazed portal, opening onto a 12.60-meter-high central exhibition forum surrounded by breakout rooms, VIP hospitality suites, and modular exhibition halls.",
    spatialStrategy: [
      "Four-Stage Massing Evolution: Carving a central void introduces natural daylight deep into the core, while shifting lateral volumes creates sheltered forecourts and dynamic oblique perspectives.",
      "Central Exhibition & Plenary Atrium: Anchored at the heart of the 1:200 Ground Floor Plan, flanked by dual modular exhibition bays on the east and a dedicated VIP & meeting wing (Rooms 2–17, ranging from 18 m² to 93 m²) on the southwest.",
      "Segregated Back-of-House Logistics: A continuous perimeter service road wraps the complex, routing heavy exhibition freight trucks directly to recessed rear loading docks without crossing visitor drop-off zones.",
      "Vertical Volume Hierarchy: Section cuts document four clear spatial datums (0.00m, +4.60m, +8.60m, and +12.60m) with clerestory roof monitors and vertical solar screens over the main halls.",
    ],
    environmentalResponse:
      "Oriented in response to Najran's intense solar path (17.55° N, 44.27° E), the conference center shields expansive interior halls behind deep charcoal-framed portal recesses, rhythmic vertical facade louvers, and high-level clerestory glazing that admits controlled northern and zenithal daylight.",
    heroImage: "/images/conference/render-02.jpg",
    planHighlightImage: "/images/conference/drawing-ground-floor.png",
    specs: [
      { label: "Typology", value: "Civic Conference & Exhibition Center" },
      { label: "Site Coordinates", value: "17.5504351° N, 44.2783161° E (Najran)" },
      { label: "Section Datums", value: "0.00m / +4.60m / +8.60m / +12.60m" },
      { label: "Plan Breakdown", value: "VIP & Meeting Suites (18–93 m² visible)" },
      { label: "Drawing Scales", value: "Site 1:400  |  Plans & Sections 1:200" },
      { label: "Site Area", value: "[XX,XXX m² — Editable Metric]", isPlaceholder: true },
      { label: "Gross Floor Area", value: "[XX,XXX m² — Editable Metric]", isPlaceholder: true },
      { label: "Plenary Capacity", value: "[X,XXX Delegates — Editable Metric]", isPlaceholder: true },
    ],
    assets: [
      // 3D Renders (All 8 PNGs from second_project_conference_center)
      {
        id: "conf-r-02",
        src: "/images/conference/render-02.jpg",
        title: "Main Arrival Axis & Glazed Portal",
        caption: "Elevated frontal perspective showing the central landscaped promenade, flanking parking courts, and OMNI entrance.",
        category: "render",
        subCategory: "Hero Exterior",
        width: 2400,
        height: 1350,
        originalFile: "Image2.png",
      },
      {
        id: "conf-r-06",
        src: "/images/conference/render-06.jpg",
        title: "Pedestrian Promenade Approach",
        caption: "Eye-level perspective along the symmetrical arrival walk framed by canopy trees and planted turf islands.",
        category: "render",
        subCategory: "Exterior View",
        width: 2400,
        height: 1350,
        originalFile: "Image6.png",
      },
      {
        id: "conf-r-09",
        src: "/images/conference/render-09.jpg",
        title: "Frontal Civic Massing Study",
        caption: "Balanced mid-height perspective highlighting the horizontal proportion, vertical fin bays, and glazed hall.",
        category: "render",
        subCategory: "Exterior View",
        width: 2400,
        height: 1350,
        originalFile: "Image9.png",
      },
      {
        id: "conf-r-03",
        src: "/images/conference/render-03.jpg",
        title: "Southeast Parking & Louvered Gallery",
        caption: "Three-quarter oblique view emphasizing the upper louvered facade screen and rhythmic dark window frames.",
        category: "render",
        subCategory: "Exterior View",
        width: 2400,
        height: 1350,
        originalFile: "Image3.png",
      },
      {
        id: "conf-r-04",
        src: "/images/conference/render-04.jpg",
        title: "Southwest Aerial & Clerestory Roof",
        caption: "Elevated aerial view capturing the stepped exhibition volumes, central skylight monitor, and perimeter tree belt.",
        category: "render",
        subCategory: "Aerial View",
        width: 2400,
        height: 1350,
        originalFile: "Image4.png",
      },
      {
        id: "conf-r-05",
        src: "/images/conference/render-05.jpg",
        title: "Rear Service Loop & Loading Yard",
        caption: "Rear aerial showing dedicated freight truck circulation, loading docks, and central mechanical/service court.",
        category: "render",
        subCategory: "Aerial & Logistics",
        width: 2400,
        height: 1350,
        originalFile: "Image5.png",
      },
      {
        id: "conf-r-07",
        src: "/images/conference/render-07.jpg",
        title: "Rendered North Elevation (Dark Plate)",
        caption: "Isolated frontal elevation study contrasting light stone-cream volumes against charcoal portal frames.",
        category: "render",
        subCategory: "Elevation Render",
        width: 2400,
        height: 1350,
        originalFile: "Image7.png",
      },
      {
        id: "conf-r-08",
        src: "/images/conference/render-08.jpg",
        title: "Rendered East Elevation (Dark Plate)",
        caption: "Isolated lateral elevation study detailing perforated shading screens and secondary service exits.",
        category: "render",
        subCategory: "Elevation Render",
        width: 2400,
        height: 1350,
        originalFile: "Image8.png",
      },

      // Architectural Drawings, Plans & Diagrams (Extracted from 15.pdf)
      {
        id: "conf-d-gf",
        src: "/images/conference/drawing-ground-floor.png",
        title: "Ground Floor Plan",
        caption: "1:200 floor plan organizing the central plenary exhibition hall, modular exhibition bays, VIP wing (Rooms 2–17), and service cores.",
        category: "drawing",
        subCategory: "Floor Plan",
        scale: "Scale 1:200",
        width: 1979,
        height: 1482,
        originalFile: "15.pdf (Ground Floor 1:200)",
        lightGround: true,
      },
      {
        id: "conf-d-site",
        src: "/images/conference/drawing-site-plan.png",
        title: "Master Site Plan",
        caption: "1:400 site layout separating front-of-house arrival parking from the perimeter freight loop and north loading bays.",
        category: "drawing",
        subCategory: "Site Plan",
        scale: "Scale 1:400",
        width: 1763,
        height: 1878,
        originalFile: "15.pdf (Site Plan 1:400)",
        lightGround: false,
      },
      {
        id: "conf-d-massing",
        src: "/images/conference/diagram-massing.png",
        title: "Massing Development Sequence",
        caption: "Four-step morphological diagram: 1. Initial Mass → 2. Courtyard Subtraction → 3. Volume Addition → 4. Shift & Rotate.",
        category: "drawing",
        subCategory: "Concept Diagram",
        scale: "4-Step Study",
        width: 2036,
        height: 640,
        originalFile: "15.pdf (Massing Development)",
        lightGround: true,
      },
      {
        id: "conf-d-axon",
        src: "/images/conference/diagram-axonometric.png",
        title: "Structural & Spatial Axonometric",
        caption: "3D wireframe cutaway illustrating interior structural spans, central hall seating, and site road geometry.",
        category: "drawing",
        subCategory: "Axonometric",
        scale: "3D Cutaway",
        width: 1004,
        height: 532,
        originalFile: "15.pdf (Axonometric Diagram)",
        lightGround: true,
      },
      {
        id: "conf-d-sec-aa",
        src: "/images/conference/drawing-section-aa.png",
        title: "Section A–A",
        caption: "Cross section showing interior heights (0.00m to Level 4 +12.60m), louvered clerestories, and central atrium feature.",
        category: "drawing",
        subCategory: "Section",
        scale: "Scale 1:200",
        width: 1840,
        height: 279,
        originalFile: "15.pdf (Section A-A 1:200)",
        lightGround: true,
      },
      {
        id: "conf-d-sec-bb",
        src: "/images/conference/drawing-section-bb.png",
        title: "Section B–B",
        caption: "Longitudinal section spanning across modular exhibition halls, upper skylight band, and 12.60m plenary volume.",
        category: "drawing",
        subCategory: "Section",
        scale: "Scale 1:200",
        width: 2400,
        height: 252,
        originalFile: "15.pdf (Section B-B 1:200)",
        lightGround: true,
      },
      {
        id: "conf-d-el-n",
        src: "/images/conference/drawing-elevation-north.png",
        title: "North Elevation",
        caption: "Orthographic primary facade showcasing the OMNI glazed lobby, rhythmic vertical mullions, and perforated east gallery.",
        category: "drawing",
        subCategory: "Elevation",
        scale: "Scale 1:200",
        width: 2400,
        height: 211,
        originalFile: "15.pdf (Elevation North 1:200)",
        lightGround: true,
      },
      {
        id: "conf-d-el-e",
        src: "/images/conference/drawing-elevation-east.png",
        title: "East Elevation",
        caption: "Lateral orthographic elevation highlighting screened clerestory apertures and service wing articulation.",
        category: "drawing",
        subCategory: "Elevation",
        scale: "Scale 1:200",
        width: 1714,
        height: 225,
        originalFile: "15.pdf (Elevation East 1:200)",
        lightGround: true,
      },
      {
        id: "conf-d-context",
        src: "/images/conference/diagram-site-context.png",
        title: "Site Context & Geolocation",
        caption: "Site parcel map at 17.5504351° N, 44.2783161° E in Najran, Saudi Arabia, bounded by primary arterial roads.",
        category: "drawing",
        subCategory: "Site Analysis",
        scale: "Location Map",
        width: 744,
        height: 551,
        originalFile: "15.pdf (Site Context)",
        lightGround: true,
      },
      {
        id: "conf-d-sun",
        src: "/images/conference/diagram-sun-path.png",
        title: "Solar Path & Orientation Study",
        caption: "Heliodon azimuth and altitude diagram guiding entrance recess depth and vertical shading louvers.",
        category: "drawing",
        subCategory: "Environmental Study",
        scale: "Solar Diagram",
        width: 478,
        height: 491,
        originalFile: "15.pdf (Sun Path Diagram)",
        lightGround: true,
      },
    ],
  },
];
