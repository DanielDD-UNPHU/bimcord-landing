"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Cloud,
  FileText,
  Globe,
  Lock,
  Smartphone,
  Users,
  Zap,
  RefreshCw,
  Shield,
  Layers,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Reportes en tiempo real",
    description:
      "Dashboards dinámicos con métricas clave de ventas, finanzas y avances de obra actualizados al instante.",
  },
  {
    icon: Users,
    title: "Gestión de roles y permisos",
    description:
      "Control granular de acceso para cada usuario. Define qué puede ver y hacer cada miembro del equipo.",
  },
  {
    icon: Bell,
    title: "Notificaciones inteligentes",
    description:
      "Alertas automáticas por correo, push y WhatsApp para mantener a tu equipo informado.",
  },
  {
    icon: Cloud,
    title: "100% en la nube",
    description:
      "Accede desde cualquier lugar sin instalaciones. Tus datos siempre seguros y respaldados.",
  },
  {
    icon: Smartphone,
    title: "App móvil nativa",
    description:
      "Aplicación iOS y Android para gestionar tus operaciones desde el campo o la oficina.",
  },
  {
    icon: FileText,
    title: "Documentos automáticos",
    description:
      "Genera contratos, cotizaciones y facturas de forma automática con tus plantillas personalizadas.",
  },
  {
    icon: Globe,
    title: "Multi-proyecto",
    description:
      "Gestiona múltiples desarrollos inmobiliarios desde una sola cuenta con vistas consolidadas.",
  },
  {
    icon: Lock,
    title: "Seguridad empresarial",
    description:
      "Encriptación de datos, autenticación de dos factores y cumplimiento con estándares de la industria.",
  },
  {
    icon: Zap,
    title: "Automatizaciones",
    description:
      "Flujos de trabajo automáticos para cobros, seguimiento de leads y actualización de estados.",
  },
  {
    icon: RefreshCw,
    title: "Integraciones",
    description:
      "Conecta con tus herramientas favoritas: pasarelas de pago, email marketing y más.",
  },
  {
    icon: Shield,
    title: "Auditoría completa",
    description:
      "Registro detallado de cada acción realizada en el sistema para trazabilidad total.",
  },
  {
    icon: Layers,
    title: "API abierta",
    description:
      "API RESTful documentada para integrar BIMCORD con tus sistemas existentes.",
  },
];

export default function CaracteristicasPage() {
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
                Características
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                Herramientas poderosas diseñadas para la industria inmobiliaria y
                de construcción. Todo lo que necesitas, integrado en una sola
                plataforma.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <Container>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="p-6 rounded-2xl border border-gray-200 hover:border-primary-200 hover:shadow-md transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary-100 flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                    <feature.icon className="w-5 h-5 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-primary-950 py-20">
          <Container>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Conoce todas las funcionalidades en acción
              </h2>
              <p className="text-primary-300 mb-8 max-w-xl mx-auto">
                Solicita una demostración guiada y descubre cómo cada
                característica puede optimizar tu operación.
              </p>
              <a
                href="/contacto"
                className="inline-flex items-center gap-2 bg-white text-primary-900 font-semibold px-8 py-4 rounded-full hover:bg-primary-50 transition-colors"
              >
                Solicitar Demo
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
