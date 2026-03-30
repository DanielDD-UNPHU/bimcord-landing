"use client";

import { useRef, type MouseEvent } from "react";
import {
  Building2,
  TrendingUp,
  Calculator,
  HardHat,
  ShieldCheck,
  Network,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/section";

const features = [
  {
    icon: Building2,
    title: "Proyectos bajo control",
    description:
      "Gestiona proyectos verticales y horizontales. Configura planes de pago, listas de precios con escalamiento y comisiones automáticas desde un solo lugar.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: TrendingUp,
    title: "Pipeline de ventas completo",
    description:
      "Desde la separación hasta el cierre. CRM de clientes, cuentas por cobrar, gestión de agencias y reportes de venta en tiempo real.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Calculator,
    title: "Finanzas en tiempo real",
    description:
      "Contabilidad integrada con plan de cuentas, libro mayor, estados financieros, reportes DGII y gestión de NCF. Todo automático.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: HardHat,
    title: "Seguimiento de obra",
    description:
      "Checklists de obra con aprobaciones, control de asistencia, gestión de contratistas y presupuestos con importación BC3.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: ShieldCheck,
    title: "Cumplimiento sin fricción",
    description:
      "Formularios KYC digitales, verificación de identidad, firmas electrónicas y gestión de certificados. Compliance automatizado.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: Network,
    title: "Escala sin límites",
    description:
      "Multi-tenancy real: empresas, agencias, roles granulares. Una plataforma para toda tu operación, sin importar el tamaño.",
    color: "from-cyan-500 to-blue-600",
  },
];

function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty("--mouse-x", `${x}%`);
    cardRef.current.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}

export function Features() {
  return (
    <Section id="caracteristicas" className="bg-gray-50">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Características
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Todo lo que necesitas,{" "}
            <span className="gradient-text">en un solo lugar</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            BIMCORD integra cada aspecto de tu operación inmobiliaria y
            constructiva en una plataforma unificada.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <SpotlightCard className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-500 h-full">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
