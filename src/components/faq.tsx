"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, FadeIn } from "@/components/ui/section";

const faqs = [
  {
    question: "¿Qué tipo de empresas pueden usar BIMCORD?",
    answer:
      "BIMCORD está diseñado para desarrolladores inmobiliarios, constructoras, promotoras y agencias de venta inmobiliaria. Ya sea que manejes un proyecto o cincuenta, la plataforma se adapta a tu escala.",
  },
  {
    question: "¿Cuánto tiempo toma la implementación?",
    answer:
      "La mayoría de nuestros clientes están operando en menos de una semana. Nuestro equipo te acompaña en la configuración inicial, migración de datos y capacitación del equipo.",
  },
  {
    question: "¿Puedo integrar BIMCORD con otros sistemas?",
    answer:
      "Sí. BIMCORD cuenta con una API RESTful que permite integraciones con sistemas contables, bancarios y de terceros. Para el plan Enterprise ofrecemos integraciones personalizadas.",
  },
  {
    question: "¿Cómo funciona el módulo de contabilidad?",
    answer:
      "Incluye plan de cuentas configurable, asientos contables automáticos, libro mayor, libro diario, estados financieros, y cumplimiento con reportes DGII y gestión de NCF para República Dominicana.",
  },
  {
    question: "¿Mis datos están seguros?",
    answer:
      "Absolutamente. Utilizamos encriptación de extremo a extremo, backups automáticos, y nuestra infraestructura cumple con los más altos estándares de seguridad. Garantizamos 99% de uptime.",
  },
  {
    question: "¿Ofrecen soporte en español?",
    answer:
      "Sí, todo nuestro equipo de soporte es hispanohablante. Ofrecemos soporte por email, WhatsApp y videollamadas según tu plan.",
  },
  {
    question: "¿Puedo probar BIMCORD antes de comprometerme?",
    answer:
      "Ofrecemos una demo personalizada donde nuestro equipo te muestra la plataforma con datos de tu industria. Solicita tu demo sin compromiso.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-5 text-left cursor-pointer group"
      >
        <span className="text-base font-semibold text-gray-900 group-hover:text-primary-600 transition-colors pr-4">
          {question}
        </span>
        <span className="shrink-0 w-8 h-8 rounded-full bg-gray-100 group-hover:bg-primary-100 flex items-center justify-center transition-colors">
          {isOpen ? (
            <Minus size={16} className="text-primary-600" />
          ) : (
            <Plus size={16} className="text-gray-500 group-hover:text-primary-600" />
          )}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-gray-500 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left */}
          <FadeIn>
            <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
              FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
              Preguntas{" "}
              <span className="gradient-text">frecuentes</span>
            </h2>
            <p className="text-lg text-gray-500 mb-8">
              Todo lo que necesitas saber sobre BIMCORD. ¿No encuentras tu
              respuesta?
            </p>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-primary-50 border border-primary-100">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                <span className="text-primary-600 font-bold text-sm">?</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  ¿Tienes otra pregunta?
                </p>
                <a
                  href="#contacto"
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Contáctanos directamente →
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Right - FAQ list */}
          <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === i}
                  onToggle={() =>
                    setOpenIndex(openIndex === i ? null : i)
                  }
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
