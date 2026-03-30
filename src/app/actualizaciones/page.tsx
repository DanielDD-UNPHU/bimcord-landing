"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Sparkles, Bug, Zap, ArrowUp } from "lucide-react";

const updates = [
  {
    version: "3.2.0",
    date: "Marzo 2026",
    title: "Nuevo módulo de Ingeniería",
    type: "feature",
    description:
      "Lanzamos el módulo de Ingeniería para seguimiento de obra con registro fotográfico, control de presupuestos y reportes de avance en tiempo real.",
    changes: [
      "Seguimiento de avance de obra con fotos",
      "Control de presupuestos por partida",
      "Cronograma de actividades tipo Gantt",
      "Reportes PDF de avance de obra",
    ],
  },
  {
    version: "3.1.0",
    date: "Febrero 2026",
    title: "Automatización de comisiones",
    type: "improvement",
    description:
      "Mejoras significativas en el cálculo y distribución automática de comisiones para brokers y vendedores.",
    changes: [
      "Cálculo automático de comisiones al cerrar venta",
      "Soporte para Master Broker y sub-brokers",
      "Reportes de comisiones por período",
      "Exportación a Excel de liquidaciones",
    ],
  },
  {
    version: "3.0.1",
    date: "Enero 2026",
    title: "Correcciones y estabilidad",
    type: "fix",
    description:
      "Correcciones de errores reportados por usuarios y mejoras de rendimiento general de la plataforma.",
    changes: [
      "Corrección en generación de cotizaciones PDF",
      "Mejora de rendimiento en carga de dashboard",
      "Fix en filtros de reportes de ventas",
      "Corrección de permisos en roles personalizados",
    ],
  },
  {
    version: "3.0.0",
    date: "Diciembre 2025",
    title: "BIMCORD 3.0 - Rediseño completo",
    type: "feature",
    description:
      "Nueva versión mayor con interfaz completamente rediseñada, mejoras de rendimiento y nuevas funcionalidades en todos los módulos.",
    changes: [
      "Interfaz de usuario completamente nueva",
      "Dashboard personalizable con widgets",
      "Nuevo sistema de notificaciones",
      "App móvil rediseñada",
      "Mejoras de rendimiento del 300%",
    ],
  },
  {
    version: "2.8.0",
    date: "Noviembre 2025",
    title: "Integración con pasarelas de pago",
    type: "feature",
    description:
      "Nuevas integraciones con pasarelas de pago para cobros automáticos y recurrentes.",
    changes: [
      "Integración con Stripe",
      "Cobros recurrentes automáticos",
      "Portal de pago para clientes",
      "Notificaciones de pago por WhatsApp",
    ],
  },
  {
    version: "2.7.0",
    date: "Octubre 2025",
    title: "Mejoras en reportes",
    type: "improvement",
    description:
      "Nuevos reportes avanzados y mejoras en la exportación de datos para análisis empresarial.",
    changes: [
      "Reportes de ventas por período personalizable",
      "Análisis de conversión de leads",
      "Exportación avanzada a Excel",
      "Reportes de inventario consolidado",
    ],
  },
];

const typeConfig = {
  feature: {
    icon: Sparkles,
    label: "Nueva función",
    color: "bg-green-100 text-green-700",
  },
  improvement: {
    icon: ArrowUp,
    label: "Mejora",
    color: "bg-blue-100 text-blue-700",
  },
  fix: {
    icon: Bug,
    label: "Corrección",
    color: "bg-orange-100 text-orange-700",
  },
};

export default function ActualizacionesPage() {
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
                Actualizaciones
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                Mejoramos constantemente. Conoce las últimas novedades, mejoras y
                correcciones de BIMCORD.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Timeline */}
        <section className="py-20">
          <Container>
            <div className="max-w-3xl mx-auto">
              {updates.map((update, i) => {
                const config = typeConfig[update.type as keyof typeof typeConfig];
                const Icon = config.icon;

                return (
                  <motion.div
                    key={update.version}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className="relative pl-8 pb-12 border-l-2 border-gray-200 last:border-0 last:pb-0"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-600 border-2 border-white" />

                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-sm font-mono font-semibold text-gray-900">
                        v{update.version}
                      </span>
                      <span className="text-sm text-gray-500">
                        {update.date}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${config.color}`}
                      >
                        <Icon className="w-3 h-3" />
                        {config.label}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {update.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{update.description}</p>

                    <ul className="space-y-1.5">
                      {update.changes.map((change) => (
                        <li
                          key={change}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <Zap className="w-3.5 h-3.5 text-primary-500 shrink-0 mt-0.5" />
                          {change}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
