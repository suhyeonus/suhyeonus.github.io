export const GITHUB_URL = "https://github.com/suhyeonus";
export const LINKEDIN_URL = "https://www.linkedin.com/in/jeongsuhyeon/";
export const EMAIL_URL = "mailto:112jshjsh@gmail.com";

export const PROFILE = {
  name: "Suhyeon Jeong",
  role: "Frontend Engineer",
  bio: "Building things for the web and writing down what I learn.",
  // Links with an empty href are not rendered.
  links: [
    { label: "GitHub", href: GITHUB_URL },
    { label: "LinkedIn", href: LINKEDIN_URL },
    { label: "Email", href: EMAIL_URL },
  ],
};

export const SITE = {
  name: PROFILE.name,
  description: PROFILE.bio,
  url: "https://suhyeonus.github.io",
};
