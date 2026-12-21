import { siteConfig } from "./site.ts";

export type SocialIcon =
  | "blog"
  | "github"
  | "linkedin"
  | "x"
  | "youtube"
  | "newsletter"
  | "resume"
  | "email";

export type SocialLink = {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: SocialIcon;
  external: boolean;
};

const links: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@Frostdev7506",
    href: siteConfig.social.github,
    icon: "github",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/neeraj-butola",
    href: siteConfig.social.linkedin,
    icon: "linkedin",
    external: true,
  },
  {
    id: "x",
    label: "X",
    handle: "@frostdev7506",
    href: siteConfig.social.twitter,
    icon: "x",
    external: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@NeerajSSinghButola",
    href: siteConfig.social.youtube,
    icon: "youtube",
    external: true,
  },
  {
    id: "blog",
    label: "Blog",
    handle: `${siteConfig.url.replace(/^https?:\/\//, "")}/blog`,
    href: "/blog",
    icon: "blog",
    external: false,
  },
  {
    id: "newsletter",
    label: "Newsletter",
    handle: "New articles by email",
    href: siteConfig.newsletterUrl,
    icon: "newsletter",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    handle: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: "email",
    external: false,
  },
  {
    id: "resume",
    label: "Résumé",
    handle: "One page, PDF",
    href: siteConfig.resumeUrl,
    icon: "resume",
    external: true,
  },
];

// Newsletter is optional: getNewsletterUrl() returns "" when unset or invalid.
export const socialLinks: readonly SocialLink[] = links.filter((link) => link.href);

export const socialsPage = {
  eyebrow: "Elsewhere",
  bio: "I build web applications and cloud systems, and write about what I learn along the way.",
  hint: "Every link has a QR code for opening it on another device.",
  homeLabel: "Back to the notebook",
};
