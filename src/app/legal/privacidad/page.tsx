"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Información que recopilamos",
    content: `Recopilamos información que usted nos proporciona directamente, como su nombre, dirección de correo electrónico, nombre de empresa, número de teléfono y cualquier otra información que decida compartir al usar nuestros servicios o contactarnos.

También recopilamos información automáticamente cuando usa BIMCORD, incluyendo datos de uso, dirección IP, tipo de navegador, dispositivo utilizado y páginas visitadas.`,
  },
  {
    title: "2. Cómo usamos su información",
    content: `Utilizamos la información recopilada para:

- Proporcionar, mantener y mejorar nuestros servicios
- Procesar transacciones y enviar notificaciones relacionadas
- Enviar comunicaciones de marketing (con su consentimiento)
- Responder a sus consultas y solicitudes de soporte
- Analizar el uso de la plataforma para mejorar la experiencia
- Cumplir con obligaciones legales y regulatorias`,
  },
  {
    title: "3. Compartir información",
    content: `No vendemos su información personal a terceros. Podemos compartir su información en las siguientes circunstancias:

- Con proveedores de servicios que nos ayudan a operar la plataforma
- Cuando sea requerido por ley o autoridades gubernamentales
- Para proteger nuestros derechos, privacidad, seguridad o propiedad
- En caso de fusión, adquisición o venta de activos (con notificación previa)`,
  },
  {
    title: "4. Seguridad de datos",
    content: `Implementamos medidas de seguridad técnicas y organizativas para proteger su información personal contra acceso no autorizado, alteración, divulgación o destrucción. Esto incluye encriptación de datos en tránsito y en reposo, autenticación de dos factores y auditorías de seguridad regulares.`,
  },
  {
    title: "5. Retención de datos",
    content: `Retenemos su información personal durante el tiempo que sea necesario para cumplir con los propósitos descritos en esta política, a menos que la ley requiera o permita un período de retención más largo. Cuando ya no necesitemos su información, la eliminaremos de forma segura.`,
  },
  {
    title: "6. Sus derechos",
    content: `Usted tiene derecho a:

- Acceder a su información personal
- Rectificar datos inexactos
- Solicitar la eliminación de sus datos
- Oponerse al procesamiento de sus datos
- Solicitar la portabilidad de sus datos
- Retirar su consentimiento en cualquier momento

Para ejercer cualquiera de estos derechos, contáctenos en privacidad@bimcord.com.`,
  },
  {
    title: "7. Cookies y tecnologías similares",
    content: `Utilizamos cookies y tecnologías similares para mejorar su experiencia, analizar el tráfico del sitio y personalizar el contenido. Puede gestionar sus preferencias de cookies a través de la configuración de su navegador.`,
  },
  {
    title: "8. Cambios a esta política",
    content: `Podemos actualizar esta política de privacidad periódicamente. Le notificaremos sobre cambios significativos publicando la nueva política en nuestro sitio web y, cuando sea apropiado, enviándole una notificación por correo electrónico.`,
  },
];

export default function PrivacidadPage() {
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
                Política de Privacidad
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
                En BIMCORD, nos comprometemos a proteger su privacidad. Esta
                política describe cómo recopilamos, usamos y protegemos su
                información personal cuando utiliza nuestra plataforma y
                servicios.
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
                  ¿Preguntas sobre privacidad?
                </h3>
                <p className="text-gray-600 text-sm">
                  Contáctenos en{" "}
                  <a
                    href="mailto:privacidad@bimcord.com"
                    className="text-primary-600 hover:underline"
                  >
                    privacidad@bimcord.com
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
