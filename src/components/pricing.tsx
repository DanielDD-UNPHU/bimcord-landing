"use client";

import { motion } from "framer-motion";
import { Check, Zap, Building2, Crown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    description: "Para desarrolladores independientes que inician.",
    price: "Contactar",
    period: "",
    features: [
      "Hasta 3 proyectos",
      "Módulo de ventas completo",
      "CRM de clientes",
      "Reportes básicos",
      "2 usuarios incluidos",
      "Soporte por email",
    ],
    cta: "Contactar ventas",
    popular: false,
  },
  {
    name: "Professional",
    icon: Building2,
    description: "Para empresas en crecimiento con múltiples proyectos.",
    price: "Contactar",
    period: "",
    features: [
      "Proyectos ilimitados",
      "Ventas + Contabilidad",
      "Módulo de Ingeniería",
      "KYC y Compliance",
      "Gestión de agencias",
      "Hasta 15 usuarios",
      "Reportes avanzados",
      "Soporte prioritario",
    ],
    cta: "Contactar ventas",
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Crown,
    description: "Para grupos corporativos con operaciones complejas.",
    price: "Personalizado",
    period: "",
    features: [
      "Todo en Professional",
      "Multi-empresa",
      "Usuarios ilimitados",
      "API personalizada",
      "Integraciones custom",
      "Onboarding dedicado",
      "SLA garantizado",
      "Account manager",
    ],
    cta: "Hablar con ventas",
    popular: false,
  },
];

export function Pricing() {
  return (
    <Section id="precios" className="bg-gray-50">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Precios
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Planes que se adaptan{" "}
            <span className="gradient-text">a tu escala</span>
          </h2>
          <p className="text-lg text-gray-500">
            Sin sorpresas. Sin contratos largos. Escala tu plan a medida que
            crece tu operación.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-2xl p-8 h-full flex flex-col ${
                  plan.popular
                    ? "bg-primary-950 text-white border-2 border-primary-500 shadow-2xl shadow-primary-500/20"
                    : "bg-white border border-gray-200 hover:border-primary-200 hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                      Más popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      plan.popular
                        ? "bg-primary-500/20"
                        : "bg-primary-50"
                    }`}
                  >
                    <plan.icon
                      size={24}
                      className={
                        plan.popular ? "text-primary-300" : "text-primary-600"
                      }
                    />
                  </div>
                  <h3
                    className={`text-xl font-bold mb-2 ${
                      plan.popular ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm ${
                      plan.popular ? "text-primary-300" : "text-gray-500"
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <span
                    className={`text-3xl font-bold ${
                      plan.popular ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          plan.popular ? "text-primary-400" : "text-green-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.popular ? "text-primary-200" : "text-gray-600"
                        }`}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.popular ? "white" : "primary"}
                  size="md"
                  className="w-full"
                  as="a"
                  href="#contacto"
                >
                  {plan.cta}
                </Button>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
