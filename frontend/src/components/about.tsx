//frontend/src/components/about.tsx

import { site } from "@/content/site"; // <-- Diese Zeile war fehlte!

export function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Who We Are
            </p>
            <h2 className="text-3xl font-bold text-navy-900 md:text-4xl">
              A Family Business with Tradition
            </h2>
          </div>
          <div className="space-y-4 text-gray-600">
            <p>
              Founded on decades of industry experience, {site.name} continues a
              long family tradition in the building cleaning trade. We combine
              proven craftsmanship with modern cleaning technology and a
              customer-focused approach.
            </p>
            <p>
              Our mission is simple: flawless service delivery, personal
              contact, and cleaning concepts tailored to your operational needs.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "Reliability and fixed cleaning intervals",
                "Personal contact for every client",
                "Documented quality controls",
                "Flexible scheduling outside production hours",
                "Modern machines and professional methods",
                "Individual cleaning concepts for each facility",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}