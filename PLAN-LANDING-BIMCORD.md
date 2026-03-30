# Plan Landing Page Corporativa - BIMCORD

## Visión General

Landing page corporativa para **BIMCORD**, un software enterprise de gestión de construcción y CRM inmobiliario. La web debe transmitir **profesionalismo, solidez y tecnología moderna** — como lo haría una startup SaaS seria en el mercado latinoamericano de construcción.

---

## Stack Tecnológico

| Tecnología | Versión / Notas |
|---|---|
| **Next.js** | App Router (v15+) |
| **TypeScript** | Strict mode |
| **Tailwind CSS** | v4 |
| **Framer Motion** | Animaciones principales |
| **ReactBits** | Componentes de animación específicos |
| **pnpm** | Package manager |

---

## Paleta de Colores (extraída de la app)

```
Primary (Azul Índigo):
  50:  #f0f4ff  — backgrounds claros
  100: #e0e7ff  — hover states, cards sutiles
  200: #c7d2fe  — bordes, elementos secundarios
  300: #a5b4fc  — acentos suaves
  400: #818cf8  — elementos interactivos hover
  500: #6366f1  — botones secundarios, badges
  600: #031c8b  — COLOR PRINCIPAL (botones, CTAs, headings)
  700: #021659  — hover de botones principales
  800: #021147  — textos sobre fondo claro
  900: #010d35  — fondos oscuros, hero section
  950: #010823  — fondo más oscuro (hero/footer)

Complementarios:
  Blanco:    #FFFFFF — fondo principal, textos sobre oscuro
  Gris 50:   #f9fafb — secciones alternas
  Gris 100:  #f3f4f6 — cards background
  Gris 500:  #6b7280 — texto secundario
  Gris 900:  #111827 — texto principal en fondos claros
```

---

## Tipografía

### Font Principal: **Inter**
- **Por qué**: Inter es la tipografía estándar en SaaS moderno. Es altamente legible, profesional, y tiene excelente rendering en pantalla. Para una empresa de construcción/tech, transmite modernidad sin perder seriedad.
- La app usa Poppins internamente, pero para la landing Inter da un look más "startup tech" que complementa bien.

### Jerarquía:
- **H1 (Hero)**: Inter Bold, 56-72px, tracking tight (-0.02em)
- **H2 (Secciones)**: Inter Bold, 40-48px, tracking tight
- **H3 (Subtítulos)**: Inter Semibold, 24-30px
- **Body**: Inter Regular, 16-18px, leading relaxed
- **Captions/Labels**: Inter Medium, 14px, uppercase con letter-spacing

---

## Estructura de Secciones (10 secciones)

### 1. NAVBAR (Sticky)
- Logo BIMCORD a la izquierda
- Links: Producto, Características, Módulos, Precios, Contacto
- CTA button: "Solicitar Demo" (azul #031c8b)
- Efecto: blur backdrop on scroll, transición suave de transparente a sólido
- Mobile: hamburger menu con **StaggeredMenu** de ReactBits

### 2. HERO SECTION
- **Fondo**: Gradiente de #010823 a #031c8b con efecto **Silk** de ReactBits (shader background sutil que da movimiento orgánico al fondo oscuro)
- **Headline**: "Gestiona tu obra. Controla tus ventas. Domina tus finanzas." usando **BlurText** de ReactBits (las palabras aparecen con blur-to-focus una por una — efecto premium)
- **Subtítulo**: "La plataforma todo-en-uno para desarrolladores inmobiliarios y empresas de construcción en Latinoamérica" con fade-in suave via Framer Motion
- **CTAs**: 2 botones — "Solicitar Demo" (filled blanco) + "Ver producto" (outline blanco)
- **Visual**: Screenshot/mockup de la app flotando con sombra y leve rotación 3D (perspective transform con Framer Motion)
- **Stats bar**: 3 métricas animadas con **Counter** de ReactBits (ej: "+500 Proyectos", "+50 Empresas", "+1000 Usuarios") — los números hacen count-up al entrar en viewport

**Por qué Silk background**: Da movimiento sutil sin distraer. Los fondos shader de ReactBits (Silk, Aurora, Iridescence) son WebGL y se renderizan suave. Silk en tonos azul oscuro da una sensación de profundidad y modernidad que una simple imagen estática no logra.

**Por qué BlurText**: El efecto blur-to-focus es premium y se usa en landing pages de startups top. Captura la atención sin ser agresivo. Usa Framer Motion internamente, así que es performant.

### 3. SOCIAL PROOF / TRUST BAR
- Logos de empresas/partners en loop infinito (marquee)
- Framer Motion `animate` con `repeat: Infinity` para el scroll horizontal
- Fondo blanco, logos en grayscale que se colorean on hover
- Texto superior: "Empresas que confían en BIMCORD"

### 4. FEATURES OVERVIEW (Key Features)
- **Layout**: Grid 2x3 (6 features principales)
- **Animación de entrada**: Stagger con Framer Motion — cada card aparece con fade-up secuencial al hacer scroll
- Cards con **Spotlight Card** de ReactBits (el efecto de luz que sigue al cursor da una sensación interactiva y premium)
- Icono + Título + Descripción corta por card

**Las 6 Key Features y por qué están:**

| # | Feature | Título | Por qué incluirla |
|---|---|---|---|
| 1 | **Gestión de Proyectos** | "Proyectos bajo control" | Es el core del software — todo parte de un proyecto inmobiliario/constructivo |
| 2 | **Ventas & CRM** | "Pipeline de ventas completo" | Diferenciador clave: separaciones, cierres, pagos, clientes — todo integrado |
| 3 | **Contabilidad Integrada** | "Finanzas en tiempo real" | Raro en CRM de construcción: plan de cuentas, libro mayor, estados financieros, DGII |
| 4 | **Ingeniería & Obra** | "Seguimiento de obra" | Checklists, asistencia, contratistas, presupuestos — control total del campo |
| 5 | **KYC & Compliance** | "Cumplimiento sin fricción" | Formularios KYC, verificación de identidad, firmas digitales — automatizado |
| 6 | **Multi-empresa** | "Escala sin límites" | Multi-tenancy, agencias, roles — una plataforma para toda la operación |

**Por qué Spotlight Cards**: El efecto de luz siguiendo al cursor es sutil pero elegante. Da interactividad sin necesidad de click. En un grid de features, hace que el usuario explore cada card naturalmente.

### 5. MÓDULOS EN DETALLE (Feature Deep Dive)
- **Layout**: Sección con tabs/pills usando **Pill Nav** de ReactBits
- 4 tabs: Desarrollo | Ventas | Contabilidad | Ingeniería
- Cada tab muestra:
  - Screenshot/mockup del módulo a la izquierda (con animación de entrada slide-in)
  - Lista de sub-features a la derecha con checkmarks
  - Animación de transición entre tabs con Framer Motion `AnimatePresence`

**Contenido por tab:**

**Desarrollo:**
- Gestión de proyectos (Vertical/Horizontal)
- Planes de pago configurables
- Listas de precios con escalamiento
- Comisiones automatizadas
- InfoPack compartible

**Ventas:**
- Pipeline completo: Separación → Cierre → Post-venta
- CRM de clientes (Física y Jurídica)
- Cuentas por cobrar (CXC)
- Gestión de agencias y agentes
- Reportes de venta en tiempo real

**Contabilidad:**
- Plan de cuentas configurable
- Asientos contables automáticos
- Libro Mayor y Libro Diario
- Reportes DGII y NCF
- Estados financieros
- Presupuesto vs Real

**Ingeniería:**
- Checklists de obra con aprobaciones
- Control de asistencia
- Gestión de contratistas
- Presupuestos (importación BC3)
- Roles y equipos por proyecto

**Por qué Pill Nav**: Las pills animadas de ReactBits dan una transición suave entre tabs. Es más moderno que tabs tradicionales y el pill que se mueve da feedback visual claro de la selección activa.

### 6. DASHBOARD PREVIEW (Product Showcase)
- Screenshot grande del dashboard en un browser mockup
- Efecto **Tilted Card** de ReactBits (3D tilt on hover para el mockup)
- Anotaciones flotantes (tooltips/callouts) que aparecen con stagger animation señalando features clave del dashboard
- Fondo con gradiente sutil azul

**Por qué Tilted Card**: El efecto 3D tilt en un screenshot grande crea un "wow factor". El usuario siente que puede "tocar" el producto. Es un patrón usado por Stripe, Linear, etc.

### 7. ESTADÍSTICAS / MÉTRICAS (Social Proof numérico)
- Fondo oscuro (#010d35)
- 4 métricas en grid horizontal con **Counter** de ReactBits
- Números grandes que hacen count-up animation al entrar en viewport:
  - Proyectos gestionados
  - Unidades vendidas
  - Transacciones procesadas
  - Usuarios activos
- Efecto **Gradient Text** de ReactBits en los números para que brillen sutilmente

**Por qué Counter + Gradient Text**: Los números animados generan credibilidad. El count-up crea engagement (el usuario se queda viendo los números subir). El gradient en los números los hace destacar sobre el fondo oscuro.

### 8. TESTIMONIALS
- Layout: Carousel o grid de 3 cards
- Cards con foto, nombre, cargo, empresa, cita
- Animación: fade slide con Framer Motion
- Ratings con estrellas
- Fondo blanco/gris claro (#f9fafb)

### 9. CTA SECTION (Call to Action Final)
- Fondo con **Iridescence** de ReactBits (efecto holográfico sutil en tonos azules — crea urgencia visual)
- Headline grande: "Transforma tu operación inmobiliaria" con **SplitText** de ReactBits (las letras se animan individualmente al scroll — efecto dramático)
- Subtítulo: "Agenda una demo personalizada con nuestro equipo"
- Input de email + botón "Solicitar Demo"
- O botón de WhatsApp como alternativa

**Por qué Iridescence**: Es el background más "premium" de ReactBits. Los colores holográficos en tonos azules crean una sensación de innovación y futuro. Perfecto para la sección de cierre donde quieres máximo impacto.

**Por qué SplitText**: En la sección final necesitas capturar atención una última vez. SplitText con scroll trigger hace que el usuario se detenga y lea el headline completo antes del CTA.

### 10. FOOTER
- Fondo oscuro (#010823)
- 4 columnas: Producto | Empresa | Legal | Contacto
- Logo BIMCORD en blanco
- Social media links
- Copyright
- "Hecho en República Dominicana" badge

---

## Componentes ReactBits Seleccionados (Resumen)

| Componente | Sección | Justificación |
|---|---|---|
| **Silk** (Background) | Hero | Movimiento orgánico sutil en fondo oscuro, WebGL performant |
| **BlurText** | Hero headline | Efecto premium blur-to-focus, captura atención |
| **Counter** | Hero stats + Métricas | Count-up animation genera credibilidad y engagement |
| **Spotlight Card** | Features grid | Luz que sigue cursor, interactividad sin click |
| **Pill Nav** | Módulos detail | Transición suave entre tabs, moderno |
| **Tilted Card** | Dashboard preview | 3D tilt wow-factor en screenshots |
| **Gradient Text** | Métricas números | Números brillantes sobre fondo oscuro |
| **SplitText** | CTA final | Animación por letra en scroll, dramático |
| **Iridescence** (Background) | CTA section | Efecto holográfico premium para cierre |
| **StaggeredMenu** | Navbar mobile | Menu items con animación escalonada |

---

## Animaciones con Framer Motion (no ReactBits)

| Animación | Dónde | Detalle |
|---|---|---|
| **Fade-up on scroll** | Todas las secciones | `whileInView` con `y: 20 → 0`, `opacity: 0 → 1` |
| **Stagger children** | Feature cards, listas | Delay incremental entre items (0.1s) |
| **Slide-in** | Screenshots módulos | `x: -50 → 0` al cambiar tab |
| **AnimatePresence** | Tab content | Transición suave al cambiar módulo |
| **Scroll-linked parallax** | Hero mockup | `useScroll` + `useTransform` para parallax sutil |
| **Navbar blur** | Navbar | `backdrop-blur` activado dinámicamente on scroll |
| **Marquee** | Trust bar logos | Scroll infinito horizontal |
| **3D perspective** | Hero mockup | `rotateX/Y` con perspective para profundidad |

---

## Estructura de Archivos

```
AppLandingPageBIMCORD/
├── public/
│   ├── images/
│   │   ├── logo-bimcord.svg
│   │   ├── logo-bimcord-white.svg
│   │   ├── hero-mockup.png
│   │   ├── module-desarrollo.png
│   │   ├── module-ventas.png
│   │   ├── module-contabilidad.png
│   │   ├── module-ingenieria.png
│   │   ├── dashboard-preview.png
│   │   └── partners/
│   │       └── ... (logos de empresas)
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx          — Root layout (fonts, metadata)
│   │   ├── page.tsx            — Home page (compose all sections)
│   │   └── globals.css         — Tailwind + custom styles
│   ├── components/
│   │   ├── ui/                 — Componentes base reutilizables
│   │   │   ├── button.tsx
│   │   │   ├── container.tsx
│   │   │   └── section.tsx
│   │   ├── navbar.tsx
│   │   ├── hero.tsx
│   │   ├── trust-bar.tsx
│   │   ├── features.tsx
│   │   ├── modules-detail.tsx
│   │   ├── dashboard-preview.tsx
│   │   ├── metrics.tsx
│   │   ├── testimonials.tsx
│   │   ├── cta-section.tsx
│   │   └── footer.tsx
│   ├── reactbits/              — Componentes copiados de ReactBits
│   │   ├── blur-text.tsx
│   │   ├── silk-background.tsx
│   │   ├── spotlight-card.tsx
│   │   ├── pill-nav.tsx
│   │   ├── tilted-card.tsx
│   │   ├── counter.tsx
│   │   ├── gradient-text.tsx
│   │   ├── split-text.tsx
│   │   ├── iridescence.tsx
│   │   └── staggered-menu.tsx
│   └── lib/
│       └── utils.ts
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── PLAN-LANDING-BIMCORD.md
```

---

## Páginas Adicionales (Fase 2 - Futuro)

Estas NO se implementan ahora pero se consideran en la arquitectura:

- `/precios` — Planes y pricing
- `/sobre-nosotros` — Historia, equipo, misión
- `/contacto` — Formulario de contacto
- `/blog` — Blog/noticias
- `/docs` — Documentación del producto
- `/legal/privacidad` — Política de privacidad
- `/legal/terminos` — Términos de servicio

---

## Dependencias a Instalar

```bash
pnpm add framer-motion
pnpm add gsap                    # Para SplitText de ReactBits
pnpm add clsx tailwind-merge     # Utilidades de clases
pnpm add lucide-react            # Iconos (mismos que usa la app)
pnpm add @react-three/fiber @react-three/drei three  # Para Silk/Iridescence backgrounds
pnpm add ogl                     # Alternativa ligera para shaders (Silk usa OGL)
```

---

## Responsive Breakpoints

| Breakpoint | Comportamiento |
|---|---|
| **Mobile** (< 640px) | Stack vertical, hero simplificado, hamburger menu, 1 columna features |
| **Tablet** (640-1024px) | 2 columnas features, tabs verticales en módulos |
| **Desktop** (1024px+) | Layout completo, todas las animaciones, 3 columnas |

---

## Performance Considerations

- **Lazy load** backgrounds WebGL (Silk, Iridescence) — solo cargar cuando están en viewport
- **next/image** para todas las imágenes con optimización automática
- **Dynamic imports** para componentes pesados (Three.js, OGL)
- **Intersection Observer** para trigger de animaciones solo cuando visibles
- Target: **90+ Lighthouse Performance score**

---

## Resumen Ejecutivo

La landing de BIMCORD será una web corporativa moderna que comunica:
1. **Qué es**: Plataforma todo-en-uno para gestión de construcción e inmobiliaria
2. **Para quién**: Desarrolladores inmobiliarios, constructoras, agencias en LATAM
3. **Por qué elegirlo**: Integra ventas + contabilidad + ingeniería + compliance en una sola herramienta
4. **Qué hacer**: Solicitar una demo

Los componentes de ReactBits le dan el "wow factor" visual que diferencia a BIMCORD de competidores con sitios genéricos, mientras Framer Motion maneja las micro-interacciones que hacen la experiencia fluida y profesional.
