"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Cómo digitalizar tu desarrolladora inmobiliaria en 2026",
    excerpt:
      "Guía paso a paso para llevar tu empresa al siguiente nivel con herramientas tecnológicas que simplifican tus operaciones diarias.",
    category: "Guías",
    date: "25 Mar 2026",
    readTime: "8 min",
  },
  {
    title: "5 errores comunes en la gestión de ventas inmobiliarias",
    excerpt:
      "Identificamos los errores más frecuentes que cometen los equipos de ventas y cómo un CRM especializado puede ayudar a evitarlos.",
    category: "Ventas",
    date: "18 Mar 2026",
    readTime: "6 min",
  },
  {
    title: "Control de obra: por qué el seguimiento manual ya no es suficiente",
    excerpt:
      "La industria de la construcción evoluciona rápidamente. Descubre por qué las hojas de cálculo ya no son la mejor opción para el control de obra.",
    category: "Ingeniería",
    date: "10 Mar 2026",
    readTime: "5 min",
  },
  {
    title: "Automatización de cobros: reduce la morosidad en tus proyectos",
    excerpt:
      "Aprende cómo los cobros automáticos y los recordatorios inteligentes pueden mejorar tu flujo de caja significativamente.",
    category: "Contabilidad",
    date: "2 Mar 2026",
    readTime: "7 min",
  },
  {
    title: "El futuro de la industria inmobiliaria en República Dominicana",
    excerpt:
      "Analizamos las tendencias del mercado inmobiliario dominicano y cómo la tecnología está transformando la industria.",
    category: "Industria",
    date: "22 Feb 2026",
    readTime: "10 min",
  },
  {
    title: "Cómo BIMCORD aumentó las ventas de Constructora XYZ en un 40%",
    excerpt:
      "Caso de éxito: conoce cómo una desarrolladora dominicana transformó su operación comercial con BIMCORD.",
    category: "Casos de Éxito",
    date: "15 Feb 2026",
    readTime: "5 min",
  },
];

const categories = [
  "Todos",
  "Guías",
  "Ventas",
  "Ingeniería",
  "Contabilidad",
  "Industria",
  "Casos de Éxito",
];

export default function BlogPage() {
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
                Blog
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                Artículos, guías y recursos sobre tecnología, construcción e
                industria inmobiliaria en Latinoamérica.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Categories */}
        <section className="border-b border-gray-200">
          <Container>
            <div className="flex gap-2 py-4 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                    cat === "Todos"
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Container>
        </section>

        {/* Posts Grid */}
        <section className="py-16">
          <Container>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, i) => (
                <motion.article
                  key={post.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
                >
                  <div className="h-48 bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center">
                    <span className="text-primary-300 text-5xl font-bold">
                      B
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2 group-hover:text-primary-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
