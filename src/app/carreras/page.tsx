"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Briefcase,
  ArrowRight,
  Heart,
  Laptop,
  GraduationCap,
  Coffee,
} from "lucide-react";

const jobs = [
  {
    title: "Desarrollador Full-Stack Senior",
    department: "Ingeniería",
    location: "Santo Domingo, RD",
    type: "Tiempo completo",
    description:
      "Buscamos un ingeniero full-stack con experiencia en React, Next.js y Django para liderar el desarrollo de nuevas funcionalidades.",
  },
  {
    title: "Diseñador UI/UX",
    department: "Diseño",
    location: "Remoto",
    type: "Tiempo completo",
    description:
      "Únete a nuestro equipo de diseño para crear experiencias de usuario excepcionales en web y móvil.",
  },
  {
    title: "Ejecutivo de Ventas B2B",
    department: "Comercial",
    location: "Santo Domingo, RD",
    type: "Tiempo completo",
    description:
      "Responsable de la venta consultiva de BIMCORD a empresas constructoras e inmobiliarias en la región.",
  },
  {
    title: "Desarrollador Mobile (React Native)",
    department: "Ingeniería",
    location: "Remoto",
    type: "Tiempo completo",
    description:
      "Desarrollo y mantenimiento de nuestra app móvil iOS/Android con React Native y TypeScript.",
  },
  {
    title: "Especialista de Soporte Técnico",
    department: "Soporte",
    location: "Santo Domingo, RD",
    type: "Tiempo completo",
    description:
      "Brinda soporte técnico de primer nivel a nuestros clientes, resolviendo consultas y guiando en el uso de la plataforma.",
  },
];

const benefits = [
  {
    icon: Laptop,
    title: "Trabajo flexible",
    description: "Modalidad híbrida o remota según el puesto.",
  },
  {
    icon: GraduationCap,
    title: "Desarrollo profesional",
    description: "Presupuesto anual para cursos y certificaciones.",
  },
  {
    icon: Heart,
    title: "Seguro médico",
    description: "Plan de salud completo para ti y tu familia.",
  },
  {
    icon: Coffee,
    title: "Ambiente increíble",
    description: "Oficina moderna con áreas de descanso y snacks.",
  },
];

export default function CarrerasPage() {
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
                Carreras
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                Construye el futuro de la tecnología inmobiliaria con nosotros.
                Buscamos personas apasionadas que quieran hacer un impacto real.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-gray-50">
          <Container>
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
              Por qué trabajar en BIMCORD
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white rounded-xl p-6 text-center border border-gray-200"
                >
                  <div className="w-11 h-11 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <benefit.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Job Listings */}
        <section className="py-16">
          <Container>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Posiciones Abiertas
            </h2>
            <p className="text-gray-600 mb-8">
              {jobs.length} posiciones disponibles
            </p>

            <div className="space-y-4">
              {jobs.map((job, i) => (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-300 hover:shadow-md transition-all group cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                          {job.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        {job.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors shrink-0" />
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary-50">
          <Container>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                ¿No encuentras tu puesto ideal?
              </h2>
              <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                Envíanos tu CV y cuéntanos cómo puedes aportar al equipo.
                Siempre estamos buscando talento excepcional.
              </p>
              <Button variant="primary" as="a" href="/contacto">
                Enviar Solicitud
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
