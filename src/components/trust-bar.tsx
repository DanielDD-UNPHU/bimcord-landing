"use client";

import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/section";

const partners = [
  "Constructora Alfa",
  "Grupo Inmobiliario Beta",
  "Desarrollos Gamma",
  "Torres del Este",
  "Inmobiliaria Delta",
  "Corporación Omega",
  "Proyectos Sigma",
  "Capital Constructora",
];

export function TrustBar() {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-14 bg-gray-50 border-b border-gray-100">
      <Container>
        <FadeIn>
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-10">
            Empresas que confían en BIMCORD
          </p>
        </FadeIn>
      </Container>
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-gray-50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-gray-50 to-transparent z-10" />
        <div className="marquee-track">
          {doubled.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center shrink-0 mx-8 opacity-30 hover:opacity-70 transition-opacity duration-300"
            >
              <span className="text-gray-900 font-bold text-lg whitespace-nowrap tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
