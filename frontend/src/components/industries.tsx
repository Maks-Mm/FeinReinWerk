//frontend/src/components/industries.tsö

import { industries } from "@/content/industries";
import * as Icons from "lucide-react";

export function Industries() {
  return (
    <section id="industries" className="bg-navy-900 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Industries We Serve
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Built for Industrial Environments
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => {
            const Icon = (Icons as any)[industry.icon] ?? Icons.Building2;
            return (
              <div
                key={industry.slug}
                className="rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <Icon className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {industry.title}
                </h3>
                <p className="text-sm text-white/60">{industry.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}