import Link from "next/link";
import { Logo } from "@/components/common/Logo/Logo";
import { ContactIcons } from "@/components/common/ContactIcons/ContactIcons";
import { footerGroups } from "./types";

export const Footer = () => (
  <footer className="py-16 px-6 border-t border-border">
    <div className="mx-auto max-w-6xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="Arcline Build home">
            <Logo className="h-16 w-auto" />
          </Link>
          <p className="text-sm text-muted mt-3 leading-relaxed max-w-xs">
            Web development studio. Clean code, sharp design, real results.
          </p>
          <ContactIcons className="mt-4" />
        </div>

        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="text-sm font-medium mb-4">{group.title}</p>
            <ul className="space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-border text-sm text-muted">
        &copy; 2026 Arcline Build. All rights reserved.
      </div>
    </div>
  </footer>
);
