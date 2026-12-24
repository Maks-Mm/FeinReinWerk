//frontend/src/components/hero.tsx

import { asset } from "@/lib/utils";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center bg-navy-900 pt-16">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url('${asset("/images/bannerFurMarketingFrauReinigung.jpeg")}')` }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-24">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          Industrial · Commercial · Facility Services
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
          Professional Cleaning for Business
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/70">
          Reliable cleaning solutions for manufacturing, logistics, and
          commercial facilities across Germany.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="#contact"
            className="rounded-md bg-accent px-6 py-3 font-semibold text-navy-900 transition hover:bg-accent/90"
          >
            Request a Quote
          </Link>
          <Link
            href="#services"
            className="rounded-md border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
