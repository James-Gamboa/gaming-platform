module.exports = [
  "[project]/lang/messages/es.json.[json].cjs [app-rsc] (ecmascript)",
  (__turbopack_context__, module, exports) => {
    module.exports = {
      common: {
        appName: "JamesXP",
        metaSiteName: "JamesXP — Noticias y tendencias gaming",
        a11y: {
          languageSwitcherNav: "Selector de idioma",
          languageCurrent: "Idioma actual",
          languageSwitchTo: "Cambiar idioma a",
        },
      },
      home: {
        meta: {
          title: "JamesXP — Noticias, tendencias y lanzamientos gaming",
          description:
            "JamesXP es la mesa independiente de James: titulares, cables Steam, gráficos RAWG y energía esports sin discurso de agencia.",
        },
        nav: {
          home: "Inicio",
          about: "Nosotros",
          news: "Noticias",
          trending: "Tendencias",
          reviews: "Análisis",
          upcoming: "Próximos",
          esports: "Esports",
          guides: "Guías",
          topGames: "Top juegos",
          releases: "Lanzamientos",
          community: "Comunidad",
          more: "Más",
          contactCta: "Contacto",
          seeAll: "VER TODO",
          a11y: {
            primary: "Principal",
            moreMenu: "Más secciones",
            openMenu: "Abrir menú de navegación",
            closeMenu: "Cerrar menú de navegación",
            brandLink: "Ir al inicio de JamesXP",
            contactCta: "Enviar un aviso o contactar a JamesXP",
            seeAllTrending: "Ver todos los juegos en tendencia",
            seeAllProjects: "Ver todos los proyectos",
          },
        },
        hero: {
          kicker: "Noticias · Parches · Drops · Esports",
          title:
            "El cable del jugador — análisis, verdad sin humo y gráficos que se refrescan mientras lees",
          description:
            "JamesXP es un newsroom en solitario pensado para velocidad: titulares Steam, latidos del catálogo RAWG y un layout que se siente más IGN que un deck comercial.",
          ctaPrimary: "Abrir la sala de noticias",
          ctaSecondary: "Hub de tendencias",
          a11y: {
            ctaPrimary: "Abrir la sala de noticias de JamesXP",
            ctaSecondary: "Abrir el hub de juegos en tendencia",
            heroBackdrop: "Fotografía atmosférica de arena gaming",
            livePicks: "Selección en vivo desde RAWG",
          },
        },
        intro: {
          statement:
            "Cobertura independiente con acabado esports — menos slides, más drops.",
        },
        featured: {
          imageAlt: "Spotlight destacado — selección en vivo desde RAWG",
        },
        story: {
          title: "Por qué existe JamesXP",
          body: 'Muchos "sitios gaming" siguen sonando a brochure. JamesXP es lo contrario: un feed liderado por un creador que persigue lo que la gente comenta de verdad — parches, metas, lanzamientos sorpresa y drama de LAN — con datos honestos porque vienen de APIs públicas.',
          a11y: {
            decor: "Acento decorativo en cuadrícula",
          },
        },
        trending: {
          title: "Tendencias en el cable",
          seeAll: "VER TODO",
          a11y: {
            section: "Juegos en tendencia",
            cardImage: "Arte del juego",
            metric: "Valoración y engagement de la comunidad",
            seeAllTrending: "Ver todos los juegos en tendencia",
            loading: "Cargando juegos en tendencia",
          },
        },
        showcase: {
          title: "Cuadrícula spotlight",
          subtitle:
            "Destacados RAWG — las mismas tarjetas se refrescan con ISR para que no veas el meta del mes pasado.",
          seeAll: "VER TODO",
          a11y: {
            section: "Cuadrícula spotlight gaming",
            tile: "Arte del escaparate",
            seeAllProjects: "Abrir el hub de noticias para más cobertura",
          },
        },
        newReleases: {
          title: "Nuevos lanzamientos",
          subtitle:
            "Filtra el catálogo RAWG en vivo: últimos 30 días, tendencias, próximos estrenos, populares, recién añadidos o por género.",
          ctaLabel: "Abrir en RAWG",
          filters: {
            filterLabel: "Vista",
            genreLabel: "Género",
            allGenres: "Todos los géneros",
            options: {
              last30: "Últimos 30 días",
              trending: "Tendencia",
              upcoming: "Próximos",
              popular: "Populares",
              added: "Recién añadidos",
              genres: "Géneros",
            },
          },
          a11y: {
            section: "Nuevos lanzamientos",
            list: "Juegos destacados",
            external: "Abrir ficha del juego en RAWG",
            cardImage: "Arte del juego",
            loading: "Cargando nuevos lanzamientos",
          },
        },
        gamingNews: {
          title: "Últimos titulares",
          subtitle:
            "Notas de parche Steam y cables de estudio fusionados en una columna fácil de escanear.",
          readMore: "Leer artículo",
          emptyTitle: "El feed está en silencio",
          emptyBody:
            "No pudimos alcanzar los endpoints de noticias Steam. Reintenta en unos minutos o ve al hub de noticias.",
          a11y: {
            section: "Noticias gaming",
            list: "Artículos de noticias",
            external: "Leer artículo completo",
            loading: "Cargando noticias gaming",
          },
        },
        newsletter: {
          title: "Recibe el ping XP",
          description:
            "James manda un resumen semanal breve — sin relleno, sin spam de publisher, solo titulares que merecen cola.",
          emailPlaceholder: "Introduce tu correo",
          submit: "Suscribirme",
          a11y: {
            section: "Suscripción al boletín",
            form: "Suscríbete a las novedades",
            email: "Correo electrónico",
            submit: "Enviar suscripción",
          },
        },
        footer: {
          aboutTitle: "Sobre JamesXP",
          aboutBody:
            "JamesXP es una mesa de noticias gaming independiente de James — pensada como un medio moderno, no como una agencia de servicios.",
          midBody:
            "Los titulares se apoyan en cables públicos de Steam, los gráficos en RAWG y la voz sigue siendo humana.",
          contactTitle: "Contacto",
          contactBody:
            "¿Scoop, corrección o colaboración? Escribe — James lee cada mensaje.",
          phone: "+34 900 000 220",
          brandHandle: "@jamesxp",
          links: [
            {
              label: "Nosotros",
              href: "#about",
            },
            {
              label: "Sala de noticias",
              href: "/es/news",
            },
            {
              label: "Nuevos lanzamientos",
              href: "#new-releases",
            },
            {
              label: "Spotlight",
              href: "#showcase",
            },
            {
              label: "Contacto",
              href: "#contact",
            },
          ],
          copyright: "© 2026 JamesXP. Todos los derechos reservados.",
          a11y: {
            socialNav: "Enlaces a redes sociales",
            socialFacebook: "Facebook",
            socialInstagram: "Instagram",
            socialTwitter: "X (Twitter)",
            socialLinkedin: "LinkedIn",
            phone: "Número de teléfono",
          },
        },
      },
      news: {
        meta: {
          title: "JamesXP — Sala de noticias",
          description:
            "Titulares Steam buscables, carril RAWG y layout editorial para cobertura gaming moderna.",
        },
        pageTitle: "Sala de noticias",
        hubEyebrow: "Mesa de inteligencia JamesXP",
        searchPlaceholder: "Buscar titulares…",
        searchSubmit: "Buscar",
        railTitle: "Selección del catálogo en vivo",
        featuredEyebrow: "Historia destacada",
        featuredRead: "Leer reportaje",
        gridSection: "Titulares en tendencia",
        latestGames: "Últimos drops del catálogo",
        emptyTitle: "Sin coincidencias",
        emptyBody:
          "Prueba otra palabra clave o restablece los filtros para ver todo el cable.",
        paginationPrev: "Anterior",
        paginationNext: "Siguiente",
        categories: {
          all: "Todo",
          updates: "Actualizaciones",
          community: "Comunidad",
        },
        a11y: {
          search: "Buscar noticias gaming",
          featured: "Artículo gaming destacado",
          rail: "Carril de juegos RAWG",
          pagination: "Paginación",
        },
      },
      hub: {
        reviews: {
          metaTitle: "Análisis — JamesXP",
          metaDescription:
            "Críticas, puntuaciones y largos de James — hub en construcción.",
          title: "Análisis",
          body: "Aquí vivirán las críticas extensas, tarjetas de puntuación y rerankings estacionales. Mientras llega el CMS, entra en la sala de noticias o revisa los gráficos RAWG del inicio.",
          ctaHome: "Volver al inicio",
        },
        trending: {
          metaTitle: "Tendencias — JamesXP",
          metaDescription:
            "Lo que la comunidad arranca ahora — con orden RAWG y pronto capas de comentario de James.",
          title: "Tendencias",
          body: "Tendencias es el pulso en vivo: instalaciones nuevas, clips virales y drops sorpresa. Pronto añadiremos anotaciones de James sobre el orden trending de RAWG.",
          ctaHome: "Volver al inicio",
        },
        upcoming: {
          metaTitle: "Próximos juegos — JamesXP",
          metaDescription:
            "Radar de lanzamientos — fechas desde el catálogo público RAWG.",
          title: "Próximos juegos",
          body: 'Sigue los próximos 90 días con filtros listos para calendario. Los datos vienen del orden "upcoming" de RAWG mientras James añade contexto editorial.',
          ctaHome: "Volver al inicio",
        },
        esports: {
          metaTitle: "Esports — JamesXP",
          metaDescription:
            "Calendarios, fichajes y energía LAN — el vertical esports de JamesXP está en marcha.",
          title: "Esports",
          body: "La cobertura esports reunirá calendarios, metas de parche y arcos narrativos. Por ahora sigue la sala de noticias para titulares de grandes eventos vía Steam.",
          ctaHome: "Volver al inicio",
        },
        guides: {
          metaTitle: "Guías — JamesXP",
          metaDescription:
            "Builds, rutas de progreso y tips de temporada — curadas por James.",
          title: "Guías",
          body: "Las guías vivirán aquí como walkthroughs evergreen con vídeo complementario. Hasta el lanzamiento, usa los filtros del inicio para explorar géneros vía RAWG.",
          ctaHome: "Volver al inicio",
        },
        topGames: {
          metaTitle: "Top juegos — JamesXP",
          metaDescription:
            "Rankings, joyas ocultas y picks personales de James — con ratings RAWG y conteos de comunidad.",
          title: "Top juegos",
          body: "Esta tabla mezcla ratings + engagement de RAWG con shoutouts semanales de James. Los charts se refrescan solos vía ISR.",
          ctaHome: "Volver al inicio",
        },
        releases: {
          metaTitle: "Lanzamientos — JamesXP",
          metaDescription:
            "Listas de salida, parches day-one y drops sorpresa — el radar de lanzamientos de JamesXP.",
          title: "Lanzamientos",
          body: 'Lanzamientos centraliza todo lo que golpea tiendas digitales. Cruza con el módulo "Nuevos lanzamientos" del inicio para filtros RAWG.',
          ctaHome: "Volver al inicio",
        },
        community: {
          metaTitle: "Comunidad — JamesXP",
          metaDescription:
            "Drops de Discord, spotlights y voces lectoras para JamesXP.",
          title: "Comunidad",
          body: "Comunidad es donde la voz lectora se cruza con el filtro editorial de James — AMAs, highlight reels y mods llegarán pronto.",
          ctaHome: "Volver al inicio",
        },
      },
    };
  },
];

//# sourceMappingURL=lang_messages_es_json_%5Bjson%5D_cjs_0~0khh4._.js.map
