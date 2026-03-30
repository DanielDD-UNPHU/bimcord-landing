"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  BookOpen,
  MessageCircle,
  Mail,
  Phone,
  FileText,
  Video,
  Search,
  ArrowRight,
} from "lucide-react";

const resources = [
  {
    icon: BookOpen,
    title: "Documentación",
    description:
      "Guías completas y tutoriales paso a paso para aprovechar BIMCORD al máximo.",
    href: "/soporte/documentacion",
    cta: "Ver Documentación",
  },
  {
    icon: Video,
    title: "Video Tutoriales",
    description:
      "Aprende visualmente con videos cortos sobre cada funcionalidad de la plataforma.",
    href: "#",
    cta: "Ver Videos",
  },
  {
    icon: FileText,
    title: "Base de Conocimiento",
    description:
      "Artículos detallados sobre configuración, mejores prácticas y solución de problemas.",
    href: "#",
    cta: "Explorar Artículos",
  },
];

const contactMethods = [
  {
    icon: MessageCircle,
    title: "Chat en Vivo",
    description: "Respuesta inmediata durante horario laboral.",
    availability: "Lun-Vie, 8:00 AM - 6:00 PM",
  },
  {
    icon: Mail,
    title: "Correo Electrónico",
    description: "Respuesta en menos de 24 horas hábiles.",
    availability: "soporte@bimcord.com",
  },
  {
    icon: Phone,
    title: "WhatsApp",
    description: "Soporte rápido por mensaje de WhatsApp.",
    availability: "+1 (809) 555-0123",
  },
];

const popularTopics = [
  "¿Cómo crear un nuevo proyecto?",
  "¿Cómo agregar usuarios a mi cuenta?",
  "¿Cómo generar una cotización?",
  "¿Cómo configurar planes de pago?",
  "¿Cómo exportar reportes a Excel?",
  "¿Cómo configurar comisiones?",
  "¿Cómo usar la app móvil?",
  "¿Cómo activar la autenticación 2FA?",
];

export default function SoportePage() {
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
                Centro de Ayuda
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl mx-auto">
                Encuentra respuestas, guías y soporte técnico para sacar el
                máximo provecho de BIMCORD.
              </p>

              {/* Search */}
              <div className="mt-8 max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar en el centro de ayuda..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-lg"
                />
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Resources */}
        <section className="py-16">
          <Container>
            <div className="grid md:grid-cols-3 gap-8">
              {resources.map((resource, i) => (
                <motion.a
                  key={resource.title}
                  href={resource.href}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-primary-300 hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary-600 transition-colors">
                    <resource.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {resource.description}
                  </p>
                  <span className="text-primary-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    {resource.cta}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </motion.a>
              ))}
            </div>
          </Container>
        </section>

        {/* Popular Topics */}
        <section className="py-16 bg-gray-50">
          <Container>
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Preguntas Populares
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
              {popularTopics.map((topic) => (
                <a
                  key={topic}
                  href="#"
                  className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all text-gray-700 hover:text-primary-600"
                >
                  <ArrowRight className="w-4 h-4 shrink-0 text-primary-400" />
                  <span className="text-sm">{topic}</span>
                </a>
              ))}
            </div>
          </Container>
        </section>

        {/* Contact Methods */}
        <section className="py-16">
          <Container>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
              ¿Necesitas hablar con nosotros?
            </h2>
            <p className="text-gray-600 text-center mb-10">
              Nuestro equipo de soporte está aquí para ayudarte.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {contactMethods.map((method, i) => (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="text-center p-6 rounded-xl border border-gray-200"
                >
                  <div className="w-11 h-11 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <method.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {method.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    {method.description}
                  </p>
                  <p className="text-primary-600 text-xs font-medium">
                    {method.availability}
                  </p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Status Link */}
        <section className="py-12 bg-primary-50">
          <Container>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-gray-900">
                  Estado del Sistema
                </h3>
                <p className="text-gray-600 text-sm">
                  Consulta la disponibilidad actual de la plataforma.
                </p>
              </div>
              <Button variant="primary" size="sm" as="a" href="/soporte/estado">
                Ver Estado
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
