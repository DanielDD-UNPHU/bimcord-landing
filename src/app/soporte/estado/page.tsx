"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Globe,
  Server,
  Smartphone,
  Database,
  Shield,
  Activity,
} from "lucide-react";

const services = [
  {
    name: "Plataforma Web",
    icon: Globe,
    status: "operational",
    uptime: "99.98%",
  },
  {
    name: "API REST",
    icon: Server,
    status: "operational",
    uptime: "99.97%",
  },
  {
    name: "App Móvil (iOS/Android)",
    icon: Smartphone,
    status: "operational",
    uptime: "99.99%",
  },
  {
    name: "Base de Datos",
    icon: Database,
    status: "operational",
    uptime: "99.99%",
  },
  {
    name: "Autenticación",
    icon: Shield,
    status: "operational",
    uptime: "99.99%",
  },
  {
    name: "Notificaciones",
    icon: Activity,
    status: "operational",
    uptime: "99.95%",
  },
];

const incidents = [
  {
    date: "15 Mar 2026",
    title: "Mantenimiento programado - Actualización v3.2",
    status: "resolved",
    description:
      "Mantenimiento programado para despliegue de la versión 3.2.0. Duración estimada: 30 minutos. Impacto mínimo para los usuarios.",
    timeline: [
      { time: "02:00 AM", event: "Inicio del mantenimiento" },
      { time: "02:25 AM", event: "Despliegue completado" },
      { time: "02:30 AM", event: "Servicio restaurado" },
    ],
  },
  {
    date: "28 Feb 2026",
    title: "Latencia elevada en reportes",
    status: "resolved",
    description:
      "Se detectó latencia elevada en la generación de reportes durante hora pico. Se ajustó la capacidad del servidor.",
    timeline: [
      { time: "10:15 AM", event: "Problema detectado" },
      { time: "10:30 AM", event: "Equipo investigando" },
      { time: "11:00 AM", event: "Solución aplicada" },
      { time: "11:05 AM", event: "Rendimiento normalizado" },
    ],
  },
  {
    date: "10 Feb 2026",
    title: "Mantenimiento programado - Migración de base de datos",
    status: "resolved",
    description:
      "Migración planificada de base de datos para mejorar rendimiento. Ventana de mantenimiento de 1 hora.",
    timeline: [
      { time: "01:00 AM", event: "Inicio de migración" },
      { time: "01:45 AM", event: "Migración completada" },
      { time: "02:00 AM", event: "Verificación exitosa" },
    ],
  },
];

const statusConfig = {
  operational: {
    label: "Operativo",
    color: "text-green-600",
    bg: "bg-green-100",
    dot: "bg-green-500",
  },
  degraded: {
    label: "Degradado",
    color: "text-yellow-600",
    bg: "bg-yellow-100",
    dot: "bg-yellow-500",
  },
  outage: {
    label: "Interrupción",
    color: "text-red-600",
    bg: "bg-red-100",
    dot: "bg-red-500",
  },
  resolved: {
    label: "Resuelto",
    color: "text-green-600",
    bg: "bg-green-100",
    dot: "bg-green-500",
  },
};

export default function EstadoPage() {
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
                Estado del Sistema
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl mx-auto">
                Monitoreo en tiempo real de todos los servicios de BIMCORD.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Overall Status */}
        <section className="py-8 border-b border-gray-200">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center justify-center gap-3 py-4 px-6 bg-green-50 rounded-xl"
            >
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              <span className="text-green-800 font-semibold text-lg">
                Todos los sistemas operativos
              </span>
            </motion.div>
          </Container>
        </section>

        {/* Services Status */}
        <section className="py-12">
          <Container>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Servicios
            </h2>
            <div className="space-y-3">
              {services.map((service, i) => {
                const config =
                  statusConfig[service.status as keyof typeof statusConfig];
                return (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <service.icon className="w-5 h-5 text-gray-500" />
                      <span className="font-medium text-gray-900">
                        {service.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500 hidden sm:block">
                        {service.uptime} uptime
                      </span>
                      <span
                        className={`flex items-center gap-1.5 text-sm font-medium ${config.color}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${config.dot}`}
                        />
                        {config.label}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Uptime Bar */}
        <section className="py-8 bg-gray-50">
          <Container>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                Últimos 30 días
              </h2>
              <span className="text-sm text-gray-500">99.98% uptime</span>
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 30 }, (_, i) => (
                <div
                  key={i}
                  className="flex-1 h-8 bg-green-400 rounded-sm first:rounded-l-md last:rounded-r-md hover:bg-green-500 transition-colors"
                  title={`Día ${30 - i}: Operativo`}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>30 días atrás</span>
              <span>Hoy</span>
            </div>
          </Container>
        </section>

        {/* Incidents */}
        <section className="py-12">
          <Container>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Incidentes Recientes
            </h2>
            <div className="space-y-6 max-w-3xl">
              {incidents.map((incident, i) => {
                const config =
                  statusConfig[incident.status as keyof typeof statusConfig];
                return (
                  <motion.div
                    key={incident.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="border border-gray-200 rounded-xl p-6"
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {incident.date}
                      </span>
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}
                      >
                        {config.label}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {incident.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {incident.description}
                    </p>
                    <div className="space-y-2 pl-4 border-l-2 border-gray-200">
                      {incident.timeline.map((entry) => (
                        <div
                          key={entry.time}
                          className="flex items-center gap-3 text-sm"
                        >
                          <span className="text-gray-500 font-mono text-xs w-20 shrink-0">
                            {entry.time}
                          </span>
                          <span className="text-gray-700">{entry.event}</span>
                        </div>
                      ))}
                    </div>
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
