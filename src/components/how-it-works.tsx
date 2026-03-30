"use client";

import { motion } from "framer-motion";
import { UserPlus, Settings, Rocket } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/section";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Crea tu cuenta",
    description:
      "Regístrate en minutos. Configura tu empresa, sube tu logo y añade a tu equipo con roles personalizados.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Configura tus proyectos",
    description:
      "Añade tus proyectos, define planes de pago, listas de precios y estructura de comisiones. Todo listo para vender.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Gestiona y escala",
    description:
      "Empieza a gestionar ventas, contabilidad e ingeniería desde un solo lugar. Escala tu operación sin límites.",
  },
];

export function HowItWorks() {
  return (
    <Section className="bg-white">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Cómo funciona
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Operando en{" "}
            <span className="gradient-text">3 simples pasos</span>
          </h2>
          <p className="text-lg text-gray-500">
            Sin instalaciones complicadas. Sin capacitaciones largas.
            Empieza a producir resultados desde el día uno.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-px bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

          {steps.map((step, i) => (
            <StaggerItem key={step.number}>
              <div className="relative text-center">
                {/* Number circle */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative mx-auto mb-8"
                >
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto shadow-lg shadow-primary-500/25">
                    <step.icon size={32} className="text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center border-2 border-white">
                    <span className="text-xs font-bold text-primary-700">
                      {step.number}
                    </span>
                  </div>
                </motion.div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>

                {/* Arrow between steps (mobile) */}
                {i < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-6">
                    <div className="w-px h-8 bg-primary-200" />
                  </div>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
