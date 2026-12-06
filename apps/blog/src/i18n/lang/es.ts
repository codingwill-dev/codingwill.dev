import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Inicio",
    posts: "Artículos",
    tags: "Etiquetas",
    about: "Sobre mí",
    archives: "Archivo",
    search: "Buscar",
  },
  post: {
    publishedAt: "Publicado el",
    updatedAt: "Actualizado",
    sharePostIntro: "Compartir artículo:",
    sharePostOn: "Compartir en {{platform}}",
    sharePostViaEmail: "Compartir por correo",
    tagLabel: "Etiquetas",
    backToTop: "Volver arriba",
    tableOfContents: "Tabla de contenidos",
    goBack: "Volver",
    editPage: "Editar página",
    previousPost: "Artículo anterior",
    nextPost: "Artículo siguiente",
  },
  pagination: {
    prev: "Anterior",
    next: "Siguiente",
    page: "Página",
  },
  home: {
    socialLinks: "Enlaces",
    featured: "Destacados",
    recentPosts: "Artículos recientes",
    allPosts: "Todos los artículos",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "Todos los derechos reservados.",
  },
  pages: {
    tagTitle: "Etiqueta",
    tagDesc: "Todos los artículos con la etiqueta",

    tagsTitle: "Etiquetas",
    tagsDesc: "Todas las etiquetas usadas en los artículos.",

    postsTitle: "Artículos",
    postsDesc: "Todos los artículos publicados.",
    noPosts: "Aún no hay artículos publicados.",

    archivesTitle: "Archivo",
    archivesDesc: "Todos los artículos archivados.",

    searchTitle: "Buscar",
    searchDesc: "Buscar cualquier artículo...",
  },
  a11y: {
    skipToContent: "Ir al contenido",
    skipTableOfContents: "Saltar tabla de contenidos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toggleTheme: "Cambiar tema",
    searchPlaceholder: "Buscar artículos...",
    noResults: "Sin resultados",
    goToPreviousPage: "Ir a la página anterior",
    goToNextPage: "Ir a la página siguiente",
  },
  notFound: {
    title: "404 No encontrado",
    message: "Página no encontrada",
    goHome: "Volver al inicio",
  },
} satisfies UIStrings;
