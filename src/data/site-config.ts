export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  email: "alsharef1550mm@gmail.com",
  phone: "0582886606",
  phoneHref: "+966582886606",
  freelanceDoc: "FL-877464499",
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "X", href: "#" },
  ] satisfies SocialLink[],
};
