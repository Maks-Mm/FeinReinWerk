//frontend/src/components/services.tsx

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

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = (Icons as any)[service.icon] ?? Icons.Sparkles;
            return (
              <div
                key={service.slug}
                className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-lg"
              >
                <Icon className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 text-lg font-semibold text-navy-900">
                  {service.title}
                </h3>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}