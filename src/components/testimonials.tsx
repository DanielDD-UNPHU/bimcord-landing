"use client";

import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/section";

const testimonials = [
  {
    name: "Carlos Méndez",
    role: "Director de Proyectos",
    company: "Constructora Alfa",
    quote:
      "BIMCORD transformó la manera en que gestionamos nuestros proyectos. Antes usábamos 5 herramientas diferentes, ahora todo está en un solo lugar. El módulo de contabilidad nos ahorra horas cada semana.",
    rating: 5,
    initials: "CM",
    color: "from-blue-400 to-indigo-500",
  },
  {
    name: "María Fernández",
    role: "Gerente de Ventas",
    company: "Inmobiliaria Delta",
    quote:
      "El pipeline de ventas es increíble. Puedo ver el estado de cada separación, cierre y pago en tiempo real. Mis agentes ahora cierran un 30% más de ventas porque tienen toda la información al alcance.",
    rating: 5,
    initials: "MF",
    color: "from-emerald-400 to-teal-500",
  },
  {
    name: "Roberto Almonte",
    role: "CEO",
    company: "Grupo Inmobiliario Beta",
    quote:
      "La integración de KYC y compliance automatizado nos dio una ventaja competitiva enorme. Nuestros clientes completan todo el proceso digital sin fricción. Es el futuro de la industria.",
    rating: 5,
    initials: "RA",
    color: "from-violet-400 to-purple-500",
  },
];

export function Testimonials() {
  return (
    <Section className="bg-gray-50">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Testimonios
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Lo que dicen{" "}
            <span className="gradient-text">nuestros clientes</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-500 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-600 leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center`}
                  >
                    <span className="text-white text-sm font-bold">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
