/** Public address of the site. Set NEXT_PUBLIC_SITE_URL before building for production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const siteName = "REVAHA ÖZTEKİN";

export const contact = {
  email: "revahaoztekin@gmail.com",
  github: "https://github.com/Revahaztkn",
  linkedin: "https://linkedin.com/in/revaztkn",
} as const;

export const mailLink = (subject?: string, body?: string) => {
  const query = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body)}`,
  ].filter(Boolean);
  return `mailto:${contact.email}${query.length ? `?${query.join("&")}` : ""}`;
};
