"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Aceptación de los Términos",
    content: `Al acceder y utilizar la plataforma BIMCORD, usted acepta estar vinculado por estos Términos de Servicio y todas las leyes y regulaciones aplicables. Si no está de acuerdo con alguno de estos términos, no puede usar nuestros servicios.`,
  },
  {
    title: "2. Descripción del Servicio",
    content: `BIMCORD es una plataforma SaaS (Software como Servicio) diseñada para la gestión integral de empresas de construcción e inmobiliarias. Los servicios incluyen módulos de desarrollo, ventas, contabilidad e ingeniería, junto con aplicaciones móviles y APIs asociadas.`,
  },
  {
    title: "3. Cuentas de Usuario",
    content: `Para usar BIMCORD, debe crear una cuenta proporcionando información precisa y completa. Usted es responsable de:

- Mantener la confidencialidad de sus credenciales de acceso
- Todas las actividades que ocurran bajo su cuenta
- Notificarnos inmediatamente sobre cualquier uso no autorizado
- Asegurar que la información de su cuenta esté actualizada

Nos reservamos el derecho de suspender o cancelar cuentas que violen estos términos.`,
  },
  {
    title: "4. Uso Aceptable",
    content: `Usted se compromete a no:

- Usar el servicio para fines ilegales o no autorizados
- Intentar acceder a sistemas o datos no destinados a usted
- Transmitir virus, malware o código malicioso
- Interferir con el funcionamiento normal de la plataforma
- Copiar, modificar o distribuir el software sin autorización
- Revender o sublicenciar el acceso sin permiso escrito`,
  },
  {
    title: "5. Propiedad Intelectual",
    content: `BIMCORD y todo su contenido, características y funcionalidad son propiedad de BIMCORD y están protegidos por leyes de propiedad intelectual. Usted retiene todos los derechos sobre los datos que ingrese en la plataforma.

Le otorgamos una licencia limitada, no exclusiva, no transferible y revocable para usar la plataforma según los términos de su suscripción.`,
  },
  {
    title: "6. Pagos y Facturación",
    content: `Los planes de suscripción se facturan de forma mensual o anual según su elección. Los precios están sujetos a cambios con notificación previa de 30 días. Los pagos no son reembolsables excepto según lo establecido en nuestra política de reembolsos.

En caso de falta de pago, nos reservamos el derecho de suspender el acceso a la plataforma hasta que se regularice la situación.`,
  },
  {
    title: "7. Disponibilidad del Servicio",
    content: `Nos esforzamos por mantener BIMCORD disponible las 24 horas del día, los 7 días de la semana. Sin embargo, no garantizamos una disponibilidad ininterrumpida. Pueden ocurrir interrupciones planificadas para mantenimiento, las cuales serán comunicadas con anticipación.`,
  },
  {
    title: "8. Limitación de Responsabilidad",
    content: `En la medida permitida por la ley, BIMCORD no será responsable por daños indirectos, incidentales, especiales, consecuentes o punitivos, incluyendo pérdida de beneficios, datos, uso u otras pérdidas intangibles resultantes del uso o la imposibilidad de uso del servicio.`,
  },
  {
    title: "9. Terminación",
    content: `Cualquiera de las partes puede terminar la relación en cualquier momento. Al terminar, su acceso a la plataforma será desactivado. Tendrá un período de 30 días para exportar sus datos antes de que sean eliminados permanentemente de nuestros sistemas.`,
  },
  {
    title: "10. Ley Aplicable",
    content: `Estos términos se rigen por las leyes de la República Dominicana. Cualquier disputa será sometida a la jurisdicción de los tribunales competentes de Santo Domingo, República Dominicana.`,
  },
];

export default function TerminosPage() {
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
                Términos de Servicio
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                Última actualización: Marzo 2026
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Content */}
        <section className="py-16">
          <Container>
            <div className="max-w-3xl mx-auto">
              <p className="text-gray-600 mb-8 leading-relaxed">
                Estos Términos de Servicio regulan el uso de la plataforma
                BIMCORD. Le recomendamos leerlos detenidamente antes de utilizar
                nuestros servicios.
              </p>

              <div className="space-y-10">
                {sections.map((section) => (
                  <div key={section.title}>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">
                      {section.title}
                    </h2>
                    <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">
                  ¿Preguntas sobre estos términos?
                </h3>
                <p className="text-gray-600 text-sm">
                  Contáctenos en{" "}
                  <a
                    href="mailto:legal@bimcord.com"
                    className="text-primary-600 hover:underline"
                  >
                    legal@bimcord.com
                  </a>
                </p>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
