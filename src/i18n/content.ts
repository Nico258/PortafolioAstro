/**
 * Fuente única del contenido del portafolio en ambos idiomas.
 * Los campos `*Html` se renderizan con `set:html` en build: solo deben contener
 * HTML escrito a mano en este archivo, nunca datos externos.
 */

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const isLocale = (value: string | undefined): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

interface Link {
  label: string;
  href: string;
}

export interface TimelineItem {
  /** Instituciones o empresas de la cabecera; sin `href` se muestran como texto. */
  links: { label: string; href?: string }[];
  period: string;
  role?: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  tags: string[];
  description: string;
  /** Enlaces opcionales; si no hay ninguno, la tarjeta no muestra acciones. */
  links?: Link[];
}

interface Content {
  meta: { title: string; description: string; ogLocale: string };
  ui: {
    language: string;
    darkMode: string;
    photoAlt: string;
    newTab: string;
    mail: string;
    theme: string;
    skip: string;
    home: string;
    menu: string;
  };
  nav: {
    label: string;
    experience: string;
    projects: string;
    education: string;
    about: string;
    contact: string;
  };
  hero: {
    name: string;
    greeting: string;
    role: string;
    roleAt: string;
    company: string;
    location: string;
    intro: string;
    work: string;
    cv: string;
    cvHref: string;
    contact: string;
  };
  exp: { subtitle: string; items: TimelineItem[] };
  study: { subtitle: string; items: TimelineItem[] };
  about: { subtitle: string; paragraphsHtml: string[] };
  projects: { subtitle: string; items: ProjectItem[] };
  footer: { location: string; madeBy: string };
  notFound: { title: string; text: string };
}

const ext = (href: string, label: string) =>
  `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;

const UNIMINUTO = "https://www.uniminuto.edu/";

export const content: Record<Locale, Content> = {
  es: {
    meta: {
      title: "Nicolas | Desarrollador Full Stack · nicodev",
      description:
        "Hola 👋, soy Nicolas :) Desarrollador Full Stack de Colombia 🇨🇴 con experiencia en Java, Spring, SQL y JavaScript.",
      ogLocale: "es_CO",
    },
    ui: {
      language: "Idioma",
      darkMode: "Modo oscuro",
      photoAlt: "Foto de Nicolas",
      newTab: "se abre en una pestaña nueva",
      mail: "Correo",
      theme: "Cambiar tema",
      skip: "Saltar al contenido",
      home: "Inicio",
      menu: "Menú",
    },
    nav: { label: "Principal", experience: "Experiencia", projects: "Proyectos", education: "Estudios", about: "Sobre mí", contact: "Contacto" },
    hero: {
      name: "Nicolas",
      greeting: "Hola, soy Nicolas",
      role: "Desarrollador Full Stack",
      roleAt: "Desarrollador Full Stack en Mercado Libre",
      company: "Mercado Libre",
      location: "Bogotá, Colombia",
      intro:
        "Construyo lo que se ve y lo que no: la arquitectura que hace que todo funcione y la interfaz con la que lo usas.",
      work: "Conoce mi trabajo",
      cv: "Ver CV",
      cvHref: "/cv-es.pdf",
      contact: "Contáctame",
    },
    exp: {
      subtitle: "Experiencia",
      items: [
        {
          links: [{ label: "Mercado Libre", href: "https://www.mercadolibre.com.co/" }],
          period: "2024 / Actualmente",
          role: "Desarrollador de Software.",
          description:
            "Hago parte del equipo de Checkout-On en donde desarrollamos y mantenemos diferentes aplicaciones para mejorar constantemente la experiencia de compra de los usuarios.",
        },
        {
          links: [{ label: "Giitic SAS", href: "https://www.giitic.com/" }],
          period: "2022 / 2024",
          role: "Desarrollador Junior.",
          description:
            "Desarrollé y mantuve el código de los diferentes módulos de la empresa, los cuales son usados por variedad de clientes como domicilios.com, Adama, Ripley, entre otros.",
        },
      ],
    },
    study: {
      subtitle: "Estudios",
      items: [
        { links: [{ label: "UNIMINUTO", href: UNIMINUTO }], period: "2025 / 2026", description: "Ingeniería de Software." },
        { links: [{ label: "UNIMINUTO", href: UNIMINUTO }], period: "2021 / 2024", description: "Tecnología en Informática." },
        {
          links: [
            { label: "Universidad Sergio Arboleda", href: "https://www.usergioarboleda.edu.co/" },
            { label: "MINTIC Colombia", href: "https://www.mintic.gov.co" },
          ],
          period: "2021",
          description: "Misión TIC 2022.",
        },
        { links: [{ label: "Rodolfo Llinás IED" }], period: "2020", description: "Bachiller." },
      ],
    },
    about: {
      subtitle: "Sobre Mi",
      paragraphsHtml: [
        `Desarrollador de software y estudiante de Ingeniería de Software. Empecé arrastrando bloques en ${ext("https://scratch.mit.edu/", "Scratch")} y hoy escribo código que usan millones de personas (la mayoría ni sabe que existo, y ese es justo el objetivo).`,
        `Llevo más de 3 años construyendo y manteniendo sistemas robustos, tanto de <strong>back-end</strong> como de <strong>front-end</strong>, con la manía de que sean rápidos, confiables y agradables de usar. Si algo tiene que romperse, prefiero que sea en mi pantalla y no en la tuya.`,
        `Aprendo casi todo por mi cuenta, a punta de documentación y mensajes de error en rojo. Mi meta es simple: usar lo que sé para crear soluciones efectivas y eficientes que le quiten dolores de cabeza a la gente. Fuera del teclado hay música y videojuegos, que me quitan a mí los dolores de cabeza (aunque a veces me los dan).`,
      ],
    },
    projects: {
      subtitle: "Proyectos",
      items: [
        {
          title: "DeepFlow · Grupo de conexión",
          tags: ["Next.js", "TypeScript", "Tailwind CSS"],
          description:
            "Plataforma web de mi grupo de conexión con retos y actividades interactivas, sin backend y con métricas anónimas. Ayudó a integrar a los chicos y a que participaran más.",
          links: [{ label: "Ver sitio", href: "https://www.gcdeepflow.com/" }],
        },
        {
          title: "Nueve días a Belén",
          tags: ["Phaser", "TypeScript", "Tiled", "Playwright"],
          description:
            "Novena interactiva dentro de DeepFlow: juego pixel art de nueve capítulos con motor propio sobre Phaser, mapas en Tiled y pruebas E2E. Construido con IA, cuidando el diseño, la animación y la arquitectura.",
          links: [{ label: "Ver proyecto", href: "https://www.gcdeepflow.com/novena" }],
        },
      ],
    },
    footer: { location: "Bogotá, Colombia", madeBy: "Hecho por Nico :)" },
    notFound: { title: "Página no encontrada", text: "Pero te dejo con este tema" },
  },
  en: {
    meta: {
      title: "Nicolas | Full Stack Developer · nicodev",
      description:
        "Hi 👋, I'm Nicolas :) Full Stack Developer from Colombia 🇨🇴 with experience in Java, Spring, SQL and JavaScript.",
      ogLocale: "en_US",
    },
    ui: {
      language: "Language",
      darkMode: "Dark mode",
      photoAlt: "Photo of Nicolas",
      newTab: "opens in a new tab",
      mail: "Email",
      theme: "Toggle theme",
      skip: "Skip to content",
      home: "Home",
      menu: "Menu",
    },
    nav: { label: "Main", experience: "Experience", projects: "Projects", education: "Education", about: "About", contact: "Contact" },
    hero: {
      name: "Nicolas",
      greeting: "Hi, I'm Nicolas",
      role: "Full Stack Developer",
      roleAt: "Full Stack Developer at Mercado Libre",
      company: "Mercado Libre",
      location: "Bogotá, Colombia",
      intro:
        "I build what you see and what you don't: the architecture that makes everything work and the interface you use to reach it.",
      work: "See my work",
      cv: "View CV",
      cvHref: "/cv-en.pdf",
      contact: "Contact me",
    },
    exp: {
      subtitle: "Experience",
      items: [
        {
          links: [{ label: "Mercado Libre", href: "https://www.mercadolibre.com.co/" }],
          period: "2024 / Currently",
          role: "Software Developer.",
          description:
            "I am part of the Checkout-On team, where we develop and maintain different applications to constantly improve the user shopping experience.",
        },
        {
          links: [{ label: "Giitic SAS", href: "https://www.giitic.com/" }],
          period: "2022 / 2024",
          role: "Junior Developer.",
          description:
            "I developed and maintained the code of the company's different modules, which are used by a variety of clients such as domicilios.com, Adama, Ripley and others.",
        },
      ],
    },
    study: {
      subtitle: "Education",
      items: [
        { links: [{ label: "UNIMINUTO", href: UNIMINUTO }], period: "2025 / 2026", description: "Software Engineering." },
        { links: [{ label: "UNIMINUTO", href: UNIMINUTO }], period: "2021 / 2024", description: "Computer Technology." },
        {
          links: [
            { label: "Sergio Arboleda University", href: "https://www.usergioarboleda.edu.co/" },
            { label: "MINTIC Colombia", href: "https://www.mintic.gov.co" },
          ],
          period: "2021",
          description: "Misión TIC 2022.",
        },
        { links: [{ label: "Rodolfo Llinás IED" }], period: "2020", description: "High school diploma." },
      ],
    },
    about: {
      subtitle: "About Me",
      paragraphsHtml: [
        `Software developer and Software Engineering student. I started dragging blocks around in ${ext("https://scratch.mit.edu/", "Scratch")} and today I write code used by millions of people (most of whom have no idea I exist, which is exactly the point).`,
        `For over 3 years I've been building and maintaining robust systems, both <strong>back-end</strong> and <strong>front-end</strong>, obsessed with keeping them fast, reliable and pleasant to use. If something has to break, I'd rather it break on my screen than on yours.`,
        `I'm mostly self-taught, powered by documentation and red error messages. My goal is simple: use what I know to build effective, efficient solutions that take a headache or two off people's plates. Outside the keyboard there's music and video games, which take the headaches off my plate (though sometimes they give me new ones).`,
      ],
    },
    projects: {
      subtitle: "Projects",
      items: [
        {
          title: "DeepFlow · Connection group",
          tags: ["Next.js", "TypeScript", "Tailwind CSS"],
          description:
            "Web platform for my connection group with interactive challenges and activities, no backend and anonymous metrics. It helped bring the younger members together and get them more involved.",
          links: [{ label: "Visit site", href: "https://www.gcdeepflow.com/" }],
        },
        {
          title: "Nine Days to Bethlehem",
          tags: ["Phaser", "TypeScript", "Tiled", "Playwright"],
          description:
            "Interactive novena inside DeepFlow: a nine-chapter pixel-art game with a custom engine on Phaser, Tiled maps and E2E tests. Built with AI, with care for the design, the animation and the architecture.",
          links: [{ label: "View project", href: "https://www.gcdeepflow.com/novena" }],
        },
      ],
    },
    footer: { location: "Bogotá, Colombia", madeBy: "Made by Nico :)" },
    notFound: { title: "Page Not Found", text: "But I'll leave you with this song" },
  },
};

export const getContent = (locale: string | undefined) =>
  content[isLocale(locale) ? locale : defaultLocale];
