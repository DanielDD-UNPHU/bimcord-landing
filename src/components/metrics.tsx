"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section, FadeIn } from "@/components/ui/section";

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  label,
  description,
  delay = 0,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(`${prefix}0${suffix}`);

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      const duration = 2500;
      const startTime = Date.now();
      const step = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(eased * target);
        setDisplay(`${prefix}${current.toLocaleString()}${suffix}`);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [isInView, target, prefix, suffix, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl font-bold mb-2">
        <span className="gradient-text-animated">{display}</span>
      </div>
      <p className="text-white font-semibold text-lg mb-1">{label}</p>
      <p className="text-primary-400 text-sm">{description}</p>
    </motion.div>
  );
}

export function Metrics() {
  return (
    <Section id="metricas" dark className="silk-bg">
      {/* Top gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-950/60 via-transparent to-primary-950/60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/5 blur-[100px]" />

      <Container className="relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Números que hablan
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            La confianza de nuestros clientes{" "}
            <span className="gradient-text-animated">en datos</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <AnimatedCounter
            target={500}
            prefix="+"
            label="Proyectos"
            description="Gestionados exitosamente"
            delay={0}
          />
          <AnimatedCounter
            target={2500}
            prefix="+"
            label="Unidades vendidas"
            description="A través de la plataforma"
            delay={0.15}
          />
          <AnimatedCounter
            target={150}
            prefix="+"
            label="Empresas"
            description="Confían en BIMCORD"
            delay={0.3}
          />
          <AnimatedCounter
            target={99}
            suffix="%"
            label="Uptime"
            description="Disponibilidad garantizada"
            delay={0.45}
          />
        </div>
      </Container>
    </Section>
  );
}
