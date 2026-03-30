"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import {
  BookOpen,
  Rocket,
  Settings,
  Building2,
  TrendingUp,
  Calculator,
  HardHat,
  Users,
  ArrowRight,
  Search,
} from "lucide-react";

const sections = [
  {
    icon: Rocket,
    title: "Inicio Rápido",
    description: "Configura tu cuenta y comienza a usar BIMCORD en minutos.",
    articles: [
      "Crear tu cuenta",
      "Configurar tu primera empresa",
      "Invitar usuarios al equipo",
      "Tour por el dashboard",
    ],
  },
  {
    icon: Building2,
    title: "Módulo de Desarrollo",
    description: "Aprende a gestionar proyectos, torres y unidades.",
    articles: [
      "Crear un nuevo proyecto",
      "Configurar torres y niveles",
      "Gestionar unidades e inventario",
      "Mapas de disponibilidad",
    ],
  },
  {
    icon: TrendingUp,
    title: "Módulo de Ventas",
    description: "Domina el CRM y el pipeline de ventas.",
    articles: [
      "Gestionar leads y clientes",
      "Crear cotizaciones",
      "Proceso de separación",
      "Comisiones y brokers",
    ],
  },
  {
    icon: Calculator,
    title: "Módulo de Contabilidad",
    description: "Configura facturación, cobros y planes de pago.",
    articles: [
      "Configurar facturación",
      "Crear planes de pago",
      "Cobros automáticos",
      "Reportes financieros",
    ],
  },
  {
    icon: HardHat,
    title: "Módulo de Ingeniería",
    description: "Controla el avance de obra y presupuestos.",
    articles: [
      "Configurar seguimiento de obra",
      "Registrar avances con fotos",
      "Control de presupuestos",
      "Reportes de avance",
    ],
  },
  {
    icon: Users,
    title: "Administración",
    description: "Gestiona usuarios, roles y configuración general.",
    articles: [
      "Roles y permisos",
      "Configuración de la empresa",
      "Personalizar notificaciones",
      "Seguridad de la cuenta",
    ],
  },
  {
    icon: Settings,
    title: "Integraciones",
    description: "Conecta BIMCORD con otras herramientas.",
    articles: [
      "Pasarelas de pago",
      "API REST (documentación)",
      "Webhooks",
      "Exportación de datos",
    ],
  },
];

export default function DocumentacionPage() {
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
              <div className="flex items-center justify-center gap-2 mb-4">
                <BookOpen className="w-6 h-6 text-primary-400" />
                <span className="text-primary-400 font-medium">Docs</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Documentación
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl mx-auto">
                Guías, tutoriales y referencia técnica para aprovechar BIMCORD
                al máximo.
              </p>

              <div className="mt-8 max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar en la documentación..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-lg"
                />
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Documentation Sections */}
        <section className="py-20">
          <Container>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sections.map((section, i) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <section.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {section.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    {section.description}
                  </p>
                  <ul className="space-y-2">
                    {section.articles.map((article) => (
                      <li key={article}>
                        <a
                          href="#"
                          className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary-600 transition-colors group"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-primary-500" />
                          {article}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* API Reference CTA */}
        <section className="py-16 bg-gray-50">
          <Container>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Referencia de API
              </h2>
              <p className="text-gray-600 mb-6">
                Documentación técnica completa de nuestra API REST para
                desarrolladores que deseen integrar BIMCORD con sus sistemas.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-primary-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-primary-700 transition-colors"
              >
                Ver Referencia de API
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
