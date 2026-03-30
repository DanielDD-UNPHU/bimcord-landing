"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$99",
    period: "/mes",
    description: "Ideal para desarrolladoras pequeñas con 1-2 proyectos activos.",
    features: [
      "Hasta 2 proyectos activos",
      "5 usuarios incluidos",
      "Módulo de Desarrollo",
      "Módulo de Ventas (básico)",
      "Reportes estándar",
      "Soporte por correo",
      "App móvil",
      "Almacenamiento 10 GB",
    ],
    cta: "Comenzar Prueba Gratis",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$249",
    period: "/mes",
    description:
      "Para empresas en crecimiento que necesitan control total de su operación.",
    features: [
      "Hasta 10 proyectos activos",
      "20 usuarios incluidos",
      "Todos los módulos incluidos",
      "CRM avanzado con automatizaciones",
      "Reportes personalizables",
      "Soporte prioritario",
      "App móvil + API",
      "Almacenamiento 50 GB",
      "Comisiones automáticas",
      "Integraciones de pago",
    ],
    cta: "Comenzar Prueba Gratis",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Contactar",
    period: "",
    description:
      "Para grupos corporativos con múltiples proyectos y equipos grandes.",
    features: [
      "Proyectos ilimitados",
      "Usuarios ilimitados",
      "Todos los módulos incluidos",
      "Personalización avanzada",
      "Reportes a medida",
      "Gerente de cuenta dedicado",
      "SLA garantizado 99.9%",
      "Almacenamiento ilimitado",
      "Onboarding personalizado",
      "Capacitación presencial",
      "Integración con ERP",
    ],
    cta: "Contactar Ventas",
    highlighted: false,
  },
];

const faqs = [
  {
    q: "¿Puedo cambiar de plan en cualquier momento?",
    a: "Sí, puedes subir o bajar de plan cuando quieras. Los cambios se aplican en tu próximo ciclo de facturación.",
  },
  {
    q: "¿Ofrecen prueba gratuita?",
    a: "Sí, ofrecemos 14 días de prueba gratuita en los planes Starter y Professional sin necesidad de tarjeta de crédito.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Aceptamos tarjetas de crédito/débito, transferencia bancaria y pagos por ACH.",
  },
  {
    q: "¿Hay descuento por pago anual?",
    a: "Sí, ofrecemos un 20% de descuento en todos los planes con facturación anual.",
  },
];

export default function PreciosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="bg-primary-950 py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Planes y Precios
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl mx-auto">
                Planes flexibles que crecen con tu empresa. Todos incluyen
                actualizaciones gratuitas y soporte técnico.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Pricing Cards */}
        <section className="py-20">
          <Container>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`rounded-2xl p-8 flex flex-col ${
                    plan.highlighted
                      ? "bg-primary-950 text-white ring-2 ring-primary-500 scale-105"
                      : "bg-white border border-gray-200"
                  }`}
                >
                  {plan.highlighted && (
                    <span className="text-xs font-semibold bg-primary-500 text-white px-3 py-1 rounded-full self-start mb-4">
                      Más Popular
                    </span>
                  )}
                  <h3
                    className={`text-xl font-bold ${
                      plan.highlighted ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <div className="mt-4 mb-2">
                    <span
                      className={`text-4xl font-bold ${
                        plan.highlighted ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-primary-300" : "text-gray-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-8 ${
                      plan.highlighted ? "text-primary-300" : "text-gray-600"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.highlighted
                              ? "text-primary-400"
                              : "text-primary-600"
                          }`}
                        />
                        <span
                          className={
                            plan.highlighted ? "text-primary-100" : "text-gray-700"
                          }
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.highlighted ? "white" : "primary"}
                    className="w-full"
                    as="a"
                    href="/contacto"
                  >
                    {plan.cta}
                  </Button>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-gray-50">
          <Container>
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Preguntas Frecuentes
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="bg-white rounded-xl p-6 border border-gray-200"
                >
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-primary-600" />
                    {faq.q}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2 ml-6">{faq.a}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
