export interface PersonalInfo {
  name: string;
  headline: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeUrl: string;
  location: string;
  openTo: string;
  domains: string;
  /** Path under /public, e.g. "/headshot.jpg". The hero hides the photo slot when unset. */
  headshotUrl?: string;
  /** Calendly or similar. The contact section hides the call button when unset. */
  bookingUrl?: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Principle {
  title: string;
  body: string;
}

export interface CaseStudy {
  id: string;
  org: string;
  title: string;
  challenge: string;
  role: string;
  outcome: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  scope: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
}

export interface Article {
  title: string;
  url: string;
}

export interface Certification {
  name: string;
  issuer: string;
  /** Exam code, e.g. "AZ-204". Omit when the certificate has none. */
  code?: string;
  year: string;
}

export interface Education {
  university: string;
  location: string;
  year: string;
  course: string;
}
