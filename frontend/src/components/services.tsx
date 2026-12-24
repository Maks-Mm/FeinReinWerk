//frontend/src/components/services.tsx

import { asset } from "@/lib/utils";
import { services } from "@/content/services";
import * as Icons from "lucide-react";

export function Services() {
  return (
    <section id="services" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Our Services
          </p>
          <h2 className="text-3xl font-bold text-navy-900 md:text-4xl">
            Cleaning Solutions for Every Facility
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => {
            const Icon = (Icons as any)[service.icon] ?? Icons.Sparkles;
            return (
              <div
                key={service.slug}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg"
              >
                {/* Bild oben */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                  {service.image ? (
                    <img
                      src={asset(service.image)}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Icon className="h-12 w-12 text-accent/40" />
                    </div>
                  )}
                </div>

                {/* Textbeschreibung unten */}
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <Icon className="h-6 w-6 shrink-0 text-accent" />
                    <h3 className="text-lg font-semibold text-navy-900">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mb-4 text-sm text-gray-600">
                    {service.description}
                  </p>
                  <ul className="space-y-1">
                    {service.features.map((f) => (
                      <li key={f} className="text-sm text-gray-500">
                        · {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}