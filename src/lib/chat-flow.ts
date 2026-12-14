export interface ChatNode {
  id: string;
  messages: string[];
  options: { label: string; next: string }[];
}

export const chatFlow: Record<string, ChatNode> = {
  welcome: {
    id: "welcome",
    messages: [
      "Hi there! 👋 I'm Mira, your Arcline Build assistant.",
      "How can I help you today?",
    ],
    options: [
      { label: "What services do you offer?", next: "services" },
      { label: "How much does it cost?", next: "pricing" },
      { label: "How does the process work?", next: "process" },
      { label: "I'd like to get in touch", next: "contact" },
    ],
  },

  services: {
    id: "services",
    messages: [
      "We offer end-to-end web solutions. Here's what we can do for you:",
      "🎯 **Planning & Strategy** — Business analysis, website strategy, and content planning",
      "🎨 **Design & Branding** — Custom UI/UX design, brand identity, and visual assets",
      "💻 **Website Building** — Business websites, online stores, booking systems, and CMS",
      "📈 **SEO & Visibility** — Search optimization, Google Maps, and AI search readiness",
      "🔧 **Ongoing Support** — Monthly maintenance, updates, security, and performance",
    ],
    options: [
      { label: "Tell me about pricing", next: "pricing" },
      { label: "How does the process work?", next: "process" },
      { label: "I'd like to get started", next: "contact" },
    ],
  },

  pricing: {
    id: "pricing",
    messages: [
      "We have three website packages:",
      "**Starter** — $1,500 (up to 5 pages)\nPerfect for small businesses needing a professional online presence. Includes custom design, mobile-friendly layout, contact form, and basic SEO.",
      "**Business** — $3,000 (up to 10 pages)\nFor growing businesses. Includes CMS, blog, quote request forms, and SEO optimization.",
      "**Premium** — $5,500 (up to 20 pages)\nFor businesses needing advanced features. Includes online booking, CRM integration, and custom functionality.",
      "We also offer monthly support plans starting at $150/mo.",
      "🎄 **Boxing Day Special** — Up to 25% off! Valid through December 31, 2026.",
    ],
    options: [
      { label: "What's included in support plans?", next: "support" },
      { label: "What services do you offer?", next: "services" },
      { label: "I'd like a custom quote", next: "contact" },
    ],
  },

  support: {
    id: "support",
    messages: [
      "Our monthly support plans:",
      "**Basic** — $150/mo\nSecurity updates, uptime monitoring, monthly backups, and small text/image changes.",
      "**Standard** — $300/mo\nEverything in Basic plus performance optimization, SEO monitoring, and up to 2 hours of content updates.",
      "**Premium** — $500/mo\nEverything in Standard plus priority support, analytics reporting, A/B testing, and up to 5 hours of development.",
    ],
    options: [
      { label: "Tell me about pricing", next: "pricing" },
      { label: "How does the process work?", next: "process" },
      { label: "I'd like to get started", next: "contact" },
    ],
  },

  process: {
    id: "process",
    messages: [
      "Our process is simple and transparent:",
      "**1. Discovery** — We learn your goals, your audience, and what success looks like for you.",
      "**2. Design** — You see the design before a single line of code is written. No surprises.",
      "**3. Build** — We develop your site with clean code and fast performance baked in.",
      "**4. Launch** — We handle deployment, testing, and go live when you're happy.",
      "50% deposit to start, 50% before final delivery.",
    ],
    options: [
      { label: "How much does it cost?", next: "pricing" },
      { label: "What services do you offer?", next: "services" },
      { label: "Let's get started", next: "contact" },
    ],
  },

  contact: {
    id: "contact",
    messages: [
      "We'd love to hear from you! Here's how to reach us:",
      "📧 **Email:** info@arclinebuild.ca",
      "📱 **Phone:** +1 (437) 661-1916",
      "Or scroll down to the contact form on our homepage to send us a message directly.",
      "We typically respond within 24 hours.",
    ],
    options: [
      { label: "What services do you offer?", next: "services" },
      { label: "How much does it cost?", next: "pricing" },
      { label: "Thanks, that's all!", next: "goodbye" },
    ],
  },

  goodbye: {
    id: "goodbye",
    messages: [
      "Thanks for chatting with us! 😊",
      "Feel free to come back anytime. We're here to help you build something great.",
    ],
    options: [
      { label: "Start over", next: "welcome" },
    ],
  },
};
