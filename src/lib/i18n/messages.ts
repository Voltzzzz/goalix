export const supportedLocales = ["pt", "en", "es"] as const;

export type Locale = (typeof supportedLocales)[number];

export const localeToIntl: Record<Locale, string> = {
  pt: "pt-PT",
  en: "en-US",
  es: "es-ES",
};

export const localeNames: Record<Locale, string> = {
  pt: "PT",
  en: "EN",
  es: "ES",
};

export const messages = {
  pt: {
    common: {
      games: "jogos",
      leagues: "ligas",
      homeTeam: "Casa",
      awayTeam: "Fora",
      regularSeason: "Fase regular",
      venueTbd: "estádio por confirmar",
      toBeDefined: "Por definir",
      pointsShort: "pts",
    },
    matchStatus: {
      halfTime: "Intervalo",
      final: "Final",
      scheduled: "Agendado",
      postponed: "Adiado",
      cancelled: "Cancelado",
      suspended: "Suspenso",
      kickoff: "kickoff",
    },
    nav: {
      home: "Início",
      live: "Ao vivo",
      dashboard: "Dashboard",
      search: "Pesquisa",
      competitions: "Competições",
    },
    header: {
      signIn: "Sign in",
      language: "Idioma",
      slogan: "Every match, every moment.",
    },
    search: {
      placeholder: "Pesquisar jogos, equipas, competições...",
      submitAria: "Pesquisar",
    },
    date: {
      today: "Hoje",
      tomorrow: "Amanhã",
    },
    home: {
      noMatchesTitle: "Sem jogos disponíveis",
      noMatchesDescription:
        "Não encontrámos partidas para a data selecionada nas competições configuradas.",
      ctaTitle: "Personaliza a home com ligas, favoritos e leitura rápida do dia",
      ctaDescription:
        "Inspiração direta no layout de referência: destaque forte, contexto imediato e navegação rápida entre competições.",
      exploreCompetitions: "Explorar competições",
      spotlightLiveTitle: "Ao vivo em destaque",
      spotlightFocusTitle: "Partidas em foco",
      spotlightLiveDescription:
        "Jogos com mais tração no momento, com score dominante e blocos rápidos de contexto.",
      spotlightFocusDescription:
        "Um painel intermédio para puxar o olho antes do feed compacto por competição.",
      feedLabel: "Feed principal",
      feedTitle: "Jogos por competição",
      feedDescription:
        "Feed compacto, denso e mais próximo da estrutura do HTML de referência.",
      featuredTeamsLabel: "Forma",
      featuredTeamsTitle: "Equipas em destaque",
      leagues: "ligas",
      live: "live",
      scheduled: "agendados",
      finished: "terminados",
      favoritesPulse: "Pulse dos favoritos",
      dayPulse: "Pulse do dia",
      pulseText:
        "O topo ganha um hero mais forte, toolbar segmentada e cards com mais hierarquia visual, mantendo a leitura rápida de muitos jogos na mesma vista.",
      inFeed: "no feed",
      featured: {
        details: "Ver detalhe",
        keyStats: "stats-chave · leitura rápida",
        matchDesk: "Match desk",
      },
      toolbar: {
        visible: "visíveis",
        all: "Todas",
        live: "Ao vivo",
        today: "Hoje",
        tomorrow: "Amanhã",
        favorites: "Favoritos",
      },
      spotlight: {
        radar: "Radar live",
        score: "Score",
        keyMoment: "Momento-chave",
        featuredGames: "jogos em destaque",
        matchCentre: "Match centre",
        inPlayAt: "em jogo no",
        kickoffAt: "Pontapé de saída às",
        startsAt: "Arranque às",
      },
      topMatches: {
        highlights: "Destaques",
        gamesInFocus: "Jogos em evidência",
        inFocus: "em foco",
      },
      competitionSidebar: {
        title: "Competições",
        subtitle: "Filtra o feed",
        clear: "limpar",
        helper: "disponíveis para afinar o centro de jogos.",
        games: "jogos",
      },
      miniStandings: {
        label: "Mini classificação",
        topFive: "Top 5",
      },
      empty: {
        favoritesTitle: "Sem jogos favoritos",
        favoritesDescription:
          "Os favoritos usam equipas e ligas guardadas no estado global. Ajusta os filtros ou muda de vista.",
        filterTitle: "Sem jogos para este filtro",
        filterDescription:
          "Tenta limpar as competições selecionadas ou trocar para Hoje/Amanhã.",
      },
    },
    dashboard: {
      label: "Dashboard do utilizador",
      title: "Centro pessoal Goalix",
      description:
        "Primeira versão da área pessoal, ligada aos teus favoritos locais e ao feed do dia. O objetivo aqui é transformar favoritos, leituras rápidas e próximos jogos num hub próprio.",
      livePriority: "live prioritários",
      upcoming: "próximos",
      completed: "terminados",
      source: "fonte",
      openFavoritesFeed: "Abrir feed favoritos",
      manageInterests: "Gerir interesses",
      stats: {
        savedTeams: "Equipas guardadas",
        savedTeamsHelper: "base local pronta para personalização",
        followedCompetitions: "Competições seguidas",
        followedCompetitionsHelper: "ligadas ao radar pessoal",
        liveRadar: "Radar ao vivo",
        liveRadarHelper: "jogos relevantes neste momento",
        nextKickoff: "Próximo kickoff",
        noKickoff: "sem jogo agendado",
      },
      sections: {
        favoritesRadar: "Radar dos favoritos",
        favoritesRadarDescription:
          "Jogos filtrados pelas equipas e competições guardadas no estado local.",
        openFeed: "Abrir feed",
        liveNow: "Ao vivo agora",
        upcomingGames: "Próximos jogos",
        savedTeams: "Equipas guardadas",
        savedTeamsDescription:
          "Cards iniciais para acompanhar contexto, forma e links rápidos para cada equipa.",
        shortcuts: "Atalhos",
        shortcutsDescription:
          "Primeiros blocos pensados para virar uma dashboard realmente útil.",
        followedCompetitions: "Competições seguidas",
        followedCompetitionsDescription:
          "Resumo rápido do que está a acontecer nas ligas mais importantes para ti.",
        nextIteration: "Próxima iteração",
        nextIterationDescription: "O que esta dashboard deve ganhar a seguir.",
      },
      empty: {
        noLive: "Sem jogos ao vivo",
        noLiveDescription:
          "Quando os teus favoritos entrarem em campo, aparecem aqui primeiro.",
        noUpcoming: "Sem agenda próxima",
        noUpcomingDescription:
          "O feed atual ainda não trouxe próximos jogos para os teus favoritos.",
        noRelevant: "Sem jogos relevantes no feed",
        noRelevantDescription:
          "A base de favoritos já existe; falta agora alimentar mais jogos e preferências.",
        noTeams: "Sem equipas carregadas",
        noTeamsDescription:
          "A store já tem IDs guardados, mas ainda falta resolver mais contexto para estas equipas.",
        noCompetitions: "Sem competições resolvidas",
        noCompetitionsDescription:
          "Boa base para a próxima fase: preferências por liga, alertas e classificações dedicadas.",
      },
      cards: {
        savedTeam: "Equipa guardada",
        code: "Código",
        coach: "Treinador",
        stadium: "Estádio",
        followedCompetition: "Competição seguida",
        nextKickoff: "Próximo kickoff",
        noScheduled: "Sem jogo agendado no feed atual",
      },
      actions: {
        open: "Abrir",
        liveNow: "Abrir live agora",
        liveNowDescription:
          "Salta diretamente para o feed ao vivo e acompanha os jogos com maior prioridade.",
        manageFavorites: "Gerir favoritos",
        manageFavoritesDescription:
          "Pesquisa equipas e competições para crescer esta dashboard sem mexer na estrutura.",
        exploreCompetitions: "Explorar competições",
        exploreCompetitionsDescription:
          "Descobre mais ligas e abre espaço para hubs pessoais por competição.",
        alerts: "Alertas e notificações",
        alertsDescription:
          "Bloco reservado para a próxima iteração: golos, kickoffs e finais em tempo real.",
      },
      nextIteration: {
        persistentProfile: "Perfil persistente",
        persistentProfileDescription:
          "Guardar favoritos, preferência de vista e dashboards personalizadas por utilizador.",
        realAlerts: "Alertas reais",
        realAlertsDescription:
          "Golos, início, intervalo e final com regras por equipa ou competição.",
        configurableWidgets: "Widgets configuráveis",
        configurableWidgetsDescription:
          "Mover cards, escolher competições e criar um layout verdadeiramente pessoal.",
      },
    },
    signIn: {
      eyebrow: "Autenticação",
      title: "Entrar no Goalix",
      description:
        "Primeiro passo para uma conta real: autenticação, favoritos persistentes, alertas e dashboards pessoais.",
      email: "Email",
      password: "Palavra-passe",
      emailPlaceholder: "o-teu-email@goalix.com",
      passwordPlaceholder: "Introduz a tua palavra-passe",
      continue: "Continuar",
      google: "Continuar com Google",
      guest: "Continuar em modo demo",
      createAccount: "Criar conta",
      noAccount: "Ainda sem conta?",
      helperTitle: "O que desbloqueia",
      helperItems: [
        "Favoritos persistentes entre dispositivos",
        "Alertas por equipa, competição e jogo",
        "Dashboard pessoal configurável",
      ],
    },
  },
  en: {
    common: {
      games: "games",
      leagues: "leagues",
      homeTeam: "Home",
      awayTeam: "Away",
      regularSeason: "Regular season",
      venueTbd: "venue TBD",
      toBeDefined: "TBD",
      pointsShort: "pts",
    },
    matchStatus: {
      halfTime: "Half-time",
      final: "Final",
      scheduled: "Scheduled",
      postponed: "Postponed",
      cancelled: "Cancelled",
      suspended: "Suspended",
      kickoff: "kickoff",
    },
    nav: {
      home: "Home",
      live: "Live",
      dashboard: "Dashboard",
      search: "Search",
      competitions: "Competitions",
    },
    header: {
      signIn: "Sign in",
      language: "Language",
      slogan: "Every match, every moment.",
    },
    search: {
      placeholder: "Search matches, teams, competitions...",
      submitAria: "Search",
    },
    date: {
      today: "Today",
      tomorrow: "Tomorrow",
    },
    home: {
      noMatchesTitle: "No matches available",
      noMatchesDescription:
        "We could not find matches for the selected date in the configured competitions.",
      ctaTitle: "Personalize the home with leagues, favorites and fast daily reading",
      ctaDescription:
        "Direct inspiration from the reference layout: strong highlight, immediate context and quick competition navigation.",
      exploreCompetitions: "Explore competitions",
      spotlightLiveTitle: "Live spotlight",
      spotlightFocusTitle: "Matches in focus",
      spotlightLiveDescription:
        "Games with the most traction right now, with dominant score reading and quick context blocks.",
      spotlightFocusDescription:
        "An intermediate panel to pull attention before the compact competition feed.",
      feedLabel: "Main feed",
      feedTitle: "Matches by competition",
      feedDescription:
        "Compact, denser feed shaped closer to the reference HTML structure.",
      featuredTeamsLabel: "Form",
      featuredTeamsTitle: "Teams in focus",
      leagues: "leagues",
      live: "live",
      scheduled: "scheduled",
      finished: "finished",
      favoritesPulse: "Favorites pulse",
      dayPulse: "Day pulse",
      pulseText:
        "The top area gets a stronger hero, segmented toolbar and cards with more hierarchy while keeping fast reading across many matches.",
      inFeed: "in feed",
      featured: {
        details: "View details",
        keyStats: "key stats · quick read",
        matchDesk: "Match desk",
      },
      toolbar: {
        visible: "visible",
        all: "All",
        live: "Live",
        today: "Today",
        tomorrow: "Tomorrow",
        favorites: "Favorites",
      },
      spotlight: {
        radar: "Live radar",
        score: "Score",
        keyMoment: "Key moment",
        featuredGames: "featured games",
        matchCentre: "Match centre",
        inPlayAt: "in play at",
        kickoffAt: "Kickoff at",
        startsAt: "Starts at",
      },
      topMatches: {
        highlights: "Highlights",
        gamesInFocus: "Games in focus",
        inFocus: "in focus",
      },
      competitionSidebar: {
        title: "Competitions",
        subtitle: "Filter the feed",
        clear: "clear",
        helper: "available to refine the match centre.",
        games: "games",
      },
      miniStandings: {
        label: "Mini standings",
        topFive: "Top 5",
      },
      empty: {
        favoritesTitle: "No favorite matches",
        favoritesDescription:
          "Favorites use teams and leagues saved in global state. Adjust filters or switch the view.",
        filterTitle: "No matches for this filter",
        filterDescription:
          "Try clearing selected competitions or switching to Today/Tomorrow.",
      },
    },
    dashboard: {
      label: "User dashboard",
      title: "Goalix personal hub",
      description:
        "First version of the personal area, connected to your local favorites and today's feed. The goal is to turn favorites, quick reads and upcoming matches into a proper hub.",
      livePriority: "live priority",
      upcoming: "upcoming",
      completed: "completed",
      source: "source",
      openFavoritesFeed: "Open favorites feed",
      manageInterests: "Manage interests",
      stats: {
        savedTeams: "Saved teams",
        savedTeamsHelper: "local base ready for personalization",
        followedCompetitions: "Followed competitions",
        followedCompetitionsHelper: "connected to your personal radar",
        liveRadar: "Live radar",
        liveRadarHelper: "relevant matches right now",
        nextKickoff: "Next kickoff",
        noKickoff: "no scheduled match",
      },
      sections: {
        favoritesRadar: "Favorites radar",
        favoritesRadarDescription:
          "Matches filtered by teams and competitions saved in local state.",
        openFeed: "Open feed",
        liveNow: "Live now",
        upcomingGames: "Upcoming games",
        savedTeams: "Saved teams",
        savedTeamsDescription:
          "Starter cards to track context, form and quick links for each team.",
        shortcuts: "Shortcuts",
        shortcutsDescription:
          "First building blocks to turn this into a genuinely useful dashboard.",
        followedCompetitions: "Followed competitions",
        followedCompetitionsDescription:
          "Quick summary of what is happening in the leagues that matter most to you.",
        nextIteration: "Next iteration",
        nextIterationDescription: "What this dashboard should gain next.",
      },
      empty: {
        noLive: "No live matches",
        noLiveDescription: "When your favorites are on the pitch, they show up here first.",
        noUpcoming: "No upcoming schedule",
        noUpcomingDescription:
          "The current feed has not brought upcoming matches for your favorites yet.",
        noRelevant: "No relevant matches in the feed",
        noRelevantDescription:
          "The favorites base already exists; now it needs more matches and preferences.",
        noTeams: "No teams loaded",
        noTeamsDescription:
          "The store already has saved IDs, but more context still needs to be resolved for these teams.",
        noCompetitions: "No competitions resolved",
        noCompetitionsDescription:
          "Solid base for the next phase: league preferences, alerts and dedicated standings.",
      },
      cards: {
        savedTeam: "Saved team",
        code: "Code",
        coach: "Coach",
        stadium: "Stadium",
        followedCompetition: "Followed competition",
        nextKickoff: "Next kickoff",
        noScheduled: "No scheduled match in the current feed",
      },
      actions: {
        open: "Open",
        liveNow: "Open live now",
        liveNowDescription:
          "Jump straight into the live feed and follow the highest-priority matches.",
        manageFavorites: "Manage favorites",
        manageFavoritesDescription:
          "Search teams and competitions to grow this dashboard without changing its structure.",
        exploreCompetitions: "Explore competitions",
        exploreCompetitionsDescription:
          "Discover more leagues and make room for personal competition hubs.",
        alerts: "Alerts and notifications",
        alertsDescription:
          "Reserved block for the next iteration: goals, kickoffs and full-time updates in real time.",
      },
      nextIteration: {
        persistentProfile: "Persistent profile",
        persistentProfileDescription:
          "Save favorites, preferred view and personalized dashboards per user.",
        realAlerts: "Real alerts",
        realAlertsDescription:
          "Goals, kickoff, half-time and full-time with rules by team or competition.",
        configurableWidgets: "Configurable widgets",
        configurableWidgetsDescription:
          "Move cards, choose competitions and build a truly personal layout.",
      },
    },
    signIn: {
      eyebrow: "Authentication",
      title: "Sign in to Goalix",
      description:
        "First step toward a real account: authentication, persistent favorites, alerts and personal dashboards.",
      email: "Email",
      password: "Password",
      emailPlaceholder: "your-email@goalix.com",
      passwordPlaceholder: "Enter your password",
      continue: "Continue",
      google: "Continue with Google",
      guest: "Continue in demo mode",
      createAccount: "Create account",
      noAccount: "No account yet?",
      helperTitle: "What it unlocks",
      helperItems: [
        "Persistent favorites across devices",
        "Alerts by team, competition and match",
        "Configurable personal dashboard",
      ],
    },
  },
  es: {
    common: {
      games: "partidos",
      leagues: "ligas",
      homeTeam: "Casa",
      awayTeam: "Fuera",
      regularSeason: "Temporada regular",
      venueTbd: "estadio por confirmar",
      toBeDefined: "Por definir",
      pointsShort: "pts",
    },
    matchStatus: {
      halfTime: "Descanso",
      final: "Final",
      scheduled: "Programado",
      postponed: "Aplazado",
      cancelled: "Cancelado",
      suspended: "Suspendido",
      kickoff: "kickoff",
    },
    nav: {
      home: "Inicio",
      live: "En vivo",
      dashboard: "Dashboard",
      search: "Buscar",
      competitions: "Competiciones",
    },
    header: {
      signIn: "Sign in",
      language: "Idioma",
      slogan: "Every match, every moment.",
    },
    search: {
      placeholder: "Buscar partidos, equipos, competiciones...",
      submitAria: "Buscar",
    },
    date: {
      today: "Hoy",
      tomorrow: "Mañana",
    },
    home: {
      noMatchesTitle: "No hay partidos disponibles",
      noMatchesDescription:
        "No encontramos partidos para la fecha seleccionada en las competiciones configuradas.",
      ctaTitle: "Personaliza la home con ligas, favoritos y lectura rápida del día",
      ctaDescription:
        "Inspiración directa en el layout de referencia: destaque fuerte, contexto inmediato y navegación rápida entre competiciones.",
      exploreCompetitions: "Explorar competiciones",
      spotlightLiveTitle: "En vivo en destaque",
      spotlightFocusTitle: "Partidos en foco",
      spotlightLiveDescription:
        "Partidos con más tracción ahora mismo, con score dominante y bloques rápidos de contexto.",
      spotlightFocusDescription:
        "Un panel intermedio para atraer la atención antes del feed compacto por competición.",
      feedLabel: "Feed principal",
      feedTitle: "Partidos por competición",
      feedDescription:
        "Feed compacto, más denso y más cercano a la estructura del HTML de referencia.",
      featuredTeamsLabel: "Forma",
      featuredTeamsTitle: "Equipos en destaque",
      leagues: "ligas",
      live: "live",
      scheduled: "programados",
      finished: "terminados",
      favoritesPulse: "Pulso de favoritos",
      dayPulse: "Pulso del día",
      pulseText:
        "La parte superior gana un hero más fuerte, toolbar segmentada y tarjetas con más jerarquía visual, manteniendo la lectura rápida de muchos partidos en la misma vista.",
      inFeed: "en el feed",
      featured: {
        details: "Ver detalle",
        keyStats: "stats clave · lectura rápida",
        matchDesk: "Match desk",
      },
      toolbar: {
        visible: "visibles",
        all: "Todas",
        live: "En vivo",
        today: "Hoy",
        tomorrow: "Mañana",
        favorites: "Favoritos",
      },
      spotlight: {
        radar: "Radar live",
        score: "Score",
        keyMoment: "Momento clave",
        featuredGames: "partidos en destaque",
        matchCentre: "Match centre",
        inPlayAt: "en juego en",
        kickoffAt: "Inicio a las",
        startsAt: "Empieza a las",
      },
      topMatches: {
        highlights: "Destacados",
        gamesInFocus: "Partidos en foco",
        inFocus: "en foco",
      },
      competitionSidebar: {
        title: "Competiciones",
        subtitle: "Filtra el feed",
        clear: "limpiar",
        helper: "disponibles para afinar el centro de partidos.",
        games: "partidos",
      },
      miniStandings: {
        label: "Mini clasificación",
        topFive: "Top 5",
      },
      empty: {
        favoritesTitle: "Sin partidos favoritos",
        favoritesDescription:
          "Los favoritos usan equipos y ligas guardados en el estado global. Ajusta los filtros o cambia de vista.",
        filterTitle: "Sin partidos para este filtro",
        filterDescription:
          "Prueba a limpiar las competiciones seleccionadas o cambiar a Hoy/Mañana.",
      },
    },
    dashboard: {
      label: "Dashboard del usuario",
      title: "Centro personal Goalix",
      description:
        "Primera versión del área personal, conectada a tus favoritos locales y al feed del día. El objetivo aquí es convertir favoritos, lecturas rápidas y próximos partidos en un hub propio.",
      livePriority: "live prioritarios",
      upcoming: "próximos",
      completed: "terminados",
      source: "fuente",
      openFavoritesFeed: "Abrir feed de favoritos",
      manageInterests: "Gestionar intereses",
      stats: {
        savedTeams: "Equipos guardados",
        savedTeamsHelper: "base local lista para personalización",
        followedCompetitions: "Competiciones seguidas",
        followedCompetitionsHelper: "ligadas al radar personal",
        liveRadar: "Radar en vivo",
        liveRadarHelper: "partidos relevantes en este momento",
        nextKickoff: "Próximo kickoff",
        noKickoff: "sin partido programado",
      },
      sections: {
        favoritesRadar: "Radar de favoritos",
        favoritesRadarDescription:
          "Partidos filtrados por equipos y competiciones guardados en el estado local.",
        openFeed: "Abrir feed",
        liveNow: "En vivo ahora",
        upcomingGames: "Próximos partidos",
        savedTeams: "Equipos guardados",
        savedTeamsDescription:
          "Tarjetas iniciales para seguir contexto, forma y accesos rápidos para cada equipo.",
        shortcuts: "Atajos",
        shortcutsDescription:
          "Primeros bloques pensados para convertir esto en un dashboard realmente útil.",
        followedCompetitions: "Competiciones seguidas",
        followedCompetitionsDescription:
          "Resumen rápido de lo que está pasando en las ligas más importantes para ti.",
        nextIteration: "Próxima iteración",
        nextIterationDescription: "Lo que este dashboard debe ganar a continuación.",
      },
      empty: {
        noLive: "Sin partidos en vivo",
        noLiveDescription: "Cuando tus favoritos entren en juego, aparecerán aquí primero.",
        noUpcoming: "Sin agenda próxima",
        noUpcomingDescription:
          "El feed actual aún no ha traído próximos partidos para tus favoritos.",
        noRelevant: "Sin partidos relevantes en el feed",
        noRelevantDescription:
          "La base de favoritos ya existe; ahora faltan más partidos y preferencias.",
        noTeams: "Sin equipos cargados",
        noTeamsDescription:
          "La store ya tiene IDs guardados, pero todavía falta resolver más contexto para estos equipos.",
        noCompetitions: "Sin competiciones resueltas",
        noCompetitionsDescription:
          "Buena base para la siguiente fase: preferencias por liga, alertas y clasificaciones dedicadas.",
      },
      cards: {
        savedTeam: "Equipo guardado",
        code: "Código",
        coach: "Entrenador",
        stadium: "Estadio",
        followedCompetition: "Competición seguida",
        nextKickoff: "Próximo kickoff",
        noScheduled: "Sin partido programado en el feed actual",
      },
      actions: {
        open: "Abrir",
        liveNow: "Abrir live ahora",
        liveNowDescription:
          "Salta directamente al feed en vivo y sigue los partidos con mayor prioridad.",
        manageFavorites: "Gestionar favoritos",
        manageFavoritesDescription:
          "Busca equipos y competiciones para hacer crecer este dashboard sin cambiar su estructura.",
        exploreCompetitions: "Explorar competiciones",
        exploreCompetitionsDescription:
          "Descubre más ligas y abre espacio para hubs personales por competición.",
        alerts: "Alertas y notificaciones",
        alertsDescription:
          "Bloque reservado para la próxima iteración: goles, kickoffs y finales en tiempo real.",
      },
      nextIteration: {
        persistentProfile: "Perfil persistente",
        persistentProfileDescription:
          "Guardar favoritos, preferencia de vista y dashboards personalizadas por usuario.",
        realAlerts: "Alertas reales",
        realAlertsDescription:
          "Goles, inicio, descanso y final con reglas por equipo o competición.",
        configurableWidgets: "Widgets configurables",
        configurableWidgetsDescription:
          "Mover tarjetas, elegir competiciones y crear un layout verdaderamente personal.",
      },
    },
    signIn: {
      eyebrow: "Autenticación",
      title: "Iniciar sesión en Goalix",
      description:
        "Primer paso hacia una cuenta real: autenticación, favoritos persistentes, alertas y dashboards personales.",
      email: "Email",
      password: "Contraseña",
      emailPlaceholder: "tu-email@goalix.com",
      passwordPlaceholder: "Introduce tu contraseña",
      continue: "Continuar",
      google: "Continuar con Google",
      guest: "Continuar en modo demo",
      createAccount: "Crear cuenta",
      noAccount: "¿Aún sin cuenta?",
      helperTitle: "Qué desbloquea",
      helperItems: [
        "Favoritos sincronizados entre dispositivos",
        "Alertas por equipo, competición y partido",
        "Dashboard personal configurable",
      ],
    },
  },
} as const;

export type LocaleMessages = (typeof messages)[Locale];
