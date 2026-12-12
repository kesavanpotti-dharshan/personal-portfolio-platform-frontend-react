import {
  Article,
  CaseStudy,
  Certification,
  Education,
  Experience,
  Metric,
  PersonalInfo,
  Principle,
  Testimonial,
} from "./types";

export const PERSONAL_INFO: PersonalInfo = {
  name: "Dharshan Kesavan Potti",
  headline: "Engineering Leader · Financial Services",
  email: "kesavanpotti.dharshan@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/dharshankesavan/",
  githubUrl: "https://github.com/kesavanpotti-dharshan",
  resumeUrl: "/resume/Dharshan_Kesavan_Potti_Resume.pdf",
  location: "Wisconsin, USA",
  openTo: "Hybrid · Remote · Relocation",
  domains: "Insurance, Banking, Wealth",
  headshotUrl: "/headshot.jpg",
};

export const ORGANIZATIONS = [
  "Northwestern Mutual",
  "U.S. Bank",
  "West Bend Insurance",
  "Truist",
  "American Family",
];

export const METRICS: Metric[] = [
  {
    value: "14 yrs",
    label: "Enterprise delivery in financial services and insurance",
  },
  {
    value: "12",
    label: "Legacy apps migrated to .NET 8 on Azure at Northwestern Mutual",
  },
  {
    value: "5",
    label: "Banks and insurers, across onshore and offshore teams",
  },
];

export const PRINCIPLES: Principle[] = [
  {
    title: "Make architecture a shared decision",
    body: "I write the HLDs, then hand teams the reasoning, not just the diagram. DDD, CQRS and Clean Architecture became defaults at Northwestern Mutual because engineers owned them.",
  },
  {
    title: "Ship safely in regulated systems",
    body: "Zero Trust, Entra ID and RBAC from day one; observability with OpenTelemetry before go-live. Modernization should lower risk, not add to it.",
  },
  {
    title: "Grow engineers into leads",
    body: "Mentoring engineers across India and US teams since 2019, with Clean Architecture and SOLID as the shared language for design reviews.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "nm-modernization",
    org: "Northwestern Mutual · 2021–2025",
    title: "Retiring a legacy estate without a freeze",
    challenge:
      "12 Classic ASP and Web Forms apps coupled into one release train, slowing every team.",
    role: "Led the architecture and migration plan to .NET 8 on Azure PaaS; set CI/CD and observability standards.",
    outcome: "All 12 apps now deploy independently.",
  },
  {
    id: "usb-platform",
    org: "U.S. Bank · 2025–2026",
    title: "A container platform teams could trust",
    challenge:
      "Scaling REST services while meeting bank security and audit controls.",
    role: "Architected AKS microservices with Entra ID, RBAC and Service Bus; drove DDD and Clean Architecture.",
    outcome: "Consistent Helm-based deployments with end-to-end observability.",
  },
  {
    id: "wb-adm",
    org: "West Bend Insurance · 2026–now",
    title: "Event-driven insurance workflows",
    challenge:
      "Commercial insurance systems tied together by brittle XML integrations.",
    role: "Designing the target architecture: REST APIs, Saga orchestration, Service Bus and API Management.",
    outcome: "In progress.",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "west-bend",
    company: "West Bend Insurance",
    role: "Advanced Software Engineer",
    period: "Sep 2026 – Present",
    scope: "Architecture for the ADM modernization program.",
  },
  {
    id: "usb",
    company: "U.S. Bank",
    role: "Lead .NET Developer",
    period: "Oct 2025 – Aug 2026",
    scope: "Cloud-native platform on AKS; security and architecture standards.",
  },
  {
    id: "nm-us",
    company: "Northwestern Mutual, Milwaukee",
    role: "Lead .NET Developer",
    period: "Sep 2021 – Sep 2025",
    scope: "Led modernization of 12 legacy applications; mentored engineers.",
  },
  {
    id: "nm-in",
    company: "Northwestern Mutual, Bangalore",
    role: "Lead .NET Developer",
    period: "Oct 2019 – Aug 2021",
    scope:
      "Turned business requirements into HLDs and LLDs; led the front-end team.",
  },
  {
    id: "st",
    company: "SunTrust Bank",
    role: "Senior .NET Developer",
    period: "Oct 2014 – Sep 2019",
    scope: "Led design of enterprise apps and Classic ASP modernization.",
  },
  {
    id: "amfam",
    company: "American Family Insurance",
    role: "Software Engineer",
    period: "Jun 2012 – Sep 2014",
    scope: "Full-SDLC delivery of secure web applications.",
  },
];

/** Shown only when non-empty. Add real quotes, with permission, from LinkedIn recommendations. */
export const TESTIMONIALS: Testimonial[] = [];

/** Shown only when non-empty. */
export const ARTICLES: Article[] = [];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Azure Developer Associate",
    issuer: "Microsoft",
    code: "AZ-204",
    year: "2026",
  },
  {
    name: "Azure AI Fundamentals",
    issuer: "Microsoft",
    code: "AI-900",
    year: "2026",
  },
  {
    name: "Google AI Professional Certificate",
    issuer: "Google",
    year: "2026",
  },
  {
    name: "Azure Fundamentals",
    issuer: "Microsoft",
    code: "AZ-900",
    year: "2021",
  },
];

export const EDUCATION: Education = {
  university: "Vinayaka Missions University",
  location: "Salem, India",
  year: "2012",
  course: "B.E. Computer Science",
};
