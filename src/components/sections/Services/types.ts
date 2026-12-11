export interface SubService {
  title: string;
  description: string;
}

export interface ServiceCategory {
  number: number;
  title: string;
  icon: string;
  services: SubService[];
}

export const categories: ServiceCategory[] = [
  {
    number: 1,
    title: "Strategy, Branding & Content",
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    services: [
      {
        title: "Business & Website Strategy",
        description:
          "Researching your competitors, understanding your ideal customers, and planning a clear website layout that turns visitors into leads.",
      },
      {
        title: "Brand Identity",
        description:
          "Creating a memorable logo, color scheme, fonts, and style guide so your business looks trustworthy and consistent everywhere.",
      },
      {
        title: "Persuasive Website Writing",
        description:
          "Writing clear, engaging headlines and page copy that explain what you do and convince visitors to buy or book a call.",
      },
      {
        title: "Custom Photos & Videos",
        description:
          "Organizing professional photography, videos, or custom graphics so your site stands out instead of using generic stock photos.",
      },
    ],
  },
  {
    number: 2,
    title: "Design & Customer Experience",
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
    services: [
      {
        title: "Website Blueprints & Previews",
        description:
          "Creating clickable sketches of your pages so you can see and test how the site flows before we build the final version.",
      },
      {
        title: "Custom, Mobile-Friendly Design",
        description:
          "Designing a modern, clean look that works smoothly on phones, tablets, and desktop computers.",
      },
      {
        title: "Reusable Page Templates",
        description:
          "Building a library of matching page sections so you can quickly launch new pages in the future without starting from scratch.",
      },
    ],
  },
  {
    number: 3,
    title: "Website & Online Store Building",
    icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
    services: [
      {
        title: "Business Websites",
        description:
          "Building a fast, reliable website that is easy for your team to log into and update on your own.",
      },
      {
        title: "Online Stores (E-Commerce)",
        description:
          "Setting up an online shop with secure credit card payments, automatic tax calculation, shipping tools, and inventory tracking.",
      },
      {
        title: "Customer Portals & Booking Systems",
        description:
          "Building custom features like appointment schedulers, member-only login areas, or client dashboards.",
      },
      {
        title: "Connecting Your Business Tools",
        description:
          "Linking your website forms directly to your customer database (CRM), email newsletter, or billing software so leads are saved automatically.",
      },
      {
        title: "AI Chat & Smart Assistants",
        description:
          "Adding a 24/7 AI assistant trained on your business to answer customer questions, recommend products, and capture leads while you sleep.",
      },
      {
        title: "Safe Website Upgrades",
        description:
          "Moving your existing content, photos, and web address from an old website to your new one without taking your business offline.",
      },
    ],
  },
  {
    number: 4,
    title: "Getting Found on Google & AI Search",
    icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    services: [
      {
        title: "Search-Friendly Setup",
        description:
          "Making sure your website loads fast and is organized properly behind the scenes so Google can easily read and list your pages.",
      },
      {
        title: "Protecting Your Current Rankings",
        description:
          "Making sure old website links automatically forward to your new pages so you don't lose existing Google traffic or customers.",
      },
      {
        title: "Local & Google Maps Visibility",
        description:
          "Optimizing your Google Business Profile and creating city-specific pages so nearby customers find you first.",
      },
      {
        title: "Monthly Content & Reputation Growth",
        description:
          "Writing helpful blog articles and getting your business mentioned on reputable websites to steadily climb search rankings.",
      },
      {
        title: "AI Search Visibility",
        description:
          "Structuring your business information so tools like ChatGPT and Google AI recommend your company when people ask for services like yours.",
      },
    ],
  },
  {
    number: 5,
    title: "Pre-Launch Testing, Legal Safety & Tracking",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    services: [
      {
        title: "Full Quality Check",
        description:
          "Testing every button, form, checkout step, and page on different phones and web browsers to make sure nothing is broken before launch.",
      },
      {
        title: "Accessibility for All Users",
        description:
          "Making sure people with vision or mobility challenges can easily use your site, which protects your business from accessibility lawsuits.",
      },
      {
        title: "Privacy & Cookie Banners",
        description:
          "Adding the required privacy policies and cookie pop-ups so your site follows customer privacy laws.",
      },
      {
        title: "Visitor & Sales Tracking",
        description:
          "Setting up simple dashboards that show how many people visit your site, where they come from, and which pages bring in the most leads.",
      },
    ],
  },
  {
    number: 6,
    title: "Turning More Visitors Into Customers",
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
    services: [
      {
        title: "Ad Campaign Pages",
        description:
          "Designing focused, distraction-free pages specifically built to convert clicks from your Google, Facebook, or LinkedIn ads into paying customers.",
      },
      {
        title: "Improving Website Results",
        description:
          "Watching where visitors click or leave your site, then testing better headlines or layouts to get you more inquiries from the same traffic.",
      },
    ],
  },
  {
    number: 7,
    title: "Ongoing Care, Security & Support",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
    services: [
      {
        title: "Fast, Secure Website Hosting",
        description:
          "Keeping your website online 24/7 with fast loading speeds, domain renewals, and the security padlock icon visitors trust.",
      },
      {
        title: "Monthly Maintenance & Backups",
        description:
          "Handling behind-the-scenes software updates, daily backups, and security monitoring to prevent hacks or crashes.",
      },
      {
        title: "On-Demand Updates",
        description:
          "Giving you a dedicated support team each month to add new pages, update photos, or make changes whenever you need them.",
      },
      {
        title: "Easy Video Training",
        description:
          "Recording short, step-by-step videos showing your staff how to make simple text and image edits whenever they want.",
      },
    ],
  },
];
