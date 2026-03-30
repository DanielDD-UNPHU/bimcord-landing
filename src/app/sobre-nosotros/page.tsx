"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Target, Eye, Heart, MapPin, Users, Rocket } from "lucide-react";

const values = [
  {
    icon: Rocket,
    title: "Innovación",
    description:
      "Desarrollamos tecnología de punta adaptada a las necesidades reales del mercado latinoamericano.",
  },
  {
    icon: Users,
    title: "Cercanía",
    description:
      "Trabajamos mano a mano con nuestros clientes para entender y resolver sus desafíos diarios.",
  },
  {
    icon: Heart,
    title: "Compromiso",
    description:
      "Nos comprometemos con el éxito de cada cliente como si fuera nuestro propio negocio.",
  },
];

const team = [
  {
    name: "Daniel Domínguez",
    role: "CEO & Fundador",
    bio: "Ingeniero de software con visión de transformar la industria inmobiliaria en Latinoamérica a través de la tecnología.",
  },
  {
    name: "Equipo de Desarrollo",
    role: "Ingeniería",
    bio: "Ingenieros full-stack especializados en crear experiencias de usuario excepcionales y sistemas robustos.",
  },
  {
    name: "Equipo Comercial",
    role: "Ventas y Soporte",
    bio: "Profesionales dedicados a acompañar a cada cliente en su proceso de adopción y crecimiento con BIMCORD.",
  },
];

export default function SobreNosotrosPage() {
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
                Sobre Nosotros
              </h1>
              <p className="text-primary-300 text-lg mt-4 max-w-2xl">
                Somos una empresa dominicana construyendo el futuro de la
                tecnología para la industria inmobiliaria y de construcción en
                Latinoamérica.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <Container>
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-primary-50 rounded-2xl p-8"
              >
                <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Nuestra Misión
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Empoderar a las empresas de construcción e inmobiliarias en
                  Latinoamérica con tecnología accesible y poderosa que
                  simplifique sus operaciones, aumente su productividad y acelere
                  su crecimiento.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-primary-50 rounded-2xl p-8"
              >
                <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Nuestra Visión
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Ser la plataforma tecnológica líder en la industria de
                  construcción e inmobiliaria en Latinoamérica, reconocida por
                  transformar la forma en que las empresas gestionan sus proyectos
                  y relaciones comerciales.
                </p>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Nuestros Valores
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Team */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Nuestro Equipo
              </h2>
              <p className="text-gray-600 mt-4">
                Profesionales apasionados por la tecnología y la construcción.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 text-center"
                >
                  <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-600">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-primary-600 text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Origin */}
        <section className="py-20 bg-primary-950">
          <Container>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-primary-400" />
                <span className="text-primary-400 font-medium">
                  Hecho en Rep. Dominicana
                </span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Orgullosamente dominicanos, pensando en Latinoamérica
              </h2>
              <p className="text-primary-300 max-w-2xl mx-auto">
                Desde Santo Domingo, construimos tecnología de clase mundial para
                la industria de construcción e inmobiliaria de toda la región.
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
