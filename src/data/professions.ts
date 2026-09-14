export type ProfessionConfig = {
  slug: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  whatTheyDo: string[];
  typicalProjects: string[];
  skills: string[];
  eyebrow: string;
  ctaTitle: string;
  ctaText: string;
  registerLabel: string;
};

export const PROFESSIONS: ProfessionConfig[] = [
  {
    slug: "site-supervisor",
    name: "Site Supervisor",
    icon: "HardHat",
    tagline: "The backbone of every construction site",
    description:
      "Site Supervisors are the on-ground leaders who translate architectural and engineering plans into physical reality. They manage daily labor, enforce safety standards, monitor quality, and coordinate all site activities to keep projects on schedule.",
    whatTheyDo: [
      "Supervise day-to-day site operations",
      "Manage labor teams and subcontractors",
      "Enforce safety protocols and quality checks",
      "Liaise between engineers, clients and workers",
      "Track material usage and site progress",
    ],
    typicalProjects: [
      "Residential buildings & housing colonies",
      "Commercial complexes & malls",
      "Industrial plants & factories",
      "Road & infrastructure projects",
      "Renovation & fit-out works",
    ],
    skills: [
      "Site Management",
      "Labour Supervision",
      "Quality Control",
      "Safety Compliance",
      "Blueprint Reading",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need a Site Supervisor?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Site Supervisors across India.",
    registerLabel: "Register as Site Supervisor",
  },
  {
    slug: "civil-engineer",
    name: "Civil Engineer",
    icon: "BriefcaseBusiness",
    tagline: "Engineering the structures that shape India",
    description:
      "Civil Engineers design, plan and oversee the construction of infrastructure that forms the backbone of modern cities. From structural analysis to project execution, they ensure every structure is safe, durable and built to specification.",
    whatTheyDo: [
      "Design structural and civil systems",
      "Prepare detailed engineering drawings",
      "Supervise construction quality and progress",
      "Conduct soil testing and site surveys",
      "Ensure code compliance and approvals",
    ],
    typicalProjects: [
      "High-rise residential & commercial towers",
      "Bridges, flyovers and roads",
      "Water treatment and drainage systems",
      "Industrial warehouses & factories",
      "Government infrastructure projects",
    ],
    skills: [
      "Structural Design",
      "AutoCAD / Revit",
      "Soil Analysis",
      "Project Supervision",
      "Estimation & BOQ",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need a Civil Engineer?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Civil Engineers across India.",
    registerLabel: "Register as Civil Engineer",
  },
  {
    slug: "architect",
    name: "Architect",
    icon: "PenTool",
    tagline: "Designing spaces with purpose and character",
    description:
      "Architects turn ideas into functional, beautiful and buildable spaces. They develop concepts, prepare drawings, coordinate with consultants and help guide projects from planning through execution.",
    whatTheyDo: [
      "Develop architectural concepts and layouts",
      "Prepare drawings and construction documentation",
      "Coordinate with structural and MEP consultants",
      "Support approvals and statutory compliance",
      "Guide design decisions through project execution",
    ],
    typicalProjects: [
      "Residential homes & apartments",
      "Commercial offices & retail spaces",
      "Hotels, resorts & hospitality projects",
      "Institutional & educational buildings",
      "Renovation and adaptive-reuse projects",
    ],
    skills: [
      "Architectural Design",
      "AutoCAD / Revit",
      "Space Planning",
      "3D Modelling",
      "Construction Documentation",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need an Architect?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Architects across India.",
    registerLabel: "Register as Architect",
  },
  {
    slug: "interior-designer",
    name: "Interior Designer",
    icon: "Sofa",
    tagline: "Transforming interiors into inspiring spaces",
    description:
      "Interior Designers plan and shape interior environments around function, comfort and aesthetics. They work with clients, vendors and site teams to turn design concepts into finished spaces.",
    whatTheyDo: [
      "Create interior concepts and space plans",
      "Select finishes, furniture and materials",
      "Prepare detailed interior drawings",
      "Coordinate vendors and site execution",
      "Manage quality, detailing and design consistency",
    ],
    typicalProjects: [
      "Homes & apartments",
      "Offices & workspaces",
      "Restaurants & cafes",
      "Retail stores & showrooms",
      "Hotels and hospitality interiors",
    ],
    skills: [
      "Space Planning",
      "Interior Styling",
      "AutoCAD / SketchUp",
      "Material Selection",
      "3D Visualization",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need an Interior Designer?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Interior Designers across India.",
    registerLabel: "Register as Interior Designer",
  },
  {
    slug: "project-manager",
    name: "Project Manager",
    icon: "ClipboardList",
    tagline: "Keeping every project moving from plan to completion",
    description:
      "Project Managers coordinate people, budgets, schedules and resources to deliver construction projects successfully. They connect stakeholders and keep the work aligned with scope, quality and deadlines.",
    whatTheyDo: [
      "Plan project schedules and milestones",
      "Coordinate contractors, consultants and teams",
      "Track budgets, resources and procurement",
      "Monitor quality, progress and risks",
      "Report project status to clients and stakeholders",
    ],
    typicalProjects: [
      "Large residential developments",
      "Commercial and office projects",
      "Industrial facilities",
      "Infrastructure programmes",
      "Turnkey construction projects",
    ],
    skills: [
      "Project Planning",
      "Team Coordination",
      "Budget Management",
      "Risk Management",
      "Construction Management",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need a Project Manager?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Project Managers across India.",
    registerLabel: "Register as Project Manager",
  },
  {
    slug: "quantity-surveyor",
    name: "Quantity Surveyor",
    icon: "Calculator",
    tagline: "Keeping construction costs measured and controlled",
    description:
      "Quantity Surveyors manage the commercial and cost side of construction projects. They prepare quantities, estimates and bills while helping clients and project teams make informed financial decisions.",
    whatTheyDo: [
      "Prepare quantity take-offs and estimates",
      "Develop BOQs and cost plans",
      "Evaluate contractor quotations",
      "Track project costs and variations",
      "Support billing and commercial documentation",
    ],
    typicalProjects: [
      "Residential developments",
      "Commercial buildings",
      "Industrial projects",
      "Infrastructure works",
      "Renovation and fit-out projects",
    ],
    skills: [
      "Quantity Take-off",
      "BOQ Preparation",
      "Cost Estimation",
      "Rate Analysis",
      "Billing & Valuation",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need a Quantity Surveyor?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Quantity Surveyors across India.",
    registerLabel: "Register as Quantity Surveyor",
  },
  {
    slug: "mep-engineer",
    name: "MEP Engineer",
    icon: "Zap",
    tagline: "Powering the systems that make buildings work",
    description:
      "MEP Engineers plan and coordinate mechanical, electrical and plumbing systems that support safe, efficient and comfortable buildings. They help integrate building services with the architectural and structural design.",
    whatTheyDo: [
      "Design and coordinate MEP services",
      "Prepare services drawings and layouts",
      "Coordinate installations with site teams",
      "Review testing, commissioning and quality",
      "Support energy efficiency and code compliance",
    ],
    typicalProjects: [
      "Residential towers",
      "Commercial offices",
      "Hospitals and institutions",
      "Hotels and hospitality projects",
      "Industrial and infrastructure facilities",
    ],
    skills: [
      "HVAC Systems",
      "Electrical Systems",
      "Plumbing",
      "AutoCAD / Revit MEP",
      "MEP Coordination",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need an MEP Engineer?",
    ctaText:
      "Post your requirement free of cost and get connected with verified MEP Engineers across India.",
    registerLabel: "Register as MEP Engineer",
  },
  {
    slug: "consultant",
    name: "Consultant",
    icon: "MessageSquare",
    tagline: "Expert guidance for better construction decisions",
    description:
      "Construction Consultants bring specialist knowledge to projects where expert advice can improve planning, design, execution or commercial outcomes. They support clients and project teams with focused professional guidance.",
    whatTheyDo: [
      "Provide specialist project advice",
      "Review plans, specifications and proposals",
      "Identify construction risks and solutions",
      "Support technical and quality decisions",
      "Advise clients throughout project stages",
    ],
    typicalProjects: [
      "Residential and commercial developments",
      "Industrial facilities",
      "Infrastructure projects",
      "Renovation and redevelopment",
      "Specialist construction assignments",
    ],
    skills: [
      "Technical Advisory",
      "Design Review",
      "Construction Audits",
      "Problem Solving",
      "Project Advisory",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need a Consultant?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Consultants across India.",
    registerLabel: "Register as Consultant",
  },
  {
    slug: "3d-visualizer",
    name: "3D Visualizer",
    icon: "Box",
    tagline: "Turning design ideas into realistic visual experiences",
    description:
      "3D Visualizers create detailed digital representations of buildings and interiors. Their work helps clients, architects and project teams understand how a finished space can look before construction is complete.",
    whatTheyDo: [
      "Create architectural 3D models",
      "Produce realistic interior and exterior renders",
      "Develop walkthroughs and visual presentations",
      "Translate drawings into visual concepts",
      "Revise visuals based on design feedback",
    ],
    typicalProjects: [
      "Residential interiors",
      "Architectural presentations",
      "Commercial developments",
      "Real-estate marketing visuals",
      "Landscape and exterior visualization",
    ],
    skills: [
      "3D Modelling",
      "3D Rendering",
      "SketchUp / 3ds Max",
      "Lumion / Enscape",
      "Architectural Visualization",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need a 3D Visualizer?",
    ctaText:
      "Post your requirement free of cost and get connected with verified 3D Visualizers across India.",
    registerLabel: "Register as 3D Visualizer",
  },
  {
    slug: "structural-engineer",
    name: "Structural Engineer",
    icon: "Box",
    tagline: "Designing structures for strength, safety and durability",
    description:
      "Structural Engineers analyse and design the load-bearing systems of buildings and infrastructure. They help ensure structures perform safely under expected loads and meet engineering requirements.",
    whatTheyDo: [
      "Analyse structural loads and systems",
      "Design beams, columns, slabs and foundations",
      "Prepare structural drawings and details",
      "Review structural safety and construction quality",
      "Coordinate structural requirements with project teams",
    ],
    typicalProjects: [
      "Residential and commercial buildings",
      "High-rise structures",
      "Industrial buildings",
      "Bridges and infrastructure",
      "Structural repair and strengthening works",
    ],
    skills: [
      "Structural Analysis",
      "RCC / Steel Design",
      "STAAD / ETABS",
      "AutoCAD",
      "Foundation Design",
    ],
    eyebrow: "About the role",
    ctaTitle: "Need a Structural Engineer?",
    ctaText:
      "Post your requirement free of cost and get connected with verified Structural Engineers across India.",
    registerLabel: "Register as Structural Engineer",
  },
];

export const PROFESSION_BY_SLUG = Object.fromEntries(
  PROFESSIONS.map((profession) => [profession.slug, profession])
) as Record<string, ProfessionConfig>;

export const OTHER_PROFESSIONS = PROFESSIONS.map((profession) => ({
  name: profession.name,
  href: `/professionals/${profession.slug}`,
  icon: profession.icon,
}));
