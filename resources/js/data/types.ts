export type ProjectLink = {
  type: string;
  href: string;
};

export type Project = {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  activeDevelopment?: boolean;
  description: string;
  technologies: string[];
  links: ProjectLink[];
};

export type Skill = { name: string };

export type SocialLink = { name: string; url: string };

export type PortfolioData = {
  name: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  description: string;
  summary: string;
  avatarUrl: string;
  skills: Skill[];
  contact: {
    email: string;
    tel: string;
    social: {
      GitHub: SocialLink;
      Discord: SocialLink;
      Instagram: SocialLink;
    };
  };
  projects: Project[];
};

export type FieldNotePoint = {
  title: string;
  description: string;
};

export type FieldNotes = {
  quote: string;
  points: FieldNotePoint[];
};
