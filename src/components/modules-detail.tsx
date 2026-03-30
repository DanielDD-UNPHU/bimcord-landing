"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  ShoppingCart,
  Calculator,
  HardHat,
  Check,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, FadeIn } from "@/components/ui/section";

const modules = [
  {
    id: "desarrollo",
    label: "Desarrollo",
    icon: Building2,
    title: "Gestión de Desarrollo Inmobiliario",
    description:
      "Controla cada aspecto de tus proyectos desde la concepción hasta la entrega.",
    features: [
      "Proyectos verticales y horizontales",
      "Planes de pago configurables (prorrateado, intervalos)",
      "Listas de precios con escalamiento automático",
      "Formas de comisión personalizables",
      "InfoPack digital compartible con clientes",
      "Configuración de separación y vencimiento",
    ],
    mockupContent: (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-3 w-32 bg-primary-200 rounded" />
            <div className="h-2 w-20 bg-primary-100 rounded mt-2" />
          </div>
          <div className="h-8 w-24 bg-primary-500 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["Torre A", "Torre B", "Torre C", "Torre D"].map((t, i) => (
            <div key={t} className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
              <div className="w-full h-20 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg mb-3" />
              <p className="text-xs font-semibold text-primary-800">{t}</p>
              <div className="flex items-center gap-1 mt-1">
                <div className="h-1.5 flex-1 bg-primary-200 rounded-full">
                  <div className="h-1.5 bg-primary-500 rounded-full" style={{ width: `${[75, 60, 45, 85][i]}%` }} />
                </div>
                <span className="text-[9px] text-primary-400">{[75, 60, 45, 85][i]}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "ventas",
    label: "Ventas",
    icon: ShoppingCart,
    title: "Pipeline de Ventas Completo",
    description:
      "Gestiona todo el ciclo de venta inmobiliaria, desde la primera visita hasta la entrega de llaves.",
    features: [
      "Pipeline: Separación → Cierre → Post-venta",
      "CRM de clientes (Persona Física y Jurídica)",
      "Cuentas por cobrar (CXC) automatizadas",
      "Gestión de agencias y agentes externos",
      "Reportes de venta en tiempo real",
      "Unidades bloqueadas y rescisiones",
    ],
    mockupContent: (
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: "Leads", count: 45, color: "bg-blue-100 text-blue-700" },
            { label: "Separados", count: 12, color: "bg-yellow-100 text-yellow-700" },
            { label: "Cierre", count: 8, color: "bg-green-100 text-green-700" },
            { label: "Cerradas", count: 67, color: "bg-primary-100 text-primary-700" },
          ].map((stage) => (
            <div key={stage.label} className="text-center p-3 bg-white rounded-xl shadow-sm border border-gray-100">
              <p className={`text-lg font-bold ${stage.color.split(" ")[1]}`}>{stage.count}</p>
              <p className="text-[9px] text-gray-500 mt-1">{stage.label}</p>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-50">
          {[
            { name: "María García", unit: "Apt 12B", status: "Separado", statusColor: "bg-yellow-100 text-yellow-700" },
            { name: "Carlos Reyes", unit: "Apt 5A", status: "Cierre", statusColor: "bg-green-100 text-green-700" },
            { name: "Ana López", unit: "Apt 8C", status: "Pagando", statusColor: "bg-blue-100 text-blue-700" },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-[9px] font-bold text-primary-600">{row.name[0]}</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-800">{row.name}</p>
                  <p className="text-[9px] text-gray-400">{row.unit}</p>
                </div>
              </div>
              <span className={`text-[9px] font-medium px-2 py-0.5 rounded-full ${row.statusColor}`}>
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "contabilidad",
    label: "Contabilidad",
    icon: Calculator,
    title: "Contabilidad Integrada",
    description:
      "Sistema contable completo diseñado para la industria inmobiliaria dominicana.",
    features: [
      "Plan de cuentas configurable",
      "Asientos contables automáticos",
      "Libro Mayor y Libro Diario",
      "Reportes DGII y gestión de NCF",
      "Estados financieros completos",
      "Presupuesto vs Real con análisis de varianza",
    ],
    mockupContent: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-[9px] text-gray-400 uppercase tracking-wider">Ingresos</p>
            <p className="text-lg font-bold text-green-600 mt-1">RD$ 45.2M</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-[9px] text-green-500">+12.5%</span>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-[9px] text-gray-400 uppercase tracking-wider">Egresos</p>
            <p className="text-lg font-bold text-red-500 mt-1">RD$ 28.7M</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-[9px] text-red-500">+3.2%</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs font-semibold text-gray-700 mb-3">Estado de Resultados</p>
          <div className="space-y-2">
            {[
              { label: "Ventas Netas", value: "45,200,000", bold: true },
              { label: "Costo de Ventas", value: "(28,700,000)", bold: false },
              { label: "Utilidad Bruta", value: "16,500,000", bold: true },
              { label: "Gastos Operativos", value: "(4,200,000)", bold: false },
              { label: "Utilidad Neta", value: "12,300,000", bold: true },
            ].map((row) => (
              <div key={row.label} className={`flex justify-between text-[10px] ${row.bold ? "font-semibold text-gray-800 border-t border-gray-100 pt-1" : "text-gray-500"}`}>
                <span>{row.label}</span>
                <span>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "ingenieria",
    label: "Ingeniería",
    icon: HardHat,
    title: "Seguimiento de Obra",
    description:
      "Control total de la ejecución de obra, desde la planificación hasta la entrega.",
    features: [
      "Checklists de obra con flujos de aprobación",
      "Control de asistencia de personal",
      "Registro y gestión de contratistas",
      "Presupuestos con importación de archivos BC3",
      "Roles y equipos por proyecto",
      "Áreas y plantillas configurables",
    ],
    mockupContent: (
      <div className="space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs font-semibold text-gray-700 mb-3">Checklist - Estructura</p>
          <div className="space-y-2">
            {[
              { label: "Cimentación", done: true, progress: 100 },
              { label: "Columnas Nivel 1", done: true, progress: 100 },
              { label: "Losa Nivel 1", done: false, progress: 72 },
              { label: "Columnas Nivel 2", done: false, progress: 30 },
              { label: "Instalaciones eléctricas", done: false, progress: 0 },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded flex items-center justify-center ${item.done ? "bg-green-500" : "border border-gray-300"}`}>
                  {item.done && <Check size={10} className="text-white" />}
                </div>
                <span className={`text-[10px] flex-1 ${item.done ? "text-gray-400 line-through" : "text-gray-700"}`}>
                  {item.label}
                </span>
                <div className="w-16 h-1.5 bg-gray-100 rounded-full">
                  <div
                    className="h-1.5 bg-primary-500 rounded-full"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <span className="text-[9px] text-gray-400 w-8 text-right">{item.progress}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Asistencia hoy", value: "24/28" },
            { label: "Contratistas", value: "6" },
            { label: "Avance global", value: "45%" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 text-center">
              <p className="text-sm font-bold text-primary-700">{stat.value}</p>
              <p className="text-[8px] text-gray-400 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export function ModulesDetail() {
  const [active, setActive] = useState("desarrollo");
  const activeModule = modules.find((m) => m.id === active)!;

  return (
    <Section id="modulos">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Módulos
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Explora cada módulo{" "}
            <span className="gradient-text">en profundidad</span>
          </h2>
          <p className="text-lg text-gray-500">
            Cada módulo está diseñado para integrarse perfectamente con los
            demás.
          </p>
        </FadeIn>

        {/* Pill Nav */}
        <FadeIn className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-gray-100 rounded-full gap-1">
            {modules.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setActive(mod.id)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  active === mod.id
                    ? "text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {active === mod.id && (
                  <motion.div
                    layoutId="pill-bg"
                    className="absolute inset-0 bg-primary-600 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <mod.icon size={16} />
                  <span className="hidden sm:inline">{mod.label}</span>
                </span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Mockup */}
            <div className="order-2 lg:order-1">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-300" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-300" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-300" />
                  </div>
                  <div className="flex-1 bg-white rounded px-3 py-1">
                    <span className="text-[10px] text-gray-400 font-mono">
                      app.bimcord.com/{activeModule.id}
                    </span>
                  </div>
                </div>
                {activeModule.mockupContent}
              </div>
            </div>

            {/* Info */}
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <activeModule.icon size={24} className="text-primary-600" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {activeModule.title}
                </h3>
              </div>
              <p className="text-gray-500 text-lg mb-8">
                {activeModule.description}
              </p>
              <ul className="space-y-4">
                {activeModule.features.map((feat, i) => (
                  <motion.li
                    key={feat}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5 shrink-0">
                      <Check size={12} className="text-green-600" />
                    </div>
                    <span className="text-gray-700">{feat}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </Section>
  );
}
