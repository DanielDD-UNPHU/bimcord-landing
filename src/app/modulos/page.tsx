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
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const modules = [
  {
    id: "desarrollo",
    icon: Building2,
    title: "Módulo de Desarrollo",
    subtitle: "Gestión integral de proyectos inmobiliarios",
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    textColor: "text-blue-600",
    description:
      "Administra todo el ciclo de vida de tus desarrollos inmobiliarios desde una sola plataforma. Controla proyectos, torres, niveles y unidades con total visibilidad.",
    features: [
      "Creación y configuración de proyectos",
      "Gestión de torres, niveles y unidades",
      "Tipologías y plantas arquitectónicas",
      "Inventario de unidades en tiempo real",
      "Mapas interactivos de disponibilidad",
      "Amenidades y áreas comunes",
      "Documentación del proyecto",
      "Configuración de precios por unidad",
    ],
  },
  {
    id: "ventas",
    icon: TrendingUp,
    title: "Módulo de Ventas",
    subtitle: "CRM inmobiliario y gestión comercial",
    color: "bg-green-500",
    lightColor: "bg-green-50",
    textColor: "text-green-600",
    description:
      "Potencia tu equipo de ventas con herramientas diseñadas para el mercado inmobiliario. Desde la captación del lead hasta el cierre de la venta.",
    features: [
      "CRM con pipeline visual",
      "Gestión de leads y clientes",
      "Cotizaciones automáticas",
      "Separaciones y apartados",
      "Cálculo automático de comisiones",
      "Gestión de brokers externos",
      "Reportes de ventas en tiempo real",
      "Historial completo del cliente",
    ],
  },
  {
    id: "contabilidad",
    icon: Calculator,
    title: "Módulo de Contabilidad",
    subtitle: "Finanzas y cobros automatizados",
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    textColor: "text-purple-600",
    description:
      "Mantén el control financiero de tus proyectos con facturación, cobros y reportes integrados con tu operación de ventas.",
    features: [
      "Facturación electrónica",
      "Planes de pago personalizables",
      "Cobros recurrentes automáticos",
      "Control de cuentas por cobrar",
      "Recibos y comprobantes digitales",
      "Reportes financieros detallados",
      "Integración con pasarelas de pago",
      "Conciliación bancaria",
    ],
  },
  {
    id: "ingenieria",
    icon: HardHat,
    title: "Módulo de Ingeniería",
    subtitle: "Seguimiento y control de obra",
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    textColor: "text-orange-600",
    description:
      "Supervisa la ejecución de tus obras con herramientas de seguimiento en tiempo real. Conecta el avance de obra con tus ventas y finanzas.",
    features: [
      "Seguimiento de avance de obra",
      "Control de presupuestos",
      "Gestión de contratistas",
      "Registro fotográfico de avances",
      "Cronograma de actividades",
      "Control de materiales",
      "Reportes de avance por proyecto",
      "Alertas de desviaciones",
    ],
  },
];

export default function ModulosPage() {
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
                Módulos
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                Conoce en detalle cada módulo de BIMCORD. Todos trabajan juntos
                para darte una visión completa de tu operación.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Modules */}
        {modules.map((mod, i) => (
          <section
            key={mod.id}
            id={mod.id}
            className={`py-20 ${i % 2 === 1 ? "bg-gray-50" : "bg-white"}`}
          >
            <Container>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid lg:grid-cols-2 gap-12 items-start"
              >
                <div>
                  <div
                    className={`w-14 h-14 ${mod.color} rounded-2xl flex items-center justify-center mb-6`}
                  >
                    <mod.icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {mod.title}
                  </h2>
                  <p className={`text-sm font-medium ${mod.textColor} mb-4`}>
                    {mod.subtitle}
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    {mod.description}
                  </p>
                  <Button variant="primary" size="sm" as="a" href="/contacto">
                    Solicitar Demo <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>

                <div className={`${mod.lightColor} rounded-2xl p-8`}>
                  <h3 className="font-semibold text-gray-900 mb-6">
                    Funcionalidades principales
                  </h3>
                  <ul className="space-y-3">
                    {mod.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 text-gray-700"
                      >
                        <CheckCircle2
                          className={`w-5 h-5 ${mod.textColor} shrink-0 mt-0.5`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </Container>
          </section>
        ))}

        {/* CTA */}
        <section className="bg-primary-950 py-20">
          <Container>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Todos los módulos, un solo precio
              </h2>
              <p className="text-primary-300 mb-8 max-w-xl mx-auto">
                No pagues por módulos individuales. BIMCORD incluye todo lo que
                necesitas en cada plan.
              </p>
              <Button variant="white" size="lg" as="a" href="/precios">
                Ver Precios
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
