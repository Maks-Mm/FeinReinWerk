//frontend/src/components/footer.tsx

import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900 py-12 text-white/70">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="mb-2 text-lg font-bold text-white">{site.name}</p>
            <p className="text-sm">{site.tagline}</p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-white">Company</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#industries" className="hover:text-white">
                  Industries
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-white">Legal</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/imprint" className="hover:text-white">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-white">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>{site.email}</li>
              <li>{site.phone}</li>
              <li>
                {site.address.street}, {site.address.zip} {site.address.city}
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}