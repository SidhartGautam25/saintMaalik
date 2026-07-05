export type ThemeType = "gradient" | "simple";

export interface ThemeConfig {
  credentials: ThemeType;
  academicPrograms: ThemeType;
  welcomeSection: ThemeType;
  lifeAtSMMI: ThemeType;
  directorMessage: ThemeType;
  campusActivities: ThemeType;
  facilities: ThemeType;
  campusGallery: ThemeType;
  faqSection: ThemeType;
}

export const themeConfig: ThemeConfig = {
  // Toggle themes for individual components on the home page
  // Available modes: 'gradient' (colorful dark gradient) or 'simple' (light minimalist)
  credentials: "simple",
  academicPrograms: "gradient",
  welcomeSection: "simple",
  lifeAtSMMI: "gradient",
  directorMessage: "gradient",
  campusActivities: "simple",
  facilities: "gradient",
  campusGallery: "simple",
  faqSection: "simple",
};
