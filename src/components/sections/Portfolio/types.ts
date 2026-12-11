export interface PortfolioItem {
  title: string;
  category: string;
  color: string;
}

export const projects: PortfolioItem[] = [
  { title: "Meridian Coffee", category: "E-commerce", color: "bg-amber-50" },
  { title: "Flux Fitness", category: "Landing page", color: "bg-sky-50" },
  { title: "Voss Architecture", category: "Custom website", color: "bg-stone-100" },
  { title: "Prism Analytics", category: "Redesign", color: "bg-violet-50" },
];
