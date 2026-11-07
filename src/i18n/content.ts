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
  /** Instituciones o empresas enlazadas en la cabecera. */
  links: Link[];
  period: string;
  role?: string;
  description: string;
}

interface Content {
  meta: { title: string; description: string; ogLocale: string };
  ui: {
    language: string;
    darkMode: string;
    photoAlt: string;
    newTab: string;
    email: string;
  };
  main: { greeting: string; name: string; profile: string; skills: string };
  exp: { subtitle: string; items: TimelineItem[] };
  study: { subtitle: string; items: TimelineItem[] };
  about: { subtitle: string; paragraphsHtml: string[] };
  projects: { subtitle: string; content: string };
  footer: { location: string; madeBy: string };
  notFound: { title: string; text: string };
}

const ext = (href: string, label: string) =>
  `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;

const UNIMINUTO = "https://www.uniminuto.edu/";

export const content: Record<Locale, Content> = {
  es: {
    meta: {
      title: "Nicolas | Desarrollador Backend · nicodev",
      description:
        "Hola 👋, soy Nicolas :) Desarrollador Backend de Colombia 🇨🇴 con experiencia en Java, Spring, SQL y JavaScript.",
      ogLocale: "es_CO",
    },
    ui: {
      language: "Idioma",
      darkMode: "Modo oscuro",
      photoAlt: "Foto de Nicolas",
      newTab: "se abre en una pestaña nueva",
      email: "Enviarme un correo",
    },
    main: {
      greeting: "Hola",
      name: "soy Nicolas :)",
      profile: "Desarrollador Backend. 🇨🇴",
      skills: "Con habilidades en tecnologías como Java, Spring, Git, SQL y Javascript.",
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
        { links: [{ label: "Rodolfo Llinás IED", href: "http://rodolfollinasied.edu.co/" }], period: "2020", description: "Bachiller." },
      ],
    },
    about: {
      subtitle: "Sobre Mi",
      paragraphsHtml: [
        `Soy un apasionado por el desarrollo desde mis días de colegio cuando mi profesor de informática me presentó ${ext("https://scratch.mit.edu/", "Scratch")}, poco después el interés aumentó cuando conocí ${ext("https://code.org/", "code.org")}. Durante un tiempo, me sumergí en la programación en bloques antes de adentrarme con los lenguajes de programación.`,
        `Cursé la carrera <strong>Tecnología en Informática</strong>, allí conocí varias herramientas de desarrollo. Desde entonces y debido a la constante evolución de la tecnología, me convertí en un autodidacta. Actualmente intento poner en práctica todo mi conocimiento, tanto en mi trabajo como en los proyectos que realizo.`,
        `Debido a mi visión de crear soluciones que mejoran la vida de los demás, aplico todo lo que aprendo en proyectos que siento que son prácticos no solo para mi, si no para todas las personas que puedan llegar a visitarlos. Pero no toda mi vida es programación, en mis tiempos libres me gusta ejercitarme, compartir con mi familia, jugar videojuegos con mis amigos y fortalecer mi otra pasión,<strong> la música</strong> (Actualmente toco la guitarra 🎸, el ukelele 🎵, piano en progreso 🎹).`,
      ],
    },
    projects: { subtitle: "Proyectos", content: "En proceso ⚙️..." },
    footer: { location: "Bogotá, Colombia 🇨🇴.", madeBy: "Hecho por Nico :)" },
    notFound: { title: "Página no encontrada", text: "Pero te dejo con este tema" },
  },
  en: {
    meta: {
      title: "Nicolas | Backend Developer · nicodev",
      description:
        "Hi 👋, I'm Nicolas :) Backend Developer from Colombia 🇨🇴 with experience in Java, Spring, SQL and JavaScript.",
      ogLocale: "en_US",
    },
    ui: {
      language: "Language",
      darkMode: "Dark mode",
      photoAlt: "Photo of Nicolas",
      newTab: "opens in a new tab",
      email: "Send me an email",
    },
    main: {
      greeting: "Hi",
      name: "I'm Nicolas :)",
      profile: "Backend Developer. 🇨🇴",
      skills: "With skills in technologies like Java, Spring, Git, SQL and Javascript.",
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
        { links: [{ label: "Rodolfo Llinás IED", href: "http://rodolfollinasied.edu.co/" }], period: "2020", description: "High school diploma." },
      ],
    },
    about: {
      subtitle: "About Me",
      paragraphsHtml: [
        `I have been passionate about development since my school days when my computer science teacher introduced me to ${ext("https://scratch.mit.edu/", "Scratch")}, interest increased shortly after when I discovered ${ext("https://code.org/", "code.org")}. For a while, I immersed myself in block programming before getting into programming languages.`,
        `I studied <strong>Computer Technology</strong>, there I met several development tools. Since then and due to the constant evolution of technology, I became self-taught. Currently, I try to put all my knowledge into practice, both in my work and in the projects I carry out.`,
        `Because of my vision of creating solutions that improve the lives of others, I apply everything I learn in projects that I feel are practical not only for me, but for all the people who may come to visit them. But not all my life is programming, in my free time I like to exercise, share with my family, play videogames with my friends and strengthen my other passion,<strong> music</strong> (I currently play guitar 🎸, ukulele 🎵, piano in progress 🎹).`,
      ],
    },
    projects: { subtitle: "Projects", content: "In progress ⚙️..." },
    footer: { location: "Bogotá, Colombia 🇨🇴.", madeBy: "Made by Nico :)" },
    notFound: { title: "Page Not Found", text: "But I'll leave you with this song" },
  },
};

export const getContent = (locale: string | undefined) =>
  content[isLocale(locale) ? locale : defaultLocale];
