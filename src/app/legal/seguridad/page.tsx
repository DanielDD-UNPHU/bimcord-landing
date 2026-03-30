"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Server,
  Eye,
  KeyRound,
  FileCheck,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Encriptación de datos",
    description:
      "Todos los datos se encriptan en tránsito (TLS 1.3) y en reposo (AES-256). Sus datos están protegidos en todo momento.",
  },
  {
    icon: KeyRound,
    title: "Autenticación segura",
    description:
      "Soporte para autenticación de dos factores (2FA), inicio de sesión único (SSO) y políticas de contraseñas robustas.",
  },
  {
    icon: Server,
    title: "Infraestructura en la nube",
    description:
      "Hospedado en servidores de clase mundial con redundancia geográfica, balanceo de carga y alta disponibilidad.",
  },
  {
    icon: Eye,
    title: "Monitoreo 24/7",
    description:
      "Vigilancia continua de la infraestructura con detección de amenazas en tiempo real y respuesta inmediata a incidentes.",
  },
  {
    icon: RefreshCw,
    title: "Respaldos automáticos",
    description:
      "Copias de seguridad automáticas diarias con retención de 30 días. Recuperación de datos rápida ante cualquier contingencia.",
  },
  {
    icon: FileCheck,
    title: "Auditoría completa",
    description:
      "Registro detallado de cada acción en el sistema. Sepa quién hizo qué, cuándo y desde dónde en todo momento.",
  },
  {
    icon: Shield,
    title: "Control de acceso",
    description:
      "Roles y permisos granulares para controlar el acceso a datos sensibles. Principio de mínimo privilegio implementado.",
  },
  {
    icon: AlertTriangle,
    title: "Respuesta a incidentes",
    description:
      "Plan de respuesta a incidentes documentado con tiempos de respuesta definidos y comunicación transparente.",
  },
];

const certifications = [
  {
    title: "SSL/TLS",
    description: "Certificado SSL de grado A+ en todas las conexiones",
  },
  {
    title: "SLA 99.9%",
    description: "Garantía de disponibilidad del servicio",
  },
  {
    title: "GDPR Ready",
    description: "Preparados para cumplimiento de protección de datos",
  },
  {
    title: "Backups diarios",
    description: "Respaldos automáticos con retención de 30 días",
  },
];

export default function SeguridadPage() {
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
                Seguridad
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                La seguridad de sus datos es nuestra prioridad. Conoce las
                medidas que implementamos para proteger tu información.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Security Features */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">
                Seguridad en cada capa
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Implementamos múltiples capas de seguridad para garantizar la
                protección integral de sus datos y operaciones.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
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

        {/* Certifications */}
        <section className="py-16 bg-gray-50">
          <Container>
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
              Estándares y Garantías
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white rounded-xl p-6 text-center border border-gray-200"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{cert.title}</h3>
                  <p className="text-gray-600 text-sm">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Report */}
        <section className="py-16">
          <Container>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Reportar una vulnerabilidad
              </h2>
              <p className="text-gray-600 mb-6">
                Si descubre una vulnerabilidad de seguridad en BIMCORD, le
                agradecemos que nos lo comunique de forma responsable. Contáctenos
                en{" "}
                <a
                  href="mailto:seguridad@bimcord.com"
                  className="text-primary-600 hover:underline font-medium"
                >
                  seguridad@bimcord.com
                </a>
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
