"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

function BlurText({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(12px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.12,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

function Counter({
  target,
  suffix = "",
  prefix = "",
  label,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(`${prefix}0${suffix}`);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${prefix}${Math.floor(eased * target).toLocaleString()}${suffix}`);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target, prefix, suffix]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white">{display}</div>
      <p className="text-primary-300 text-sm mt-1 font-medium">{label}</p>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const mockupScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden silk-bg"
    >
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-950/40 via-transparent to-primary-950/60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary-500/10 blur-[120px]" />

      <Container className="relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-primary-200 font-medium">
                Plataforma #1 en LATAM para construcción
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6">
              <BlurText text="Gestiona tu obra." delay={0.4} />
              <br />
              <BlurText text="Controla tus ventas." delay={0.9} />
              <br />
              <span className="gradient-text-animated">
                <BlurText text="Domina tus finanzas." delay={1.4} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2 }}
              className="text-lg md:text-xl text-primary-200 leading-relaxed mb-10 max-w-lg"
            >
              La plataforma todo-en-uno para desarrolladores inmobiliarios y
              empresas de construcción en Latinoamérica.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="white" size="lg" as="a" href="#contacto">
                Solicitar Demo
                <ArrowRight size={18} />
              </Button>
              <Button variant="outline" size="lg" as="a" href="#producto">
                <Play size={18} />
                Ver producto
              </Button>
            </motion.div>
          </div>

          {/* Right: App Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            style={{ y: mockupY, scale: mockupScale }}
            className="relative hidden lg:block"
          >
            <div className="relative" style={{ perspective: "1200px" }}>
              <div
                className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10 bg-gradient-to-br from-primary-800 to-primary-950"
                style={{ transform: "rotateY(-4deg) rotateX(2deg)" }}
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-primary-900/80 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-white/10 rounded-md px-3 py-1 text-xs text-primary-300 font-mono">
                      app.bimcord.com
                    </div>
                  </div>
                </div>
                {/* Simulated dashboard */}
                <div className="p-6 space-y-4 min-h-[380px]">
                  {/* Top bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary-500/30" />
                      <div>
                        <div className="h-3 w-24 bg-white/20 rounded" />
                        <div className="h-2 w-16 bg-white/10 rounded mt-1.5" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 w-8 rounded-lg bg-white/10" />
                      <div className="h-8 w-8 rounded-lg bg-white/10" />
                    </div>
                  </div>
                  {/* Stats cards */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Ventas", value: "RD$24.5M", color: "bg-primary-500/20" },
                      { label: "Unidades", value: "142", color: "bg-green-500/20" },
                      { label: "Clientes", value: "89", color: "bg-purple-500/20" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className={`rounded-xl p-3 ${stat.color}`}
                      >
                        <p className="text-[10px] text-primary-300">{stat.label}</p>
                        <p className="text-sm font-bold text-white mt-0.5">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                  {/* Chart placeholder */}
                  <div className="rounded-xl bg-white/5 p-4">
                    <div className="flex items-end gap-1.5 h-24">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map(
                        (h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: 2 + i * 0.08, duration: 0.6 }}
                            className="flex-1 bg-gradient-to-t from-primary-500 to-primary-400 rounded-sm"
                          />
                        )
                      )}
                    </div>
                  </div>
                  {/* Table rows */}
                  <div className="space-y-2">
                    {[1, 2, 3].map((row) => (
                      <div
                        key={row}
                        className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
                      >
                        <div className="w-6 h-6 rounded-full bg-primary-400/20" />
                        <div className="flex-1">
                          <div className="h-2.5 w-28 bg-white/15 rounded" />
                        </div>
                        <div className="h-5 w-16 bg-green-500/20 rounded-full" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 top-24 bg-white rounded-xl shadow-xl p-3 border border-gray-100"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-green-600 text-xs font-bold">+</span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-900">Nueva venta</p>
                  <p className="text-[9px] text-gray-500">Torre A - Apt 12B</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -right-4 bottom-32 bg-white rounded-xl shadow-xl p-3 border border-gray-100"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-600 text-xs font-bold">$</span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-900">Ingreso</p>
                  <p className="text-[9px] text-gray-500">RD$ 1,250,000</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 py-8 px-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
        >
          <Counter target={500} prefix="+" label="Proyectos gestionados" />
          <Counter target={50} prefix="+" label="Empresas activas" />
          <Counter target={1000} prefix="+" label="Usuarios" />
          <Counter target={99} suffix="%" label="Uptime garantizado" />
        </motion.div>
      </Container>

      {/* Bottom clean edge */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white" />
    </section>
  );
}
