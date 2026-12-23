import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Industries } from "@/components/industries";
import { Services } from "@/components/services";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <Industries />
      <About />
      <Contact />
    </main>
  );
}
