"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section, FadeIn } from "@/components/ui/section";

function useParallax(value: MotionValue<number>, distance: number) {
  return useTransform(value, [0, 1], [-distance, distance]);
}

export function DashboardPreview() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useParallax(scrollYProgress, 30);

  return (
    <Section id="producto" className="bg-gray-50 overflow-visible">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Producto
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Una interfaz que tu equipo{" "}
            <span className="gradient-text">amará usar</span>
          </h2>
          <p className="text-lg text-gray-500">
            Diseñada para ser intuitiva desde el primer día, sin capacitaciones
            extensas.
          </p>
        </FadeIn>

        <motion.div
          ref={ref}
          style={{ y }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow effect behind */}
          <div className="absolute inset-0 -m-8 bg-gradient-to-r from-primary-500/20 via-primary-400/10 to-primary-500/20 blur-3xl rounded-3xl" />

          {/* Browser mockup */}
          <motion.div
            whileHover={{ rotateY: 2, rotateX: -1, scale: 1.01 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary-900/20 border border-gray-200 bg-white"
            style={{ perspective: "1200px" }}
          >
            {/* Chrome */}
            <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 max-w-md mx-auto">
                <div className="bg-white rounded-lg px-4 py-1.5 text-xs text-gray-400 border border-gray-200 text-center font-mono">
                  https://app.bimcord.com/dashboard
                </div>
              </div>
              <div className="w-16" />
            </div>

            {/* Dashboard content */}
            <div className="flex min-h-[480px]">
              {/* Sidebar */}
              <div className="w-56 bg-primary-950 p-4 space-y-1 shrink-0 hidden md:block">
                <div className="flex items-center gap-2 mb-6 px-2">
                  <div className="w-7 h-7 rounded-lg bg-primary-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">B</span>
                  </div>
                  <span className="text-white text-sm font-semibold">BIMCORD</span>
                </div>
                {[
                  { label: "Dashboard", active: true },
                  { label: "Proyectos", active: false },
                  { label: "Ventas", active: false },
                  { label: "Clientes", active: false },
                  { label: "Contabilidad", active: false },
                  { label: "Ingeniería", active: false },
                  { label: "Reportes", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`px-3 py-2 rounded-lg text-xs font-medium ${
                      item.active
                        ? "bg-primary-600 text-white"
                        : "text-primary-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div className="flex-1 p-6 bg-gray-50">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      Dashboard
                    </h3>
                    <p className="text-[10px] text-gray-400">
                      Resumen general de tu operación
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-7 px-3 bg-white rounded-lg border border-gray-200 text-[10px] text-gray-500 flex items-center">
                      Marzo 2026
                    </div>
                    <div className="h-7 px-3 bg-primary-600 rounded-lg text-[10px] text-white flex items-center font-medium">
                      Exportar
                    </div>
                  </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  {[
                    { label: "Ventas del mes", value: "RD$ 12.5M", change: "+18%", up: true },
                    { label: "Unidades disponibles", value: "47", change: "-3", up: false },
                    { label: "Clientes activos", value: "156", change: "+12", up: true },
                    { label: "Comisiones", value: "RD$ 890K", change: "+5%", up: true },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white rounded-xl p-3 border border-gray-100"
                    >
                      <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                        {stat.label}
                      </p>
                      <p className="text-sm font-bold text-gray-900 mt-1">
                        {stat.value}
                      </p>
                      <span
                        className={`text-[9px] font-medium ${
                          stat.up ? "text-green-500" : "text-red-400"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Chart area */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-700 mb-3">
                      Ventas por proyecto
                    </p>
                    <div className="flex items-end gap-2 h-32">
                      {[55, 70, 45, 85, 60, 90, 50, 78, 65, 92, 72, 88].map(
                        (h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-primary-500 to-primary-300 rounded-sm"
                            style={{ height: `${h}%` }}
                          />
                        )
                      )}
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-700 mb-3">
                      Por estado
                    </p>
                    <div className="space-y-3 mt-4">
                      {[
                        { label: "Vendidas", pct: 65, color: "bg-green-500" },
                        { label: "Separadas", pct: 20, color: "bg-yellow-500" },
                        { label: "Disponibles", pct: 15, color: "bg-gray-300" },
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="flex justify-between text-[9px] text-gray-500 mb-1">
                            <span>{item.label}</span>
                            <span>{item.pct}%</span>
                          </div>
                          <div className="h-1.5 bg-gray-100 rounded-full">
                            <div
                              className={`h-1.5 ${item.color} rounded-full`}
                              style={{ width: `${item.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating annotations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute -right-4 top-32 bg-primary-600 text-white rounded-xl px-4 py-2 text-xs font-medium shadow-lg hidden xl:block"
          >
            Reportes en tiempo real
            <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-primary-600 rotate-45" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="absolute -left-4 bottom-40 bg-green-600 text-white rounded-xl px-4 py-2 text-xs font-medium shadow-lg hidden xl:block"
          >
            KPIs automatizados
            <div className="absolute right-0 top-1/2 translate-x-1 -translate-y-1/2 w-2 h-2 bg-green-600 rotate-45" />
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
