# Guía de estilo visual — Lizbeth Callo Huayna
## Implementación con Tailwind CSS

> Conversión de la guía visual original a un sistema de diseño práctico basado en Tailwind CSS.
> El objetivo es mantener la identidad de enfermería profesional, cuidado humano, elegancia femenina, confianza y tranquilidad.

Fuente de diseño: guía visual y CSS de Lizbeth Callo Huayna. fileciteturn0file0L5-L19

---

# 1. Dirección visual

## Concepto

**Enfermería profesional + cuidado humano + elegancia femenina + confianza.**

La interfaz debe sentirse:

- Profesional
- Limpia
- Cálida
- Cercana
- Femenina sin exceso de decoración
- Médica, pero no hospitalaria
- Elegante
- Tranquila
- Confiable

Debe evitar:

- Azul médico tradicional como color dominante
- Gradientes excesivos
- Glassmorphism exagerado
- Neón
- Animaciones agresivas
- Sombras fuertes
- Interfaces excesivamente tecnológicas
- Exceso de rosa
- Decoración innecesaria

La referencia original establece que el rosa debe funcionar principalmente como **acento**, no como fondo dominante. fileciteturn0file0L22-L32 fileciteturn0file0L68-L76

---

# 2. Sistema de colores Tailwind

## Paleta

| Token | HEX | Uso |
|---|---|---|
| `rosa-primary` | `#B94F7A` | Botones, títulos destacados, iconos |
| `rosa-secondary` | `#C96A91` | Hover y detalles |
| `rosa-soft` | `#E8B6C8` | Bordes y decoración |
| `rosa-light` | `#F7E6ED` | Fondos suaves |
| `white` | `#FFFFFF` | Fondo principal |
| `black` | `#171717` | Títulos |
| `text` | `#333333` | Texto general |
| `text-soft` | `#666666` | Descripciones |
| `background-soft` | `#FCF7F9` | Secciones secundarias |
| `border` | `#EBD4DE` | Bordes |

La proporción visual recomendada es aproximadamente:

- 65% blanco
- 15% rosa principal
- 10% rosa claro
- 8% negro/texto
- 2% otros colores

fileciteturn0file0L36-L100

---

# 3. Configuración Tailwind CSS

## Tailwind CSS v3 — `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue}",
  ],

  theme: {
    extend: {
      colors: {
        rosa: {
          primary: "#B94F7A",
          secondary: "#C96A91",
          soft: "#E8B6C8",
          light: "#F7E6ED",
        },

        ink: {
          DEFAULT: "#171717",
          text: "#333333",
          soft: "#666666",
        },

        background: {
          DEFAULT: "#FFFFFF",
          soft: "#FCF7F9",
        },

        border: "#EBD4DE",

        success: "#5F9270",
        error: "#B94F7A",
      },

      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        script: ["Great Vibes", "cursive"],
      },

      maxWidth: {
        site: "1180px",
      },

      borderRadius: {
        card: "22px",
        soft: "24px",
        block: "32px",
        pill: "999px",
      },

      boxShadow: {
        soft: "0 10px 30px rgba(185, 79, 122, 0.08)",
        card: "0 8px 25px rgba(23, 23, 23, 0.06)",
      },

      transitionTimingFunction: {
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },

  plugins: [],
};
```

La configuración reproduce los colores, tipografías, radios y sombras definidos en la guía original. fileciteturn0file0L41-L65 fileciteturn0file0L188-L228

---

# 4. Tailwind CSS v4 — alternativa

Si el proyecto utiliza Tailwind CSS v4, se puede definir el sistema directamente con CSS:

```css
@import "tailwindcss";

@theme {
  --color-rosa-primary: #B94F7A;
  --color-rosa-secondary: #C96A91;
  --color-rosa-soft: #E8B6C8;
  --color-rosa-light: #F7E6ED;

  --color-ink: #171717;
  --color-ink-text: #333333;
  --color-ink-soft: #666666;

  --color-background: #FFFFFF;
  --color-background-soft: #FCF7F9;

  --color-border: #EBD4DE;

  --font-sans: "Montserrat", sans-serif;
  --font-script: "Great Vibes", cursive;

  --radius-card: 22px;
  --radius-soft: 24px;
  --radius-block: 32px;
  --radius-pill: 999px;

  --shadow-soft: 0 10px 30px rgba(185, 79, 122, 0.08);
  --shadow-card: 0 8px 25px rgba(23, 23, 23, 0.06);
}
```

---

# 5. Tipografía

La tipografía principal recomendada es **Montserrat**.

La tipografía manuscrita recomendada es **Great Vibes**, utilizada únicamente en frases emocionales o decorativas.

fileciteturn0file0L105-L149

## Importación

En `layout` o `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<link
  href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

## Clases principales

### Texto normal

```html
<p class="font-sans text-base leading-[1.7] text-ink-text">
  Atención profesional, cercana y personalizada.
</p>
```

### Título

```html
<h1 class="font-sans text-5xl font-bold leading-[0.95] text-ink md:text-6xl lg:text-[6.5rem]">
  Tu salud es mi compromiso
</h1>
```

### Frase manuscrita

```html
<span class="font-script text-5xl text-rosa-primary">
  cuidarte
</span>
```

La jerarquía original define aproximadamente:

- H1: `clamp(3rem, 7vw, 6.5rem)`
- H2: `clamp(2.2rem, 4vw, 4rem)`
- H3: `1.25rem`
- Párrafos: `1rem` con `line-height: 1.7`

fileciteturn0file0L153-L184

---

# 6. Contenedor global

La guía establece un ancho máximo de `1180px` y márgenes laterales adaptables. fileciteturn0file0L232-L246

Clase Tailwind:

```html
<div class="mx-auto w-[calc(100%-32px)] max-w-site sm:w-[calc(100%-40px)]">
  ...
</div>
```

Versión más simple:

```html
<div class="mx-auto max-w-site px-4 sm:px-5">
  ...
</div>
```

---

# 7. Espaciado

La escala base definida en la guía es:

| Token original | Valor |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 24px |
| `space-6` | 32px |
| `space-7` | 48px |
| `space-8` | 64px |
| `space-9` | 96px |
| `space-10` | 128px |

fileciteturn0file0L253-L280

## Sección estándar

Desktop:

```html
<section class="py-24">
```

Móvil:

```html
<section class="py-16 md:py-24">
```

---

# 8. CSS global con Tailwind

En el CSS global:

```css
@import "tailwindcss";

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #FFFFFF;
  color: #333333;
  font-family: "Montserrat", sans-serif;
  -webkit-font-smoothing: antialiased;
}

img {
  display: block;
  max-width: 100%;
}

button,
a {
  font: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}
```

---

# 9. Navbar

La navegación debe ser blanca, limpia, discreta y permanecer visible durante el desplazamiento. fileciteturn0file0L329-L365

## Estructura

```text
Logo / Lizbeth Callo Huayna

Inicio
Servicios
Sobre mí
Atención a domicilio
Contacto

[ Solicitar atención ]
```

## Navbar Tailwind

```html
<header
  class="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md"
>
  <nav class="mx-auto flex h-20 max-w-site items-center justify-between px-4 sm:px-5">

    <!-- Logo -->
    <a href="#inicio" class="flex items-center gap-3">
      <span
        class="flex h-10 w-10 items-center justify-center rounded-full bg-rosa-primary text-white"
      >
        ♥
      </span>

      <div class="hidden sm:block">
        <span class="block text-sm font-bold text-ink">
          Lizbeth Callo Huayna
        </span>

        <span class="block text-[10px] font-semibold uppercase tracking-[0.18em] text-rosa-primary">
          Enfermera
        </span>
      </div>
    </a>

    <!-- Desktop -->
    <div class="hidden items-center gap-8 lg:flex">
      <a href="#inicio" class="text-sm font-medium text-ink-text transition-colors hover:text-rosa-primary">
        Inicio
      </a>

      <a href="#servicios" class="text-sm font-medium text-ink-text transition-colors hover:text-rosa-primary">
        Servicios
      </a>

      <a href="#sobre-mi" class="text-sm font-medium text-ink-text transition-colors hover:text-rosa-primary">
        Sobre mí
      </a>

      <a href="#domicilio" class="text-sm font-medium text-ink-text transition-colors hover:text-rosa-primary">
        Atención a domicilio
      </a>

      <a href="#contacto" class="text-sm font-medium text-ink-text transition-colors hover:text-rosa-primary">
        Contacto
      </a>
    </div>

    <!-- CTA -->
    <a
      href="#contacto"
      class="hidden rounded-pill bg-rosa-primary px-5 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-rosa-secondary md:inline-flex"
    >
      Solicitar atención
    </a>

    <!-- Mobile -->
    <button
      type="button"
      class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-rosa-primary lg:hidden"
      aria-label="Abrir menú"
    >
      ☰
    </button>

  </nav>
</header>
```

---

# 10. Logo / isotipo

La identidad debe conservar:

- Forma circular
- Rosa principal
- Símbolo blanco
- Apariencia sencilla
- Corazón
- Manos
- Cruz médica

fileciteturn0file0L369-L395

## Versión Tailwind

```html
<div
  class="flex h-12 w-12 items-center justify-center rounded-full bg-rosa-primary text-xl text-white"
>
  ♥
</div>
```

Para producción se recomienda reemplazar el símbolo temporal por un SVG.

---

# 11. Hero

El Hero debe comunicar inmediatamente:

1. Quién es
2. Qué hace
3. Confianza
4. Cómo contactar

La guía propone:

- "Licenciada en Enfermería"
- "Tu salud es mi compromiso"
- "Lizbeth Callo Huayna"
- "Enfermera · CEP 128383"
- CTA
- Decoración de estetoscopio, corazón y elementos orgánicos

fileciteturn0file0L397-L430

## Hero completo

```html
<section
  id="inicio"
  class="relative isolate overflow-hidden bg-white"
>
  <!-- Decoración -->
  <div
    aria-hidden="true"
    class="absolute -right-32 -top-24 -z-10 h-[420px] w-[420px] rounded-full bg-rosa-light/60 blur-[2px]"
  ></div>

  <div
    aria-hidden="true"
    class="pointer-events-none absolute right-[8%] top-0 hidden h-full w-[180px] lg:block"
  >
    <!-- Aquí colocar SVG de línea curva -->
  </div>

  <div class="mx-auto grid min-h-[calc(100vh-80px)] max-w-site items-center gap-12 px-4 py-16 sm:px-5 md:py-20 lg:grid-cols-2 lg:gap-16">

    <!-- Contenido -->
    <div class="relative z-10 max-w-2xl">

      <p class="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-rosa-primary">
        Licenciada en Enfermería
      </p>

      <h1 class="text-5xl font-bold leading-[0.95] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-[5.5rem]">
        Tu salud
        <br />

        <span class="font-script font-normal text-rosa-primary">
          es mi compromiso
        </span>
      </h1>

      <div class="mt-8">
        <p class="text-xl font-semibold text-ink sm:text-2xl">
          Lizbeth Callo Huayna
        </p>

        <p class="mt-1 text-sm text-ink-soft">
          Enfermera · CEP 128383
        </p>
      </div>

      <p class="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg">
        Atención de enfermería profesional, cercana y personalizada,
        orientada al cuidado y bienestar de cada paciente.
      </p>

      <div class="mt-8 flex flex-col gap-3 sm:flex-row">

        <a
          href="#contacto"
          class="inline-flex items-center justify-center rounded-pill bg-rosa-primary px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-rosa-secondary hover:shadow-soft"
        >
          Solicitar atención
        </a>

        <a
          href="#servicios"
          class="inline-flex items-center justify-center rounded-pill border border-rosa-primary px-6 py-3.5 text-sm font-semibold text-rosa-primary transition-colors duration-300 hover:bg-rosa-light"
        >
          Ver servicios
        </a>

      </div>

    </div>

    <!-- Visual -->
    <div class="relative hidden min-h-[520px] items-center justify-center lg:flex">

      <div class="absolute h-[430px] w-[430px] rounded-full bg-rosa-light/70"></div>

      <!-- Fotografía / composición visual -->
      <div class="relative z-10 h-[500px] w-[380px] overflow-hidden rounded-[32px]">
        <img
          src="/images/lizbeth-enfermera.jpg"
          alt="Lizbeth Callo Huayna, enfermera"
          class="h-full w-full object-cover"
        />
      </div>

    </div>

  </div>
</section>
```

La implementación conserva el fondo blanco predominante y utiliza el rosa claro solamente como elemento secundario. fileciteturn0file0L431-L474

---

# 12. Decoración del Hero

Las cartillas utilizan:

- Corazones
- Estetoscopio
- ECG
- Flores
- Líneas curvas

En la web deben funcionar como decoración secundaria y no competir con el contenido. fileciteturn0file0L445-L474

## Círculo

```html
<div
  class="absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-rosa-light/55 blur-[2px]"
></div>
```

## SVG de línea curva

La guía recomienda SVG para esta pieza.

```html
<svg
  class="h-full w-full"
  viewBox="0 0 180 700"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M90 0
       C150 90 20 150 90 240
       C150 330 20 390 90 480
       C150 570 70 630 90 700"
    stroke="#B94F7A"
    stroke-width="3"
    stroke-linecap="round"
  />

  <circle
    cx="90"
    cy="350"
    r="34"
    fill="#B94F7A"
  />
</svg>
```

---

# 13. Botones

## Primario

La especificación original utiliza:

- Rosa principal
- Texto blanco
- Radio pill
- Peso 600
- Elevación suave en hover
- Movimiento vertical de `2px`

fileciteturn0file0L523-L561

```html
<a
  href="#contacto"
  class="inline-flex items-center justify-center rounded-pill bg-rosa-primary px-6 py-3.5 font-semibold text-white shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-rosa-secondary hover:shadow-soft"
>
  Solicitar atención
</a>
```

## Secundario

```html
<a
  href="#servicios"
  class="inline-flex items-center justify-center rounded-pill border border-rosa-primary px-6 py-3.5 font-semibold text-rosa-primary transition-colors duration-300 hover:bg-rosa-light"
>
  Ver servicios
</a>
```

---

# 14. Sección de servicios

La sección debe utilizar la idea:

```text
ESTOY PARA
cuidarte
```

"Estoy para" usa Montserrat y "cuidarte" utiliza Great Vibes. fileciteturn0file0L590-L614

## Encabezado

```html
<div class="mx-auto max-w-2xl text-center">

  <p class="text-sm font-bold uppercase tracking-[0.18em] text-rosa-primary">
    Servicios de enfermería
  </p>

  <h2 class="mt-3 text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
    Estoy para
    <span class="font-script font-normal text-rosa-primary">
      cuidarte
    </span>
  </h2>

  <p class="mt-5 text-base leading-7 text-ink-soft">
    Servicios profesionales de enfermería enfocados en un cuidado
    responsable, humano y personalizado.
  </p>

</div>
```

---

# 15. Grid de servicios

La distribución recomendada es:

- Desktop: 4 columnas
- Tablet: 2 columnas
- Móvil: 1 columna

fileciteturn0file0L616-L650

## Tailwind

```html
<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
  ...
</div>
```

---

# 16. Tarjeta de servicio

La tarjeta debe ser:

- Blanca
- Borde suave
- Radio aproximado de 22px
- Icono rosa
- Título rosa
- Descripción gris
- Hover muy ligero

fileciteturn0file0L655-L686

```html
<article
  class="group rounded-card border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-rosa-soft hover:shadow-card"
>
  <div
    class="mb-5 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-rosa-primary text-white"
  >
    <!-- SVG -->
  </div>

  <h3 class="text-[1.05rem] font-bold uppercase tracking-[0.02em] text-rosa-primary">
    Aplicación de medicamentos
  </h3>

  <p class="mt-3 text-[0.95rem] leading-[1.65] text-ink-soft">
    Administración de medicamentos de acuerdo con las indicaciones
    correspondientes y las necesidades del paciente.
  </p>
</article>
```

---

# 17. Iconografía

Los iconos deben ser:

- Lineales
- Médicos
- Simples
- Blancos dentro de círculos rosas
- Sin 3D
- Sin gradientes

La guía recomienda SVG o una biblioteca como Lucide y desaconseja emojis como iconos finales de producción. fileciteturn0file0L688-L724

## Servicios

| Servicio | Icono |
|---|---|
| Aplicación de medicamentos | Syringe |
| Terapia intravenosa | Droplets / Hospital |
| Monitoreo y signos vitales | HeartPulse |
| Curaciones | Bandage |
| Sondajes | Activity / Stethoscope |
| Cuidado del recién nacido | Baby |
| Educación y orientación en salud | HeartHandshake |
| Atención a domicilio | HouseHeart |

Si utilizas Lucide:

```bash
npm install lucide
```

Ejemplo:

```html
<i data-lucide="heart-pulse"></i>
```

---

# 18. Componente de servicio reutilizable

Para Astro/HTML:

```html
<article
  class="group rounded-card border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-rosa-soft hover:shadow-card"
>
  <div
    class="mb-5 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-rosa-primary text-white"
  >
    <svg
      class="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
    >
      <!-- icon -->
    </svg>
  </div>

  <h3 class="text-[1.05rem] font-bold uppercase tracking-[0.02em] text-rosa-primary">
    {title}
  </h3>

  <p class="mt-3 text-[0.95rem] leading-[1.65] text-ink-soft">
    {description}
  </p>
</article>
```

---

# 19. Datos de los ocho servicios

```js
const services = [
  {
    title: "Aplicación de medicamentos",
    icon: "syringe",
    description:
      "Administración de medicamentos según indicación y necesidades del paciente.",
  },

  {
    title: "Terapia intravenosa",
    icon: "droplets",
    description:
      "Atención relacionada con terapias intravenosas de acuerdo con la indicación correspondiente.",
  },

  {
    title: "Monitoreo y signos vitales",
    icon: "heart-pulse",
    description:
      "Control y seguimiento de signos vitales para acompañar el cuidado del paciente.",
  },

  {
    title: "Curaciones",
    icon: "bandage",
    description:
      "Cuidados y curaciones orientados a mantener una atención adecuada de las heridas.",
  },

  {
    title: "Sondajes",
    icon: "activity",
    description:
      "Atención de procedimientos de sondaje según necesidad e indicación.",
  },

  {
    title: "Cuidado del recién nacido",
    icon: "baby",
    description:
      "Cuidados de enfermería orientados al bienestar y atención del recién nacido.",
  },

  {
    title: "Educación y orientación en salud",
    icon: "heart-handshake",
    description:
      "Orientación para pacientes y familias sobre cuidados y bienestar.",
  },

  {
    title: "Atención a domicilio",
    icon: "house-heart",
    description:
      "Servicios profesionales de enfermería en la comodidad del hogar.",
  },
];
```

Los ocho servicios y sus iconos sugeridos se mantienen según la guía original. fileciteturn0file0L727-L738

---

# 20. Sobre mí

La sección debe humanizar la página y presentar:

- Fotografía
- Nombre
- Profesión
- CEP 128383
- Perfil profesional
- Cercanía
- Confianza

fileciteturn0file0L784-L814

## Tailwind

```html
<section id="sobre-mi" class="bg-background-soft py-16 md:py-24">

  <div class="mx-auto grid max-w-site items-center gap-12 px-4 sm:px-5 lg:grid-cols-2 lg:gap-20">

    <!-- Foto -->
    <div class="relative mx-auto w-full max-w-md">
      <div class="absolute -bottom-5 -left-5 h-full w-full rounded-block bg-rosa-light"></div>

      <img
        src="/images/lizbeth.jpg"
        alt="Lizbeth Callo Huayna"
        class="relative z-10 aspect-[4/5] w-full rounded-block object-cover shadow-card"
      />
    </div>

    <!-- Información -->
    <div>
      <p class="text-sm font-bold uppercase tracking-[0.18em] text-rosa-primary">
        Conoce a tu enfermera
      </p>

      <h2 class="mt-3 text-4xl font-bold text-ink sm:text-5xl">
        Sobre Lizbeth
      </h2>

      <p class="mt-2 text-lg font-semibold text-rosa-primary">
        Enfermera profesional · CEP 128383
      </p>

      <p class="mt-6 text-base leading-8 text-ink-soft">
        Atención profesional, cercana y personalizada, con un enfoque
        humano orientado al cuidado de cada paciente.
      </p>

      <div class="mt-8 flex flex-wrap gap-3">
        <span class="rounded-pill bg-white px-4 py-2 text-sm font-medium text-ink-text shadow-sm">
          Atención personalizada
        </span>

        <span class="rounded-pill bg-white px-4 py-2 text-sm font-medium text-ink-text shadow-sm">
          Cuidado humano
        </span>

        <span class="rounded-pill bg-white px-4 py-2 text-sm font-medium text-ink-text shadow-sm">
          Atención profesional
        </span>
      </div>
    </div>

  </div>

</section>
```

---

# 21. Atención a domicilio

Esta sección debe tener bastante protagonismo.

Mensaje principal:

**Cuidados profesionales en la comodidad de tu hogar.**

La especificación original utiliza un fondo rosa claro, radio de 32px y padding amplio. fileciteturn0file0L818-L847

## Tailwind

```html
<section id="domicilio" class="py-16 md:py-24">

  <div class="mx-auto max-w-site px-4 sm:px-5">

    <div class="overflow-hidden rounded-block bg-rosa-light p-8 sm:p-12 lg:p-16">

      <div class="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

        <div class="max-w-2xl">

          <p class="text-sm font-bold uppercase tracking-[0.18em] text-rosa-primary">
            Atención a domicilio
          </p>

          <h2 class="mt-3 text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Cuidados profesionales
            <span class="font-script font-normal text-rosa-primary">
              en tu hogar
            </span>
          </h2>

          <p class="mt-5 text-base leading-7 text-ink-soft sm:text-lg">
            Recibe atención de enfermería en la comodidad de tu hogar,
            con un enfoque cercano y personalizado.
          </p>

          <ul class="mt-7 space-y-3 text-sm text-ink-text">
            <li class="flex items-center gap-3">
              <span class="flex h-6 w-6 items-center justify-center rounded-full bg-rosa-primary text-xs text-white">
                ✓
              </span>
              Cuidado personalizado
            </li>

            <li class="flex items-center gap-3">
              <span class="flex h-6 w-6 items-center justify-center rounded-full bg-rosa-primary text-xs text-white">
                ✓
              </span>
              Atención profesional
            </li>

            <li class="flex items-center gap-3">
              <span class="flex h-6 w-6 items-center justify-center rounded-full bg-rosa-primary text-xs text-white">
                ✓
              </span>
              Comodidad para el paciente
            </li>
          </ul>

          <a
            href="#contacto"
            class="mt-8 inline-flex rounded-pill bg-rosa-primary px-6 py-3.5 font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-rosa-secondary"
          >
            Solicitar atención
          </a>

        </div>

        <div class="hidden h-28 w-28 items-center justify-center rounded-full bg-white text-rosa-primary shadow-soft sm:flex">
          <!-- HouseHeart SVG -->
        </div>

      </div>

    </div>

  </div>

</section>
```

---

# 22. Atención hospitalaria

La página debe comunicarla como una segunda modalidad de atención.

## Estructura recomendada

```html
<section class="bg-white py-16 md:py-24">

  <div class="mx-auto max-w-site px-4 sm:px-5">

    <div class="grid items-center gap-10 lg:grid-cols-2">

      <div>
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-rosa-primary">
          Atención hospitalaria
        </p>

        <h2 class="mt-3 text-4xl font-bold text-ink sm:text-5xl">
          Cuidado de pacientes
          <span class="font-script font-normal text-rosa-primary">
            hospitalizados
          </span>
        </h2>
      </div>

      <div>
        <p class="leading-7 text-ink-soft">
          Atención orientada al acompañamiento y cuidado del paciente
          hospitalizado, de acuerdo con sus necesidades.
        </p>

        <ul class="mt-6 space-y-3 text-sm text-ink-text">
          <li>• Acompañamiento de cuidados</li>
          <li>• Monitoreo</li>
          <li>• Curaciones</li>
          <li>• Administración de medicamentos</li>
          <li>• Cuidados indicados según necesidad</li>
        </ul>
      </div>

    </div>

  </div>

</section>
```

> Importante: el contenido final debe mantenerse alineado con los servicios realmente ofrecidos. fileciteturn0file0L851-L868

---

# 23. Contacto

La sección debe ser simple y directa.

Datos definidos en la guía:

**990 551 140**

CTA:

**Solicitar atención**

fileciteturn0file0L872-L910

## Contacto Tailwind

```html
<section id="contacto" class="py-16 md:py-24">

  <div class="mx-auto max-w-3xl px-4 text-center sm:px-5">

    <p class="text-sm font-bold uppercase tracking-[0.18em] text-rosa-primary">
      Contacto
    </p>

    <h2 class="mt-3 text-4xl font-bold text-ink sm:text-5xl lg:text-6xl">
      ¿Necesitas atención
      <span class="font-script font-normal text-rosa-primary">
        de enfermería?
      </span>
    </h2>

    <p class="mx-auto mt-5 max-w-xl text-base leading-7 text-ink-soft">
      Atención hospitalaria y a domicilio.
    </p>

    <a
      href="https://wa.me/51990551140"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-8 inline-flex items-center justify-center rounded-pill bg-rosa-primary px-7 py-4 text-lg font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-rosa-secondary"
    >
      Solicitar atención
    </a>

    <p class="mt-5 text-xl font-semibold text-ink">
      990 551 140
    </p>

  </div>

</section>
```

La guía recomienda dirigir el CTA principal hacia WhatsApp, utilizando una acción como **"Solicitar atención"** o **"Contactar para atención"**, en lugar de colocar solamente "WhatsApp". fileciteturn0file0L890-L910

---

# 24. Footer

El footer utiliza el rosa principal como fondo y texto blanco. fileciteturn0file0L914-L938

```html
<footer class="bg-rosa-primary text-white">

  <div class="mx-auto max-w-site px-4 py-12 sm:px-5">

    <div class="grid gap-8 md:grid-cols-2 md:items-end">

      <div>
        <h2 class="text-xl font-bold">
          Lizbeth Callo Huayna
        </h2>

        <p class="mt-1 text-sm text-white/80">
          Enfermera · CEP 128383
        </p>

        <p class="mt-5 max-w-md text-sm leading-6 text-white/80">
          Atención de enfermería hospitalaria y a domicilio.
        </p>
      </div>

      <div class="md:text-right">
        <p class="text-sm text-white/80">
          Cel. 990 551 140
        </p>

        <a
          href="#contacto"
          class="mt-4 inline-flex rounded-pill bg-white px-5 py-2.5 text-sm font-semibold text-rosa-primary transition-colors hover:bg-rosa-light"
        >
          Solicitar atención
        </a>
      </div>

    </div>

    <div class="mt-10 border-t border-white/20 pt-6 text-xs text-white/70">
      © 2026 Lizbeth Callo Huayna. Todos los derechos reservados.
    </div>

  </div>

</footer>
```

---

# 25. Responsive

## Desktop — `lg`

A partir de aproximadamente `1200px`:

- Hero en dos columnas
- 4 servicios por fila
- Navegación completa
- Decoraciones visibles
- Espaciado amplio

## Tablet — `md`

Entre aproximadamente `768px` y `1199px`:

- Hero reducido
- 2 servicios por fila
- Menos decoración
- Tipografías ligeramente menores

## Móvil

- Hero vertical
- 1 servicio por fila
- Botones grandes
- Texto centrado cuando corresponda
- Decoraciones reducidas
- Navbar compacta
- CTA fácil de pulsar

fileciteturn0file0L941-L972

## Patrón Tailwind

```html
<!-- Mobile -->
<div class="grid grid-cols-1 gap-6">

<!-- Tablet -->
<div class="grid grid-cols-1 gap-6 md:grid-cols-2">

<!-- Desktop -->
<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
```

---

# 26. Animaciones

Las animaciones deben transmitir tranquilidad.

La guía recomienda una entrada mediante:

- `opacity`
- `translateY`
- duración aproximada de `0.7s`

Y para tarjetas:

- `translateY(-6px)` como máximo

Se deben evitar:

- Rotaciones
- Rebotes
- Zoom exagerado
- Parallax extremo
- Animaciones constantes
- Neón

fileciteturn0file0L976-L1021

## Tailwind

```html
<div
  class="opacity-0 translate-y-5 transition-all duration-700 ease-out"
>
  ...
</div>
```

Estado visible:

```html
<div
  class="translate-y-0 opacity-100 transition-all duration-700 ease-out"
>
  ...
</div>
```

## Hover de tarjeta

```html
<article
  class="transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-card"
>
```

## Accesibilidad

Para usuarios que prefieren reducir movimiento:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

# 27. Arquitectura final de la página

```text
NAVBAR
│
├── Logo
├── Inicio
├── Servicios
├── Sobre mí
├── Atención a domicilio
├── Contacto
└── CTA
│
▼
HERO
│
├── Licenciada en Enfermería
├── Tu salud es mi compromiso
├── Lizbeth Callo Huayna
├── Enfermera · CEP 128383
├── CTA
└── Fotografía / decoración
│
▼
SERVICIOS
│
├── Aplicación de medicamentos
├── Terapia intravenosa
├── Monitoreo y signos vitales
├── Curaciones
├── Sondajes
├── Cuidado del recién nacido
├── Educación y orientación en salud
└── Atención a domicilio
│
▼
SOBRE LIZBETH
│
├── Fotografía
├── Perfil profesional
└── Experiencia / confianza
│
▼
ATENCIÓN HOSPITALARIA
│
└── Información del servicio
│
▼
ATENCIÓN A DOMICILIO
│
├── Beneficios
├── Cuidado personalizado
└── CTA
│
▼
CONTACTO
│
├── 990 551 140
└── Solicitar atención
│
▼
FOOTER
```

La arquitectura anterior corresponde a la estructura definida en la guía visual. fileciteturn0file0L1025-L1086

---

# 28. Reglas de identidad

La página debe mantener constantemente:

```text
BLANCO
   +
ROSA
   +
NEGRO
   +
CORAZÓN
   +
ESTETOSCOPIO
   +
CRUZ MÉDICA
   +
LÍNEAS CURVAS
   +
TIPOGRAFÍA MANUSCRITA
   +
MUCHO ESPACIO
   +
ICONOS CIRCULARES
```

El resultado debe sentirse como una **versión digital refinada de las cartillas originales**, no como una plantilla genérica de una clínica. fileciteturn0file0L1091-L1118

---

# 29. Clases reutilizables recomendadas

Si se quiere mantener el HTML limpio, estas son las combinaciones principales.

## Container

```html
class="mx-auto max-w-site px-4 sm:px-5"
```

## Section

```html
class="py-16 md:py-24"
```

## Section con fondo suave

```html
class="bg-background-soft py-16 md:py-24"
```

## H2

```html
class="text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl"
```

## Texto descriptivo

```html
class="text-base leading-7 text-ink-soft"
```

## Botón primario

```html
class="inline-flex items-center justify-center rounded-pill bg-rosa-primary px-6 py-3.5 font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-rosa-secondary"
```

## Botón secundario

```html
class="inline-flex items-center justify-center rounded-pill border border-rosa-primary px-6 py-3.5 font-semibold text-rosa-primary transition-colors duration-300 hover:bg-rosa-light"
```

## Card

```html
class="rounded-card border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-rosa-soft hover:shadow-card"
```

## Icono

```html
class="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-rosa-primary text-white"
```

## Texto manuscrito

```html
class="font-script font-normal text-rosa-primary"
```

---

# 30. Estructura recomendada del proyecto Astro

Si la landing se desarrolla con Astro + Tailwind:

```text
src/
├── components/
│   ├── Navbar.astro
│   ├── Hero.astro
│   ├── SectionTitle.astro
│   ├── ServiceCard.astro
│   ├── Services.astro
│   ├── About.astro
│   ├── HospitalCare.astro
│   ├── HomeCare.astro
│   ├── Contact.astro
│   └── Footer.astro
│
├── layouts/
│   └── Layout.astro
│
├── pages/
│   └── index.astro
│
├── data/
│   └── services.js
│
├── styles/
│   └── global.css
│
└── assets/
    └── images/
        ├── lizbeth.jpg
        └── ...
```

---

# 31. Estructura de `index.astro`

```astro
---
import Layout from "../layouts/Layout.astro";

import Navbar from "../components/Navbar.astro";
import Hero from "../components/Hero.astro";
import Services from "../components/Services.astro";
import About from "../components/About.astro";
import HospitalCare from "../components/HospitalCare.astro";
import HomeCare from "../components/HomeCare.astro";
import Contact from "../components/Contact.astro";
import Footer from "../components/Footer.astro";
---

<Layout
  title="Lizbeth Callo Huayna | Enfermera"
  description="Atención de enfermería profesional, hospitalaria y a domicilio."
>
  <Navbar />

  <main>
    <Hero />
    <Services />
    <About />
    <HospitalCare />
    <HomeCare />
    <Contact />
  </main>

  <Footer />
</Layout>
```

---

# 32. Sistema visual final

## Colores

```text
Rosa principal     #B94F7A
Rosa secundario    #C96A91
Rosa suave         #E8B6C8
Rosa claro         #F7E6ED

Negro              #171717
Texto               #333333
Texto suave         #666666

Blanco              #FFFFFF
Fondo suave         #FCF7F9
Borde               #EBD4DE
```

## Tipografía

```text
Montserrat
├── 400 Normal
├── 500 Medium
├── 600 Semibold
└── 700 Bold

Great Vibes
└── Frases emocionales/decorativas
```

## Radios

```text
8px      pequeño
16px     medio
22px     cards
24px     bloques
32px     destacados
999px    botones
```

## Sombras

```text
Soft:
0 10px 30px rgba(185, 79, 122, 0.08)

Card:
0 8px 25px rgba(23, 23, 23, 0.06)
```

---

# 33. Checklist de implementación

## Identidad

- [ ] Blanco como color dominante
- [ ] Rosa `#B94F7A` como acento
- [ ] Montserrat configurada
- [ ] Great Vibes configurada
- [ ] Logo circular
- [ ] Corazón / cruz médica / manos
- [ ] Líneas curvas

## Navbar

- [ ] Sticky
- [ ] Fondo blanco
- [ ] Borde inferior suave
- [ ] CTA visible
- [ ] Menú responsive

## Hero

- [ ] Fondo blanco
- [ ] Nombre de Lizbeth
- [ ] CEP 128383
- [ ] Mensaje principal
- [ ] CTA
- [ ] Fotografía
- [ ] Decoración discreta

## Servicios

- [ ] 8 servicios
- [ ] Grid 4/2/1
- [ ] Iconos lineales
- [ ] Cards blancas
- [ ] Hover suave

## Sobre mí

- [ ] Fotografía profesional
- [ ] Perfil
- [ ] CEP
- [ ] Mensaje humano

## Atención

- [ ] Atención hospitalaria
- [ ] Atención a domicilio
- [ ] Beneficios
- [ ] CTA

## Contacto

- [ ] Número 990 551 140
- [ ] CTA "Solicitar atención"
- [ ] WhatsApp

## Responsive

- [ ] Mobile
- [ ] Tablet
- [ ] Desktop
- [ ] CTA fácil de pulsar
- [ ] Decoración reducida en móvil

## Accesibilidad

- [ ] Alt en imágenes
- [ ] Contraste suficiente
- [ ] Focus visible
- [ ] Navegación por teclado
- [ ] `prefers-reduced-motion`
- [ ] Botones con etiquetas claras

---

# 34. Resultado visual esperado

La página debe comunicar:

> **"Soy una profesional de enfermería, estoy preparada para cuidarte y puedes contactarme fácilmente."**

Visualmente:

**blanco predominante + rosa elegante + tipografía limpia + frases manuscritas + iconografía médica + corazón + líneas orgánicas + fotografías humanas + espacios amplios + CTA claro.**

La meta es conservar la personalidad de las cartillas y combinarla con la claridad, accesibilidad y experiencia de una página web profesional. fileciteturn0file0L1256-L1271

---

# 35. Nota de implementación

Este documento convierte las especificaciones visuales del archivo fuente a clases y configuración de Tailwind CSS.

Los textos descriptivos de servicios incluidos como ejemplo deben validarse antes de publicarse para asegurar que coincidan exactamente con los servicios profesionales ofrecidos.

La identidad visual base debe mantenerse estable: **blanco + rosa + negro + elementos médicos/orgánicos + tipografía manuscrita + mucho espacio + iconos circulares**.
