// Public Formspree form ID (the part after /f/). Override at build time with
// NEXT_PUBLIC_FORMSPREE_FORM_ID; set it to "off" to show the email fallback.
const defaultFormId = "xvkrzrwa";
const rawFormId =
  process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim() || defaultFormId;
const formspreeFormId = /^[A-Za-z0-9]+$/.test(rawFormId) && rawFormId !== "off" ? rawFormId : "";

export const site = {
  name: "Sammy Mati",
  shortName: "SM",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://sammymati.com",
  location: "Nairobi, Kenya",
  email: "sammiekiogora@gmail.com",
  github: "https://github.com/v-sammiekiogora",
  linkedin: "https://www.linkedin.com/in/sammy-mati/",
  autobuddy:
    "https://medium.com/design-bootcamp/ux-case-study-designing-an-auto-garage-mobile-app-4abc11be152f",
  formspreeFormId,
  description:
    "Sammy Mati turns user and customer workflows into solutions that work.",
};

export const waysOfWorking = [
  {
    title: "Start with the problem",
    copy: "Get clear on the real friction before reaching for a feature, framework, or fashionable answer.",
  },
  {
    title: "Follow the evidence",
    copy: "Use behavior, data, research, and close observation to challenge the first explanation.",
  },
  {
    title: "Make complexity visible",
    copy: "Map the system, name the trade-offs, and give teams something concrete to reason about together.",
  },
  {
    title: "Ship and learn",
    copy: "Move from assumptions to something testable, then let what happens next improve the thinking.",
  },
  {
    title: "Stay close to the user",
    copy: "Keep the people using the product present in the room, especially when the work gets abstract.",
  },
];

export const expertise = [
  "Product leadership",
  "Discovery and scoping",
  "Developer experiences",
  "UX and information architecture",
  "Data and AI",
  "Software and QA",
];
