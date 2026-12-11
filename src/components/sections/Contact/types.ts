export interface ContactField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
}

export const contactFields: ContactField[] = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
];

export const projectTypes = [
  "Custom website",
  "Landing page",
  "E-commerce",
  "Redesign",
  "Other",
];
