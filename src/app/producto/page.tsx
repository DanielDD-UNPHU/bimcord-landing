"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Building2,
  TrendingUp,
  Calculator,
  HardHat,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const modules = [
  {
    icon: Building2,
    title: "Desarrollo",
    description:
      "Gestiona todo el ciclo de vida de tus proyectos inmobiliarios. Desde la planificación inicial hasta la entrega final, controla cada etapa del desarrollo con herramientas especializadas.",
    features: [
      "Control de proyectos y etapas",
      "Gestión de unidades e inventario",
      "Seguimiento de avances",
      "Reportes de desarrollo",
    ],
    color: "bg-blue-500",
  },
  {
    icon: TrendingUp,
    title: "Ventas",
    description:
      "Potencia tu equipo comercial con un CRM diseñado para la industria inmobiliaria. Gestiona leads, clientes, cotizaciones y cierra más ventas con menos esfuerzo.",
    features: [
      "CRM inmobiliario",
      "Gestión de cotizaciones",
      "Comisiones automáticas",
      "Pipeline de ventas",
    ],
    color: "bg-green-500",
  },
  {
    icon: Calculator,
    title: "Contabilidad",
    description:
      "Mantén tus finanzas en orden con un módulo contable integrado. Facturación, cobros, planes de pago y reportes financieros, todo conectado con tus operaciones.",
    features: [
      "Facturación electrónica",
      "Planes de pago flexibles",
      "Cobros automatizados",
      "Reportes financieros",
    ],
    color: "bg-purple-500",
  },
  {
    icon: HardHat,
    title: "Ingeniería",
    description:
      "Controla la ejecución de obras con seguimiento en tiempo real. Gestiona avances, presupuestos de construcción y documentación técnica desde una sola plataforma.",
    features: [
      "Seguimiento de obra",
      "Control de presupuestos",
      "Documentación técnica",
      "Reportes de avance",
    ],
    color: "bg-orange-500",
  },
];

export default function ProductoPage() {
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
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Una plataforma, todo el control
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                BIMCORD integra desarrollo, ventas, contabilidad e ingeniería en
                una sola plataforma diseñada para la industria de construcción e
                inmobiliaria en Latinoamérica.
              </p>
              <div className="mt-8 flex gap-4">
                <Button variant="primary" as="a" href="/contacto">
                  Solicitar Demo
                </Button>
                <Button variant="outline" as="a" href="/modulos">
                  Ver Módulos <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Modules Grid */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                4 módulos, una solución integral
              </h2>
              <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
                Cada módulo está diseñado para resolver los desafíos específicos
                de tu operación, y todos trabajan juntos de forma integrada.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {modules.map((mod, i) => (
                <motion.div
                  key={mod.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow"
                >
                  <div
                    className={`w-12 h-12 ${mod.color} rounded-xl flex items-center justify-center mb-6`}
                  >
                    <mod.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {mod.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {mod.description}
                  </p>
                  <ul className="space-y-2">
                    {mod.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-gray-700 text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-primary-50 py-20">
          <Container>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Descubre lo que BIMCORD puede hacer por tu empresa
              </h2>
              <p className="text-gray-600 mb-8 max-w-xl mx-auto">
                Agenda una demostración personalizada y conoce cómo nuestra
                plataforma se adapta a tu operación.
              </p>
              <Button variant="primary" size="lg" as="a" href="/contacto">
                Solicitar Demo Gratis
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
