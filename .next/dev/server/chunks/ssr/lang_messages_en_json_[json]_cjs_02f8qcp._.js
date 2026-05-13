module.exports = [
  "[project]/lang/messages/en.json.[json].cjs [app-rsc] (ecmascript)",
  (__turbopack_context__, module, exports) => {
    module.exports = {
      common: {
        appName: "JamesXP",
        metaSiteName: "JamesXP — Gaming news & trends",
        a11y: {
          languageSwitcherNav: "Language switcher",
          languageCurrent: "Current language",
          languageSwitchTo: "Switch language to",
        },
      },
      home: {
        meta: {
          title: "JamesXP — Gaming news, trends & releases",
          description:
            "JamesXP is an independent gaming media desk by James — breaking headlines, Steam wires, RAWG-powered charts, and esports energy without the agency fluff.",
        },
        nav: {
          home: "Home",
          about: "About",
          news: "News",
          trending: "Trending",
          reviews: "Reviews",
          upcoming: "Upcoming",
          esports: "Esports",
          guides: "Guides",
          topGames: "Top games",
          releases: "Releases",
          community: "Community",
          more: "More",
          contactCta: "Tip us",
          seeAll: "SEE ALL",
          a11y: {
            primary: "Primary",
            moreMenu: "More sections",
            openMenu: "Open navigation menu",
            closeMenu: "Close navigation menu",
            brandLink: "Go to JamesXP home",
            contactCta: "Send a tip or contact JamesXP",
            seeAllTrending: "See all trending games",
            seeAllProjects: "See all projects",
          },
        },
        hero: {
          kicker: "News · Patches · Drops · Esports",
          title:
            "The player’s wire — reviews, leaks-adjacent truth, and charts that refresh while you scroll",
          description:
            "JamesXP is a solo-run gaming newsroom built for speed: Steam headlines, RAWG catalog pulses, and a layout that feels closer to IGN than a pitch deck.",
          ctaPrimary: "Open the news desk",
          ctaSecondary: "Trending hub",
          a11y: {
            ctaPrimary: "Open the JamesXP news desk",
            ctaSecondary: "Open the trending games hub",
            heroBackdrop: "Atmospheric gaming arena photography",
            livePicks: "Live picks from RAWG",
          },
        },
        intro: {
          statement:
            "Independent coverage with esports polish — fewer decks, more drops.",
        },
        featured: {
          imageAlt: "Featured spotlight — live catalog pick from RAWG",
        },
        story: {
          title: "Why JamesXP exists",
          body: "Most “gaming sites” still read like vendor brochures. JamesXP is the opposite: a creator-led feed that chases what players are actually talking about — patches, metas, surprise launches, and LAN-hall drama — with data that stays honest because it comes straight from public APIs.",
          a11y: {
            decor: "Decorative grid accent",
          },
        },
        trending: {
          title: "Trending on the wire",
          seeAll: "SEE ALL",
          a11y: {
            section: "Trending games",
            cardImage: "Game artwork",
            metric: "Rating and community engagement",
            seeAllTrending: "See all trending games",
            loading: "Loading trending games",
          },
        },
        showcase: {
          title: "Spotlight grid",
          subtitle:
            "Hand-picked RAWG standouts — the same cards refresh on ISR so you’re never staring at last month’s meta.",
          seeAll: "SEE ALL",
          a11y: {
            section: "Gaming spotlight grid",
            tile: "Showcase artwork",
            seeAllProjects: "Open the news hub for more coverage",
          },
        },
        newReleases: {
          title: "New releases",
          subtitle:
            "Filter the live RAWG catalog — last 30 days, trending drops, upcoming launches, popular hits, recently added titles, or browse by genre.",
          ctaLabel: "Open on RAWG",
          filters: {
            filterLabel: "View",
            genreLabel: "Genre",
            allGenres: "All genres",
            options: {
              last30: "Last 30 days",
              trending: "Trending",
              upcoming: "Upcoming",
              popular: "Popular",
              added: "Recently added",
              genres: "Genres",
            },
          },
          a11y: {
            section: "New releases",
            list: "Highlighted games",
            external: "Open game profile on RAWG",
            cardImage: "Game artwork",
            loading: "Loading new releases",
          },
        },
        gamingNews: {
          title: "Latest headlines",
          subtitle:
            "Steam patch notes and studio wires merged into one scan-friendly column.",
          readMore: "Read article",
          emptyTitle: "Feed is quiet",
          emptyBody:
            "We could not reach the Steam news endpoints. Retry shortly or jump to the news hub for more sources.",
          a11y: {
            section: "Gaming news",
            list: "News articles",
            external: "Read full article",
            loading: "Loading gaming news",
          },
        },
        newsletter: {
          title: "Get the XP ping",
          description:
            "James drops a tight weekly recap — no fluff, no publisher spam, just the headlines worth queueing for.",
          emailPlaceholder: "Enter email address",
          submit: "Subscribe",
          a11y: {
            section: "Newsletter signup",
            form: "Subscribe to updates",
            email: "Email address",
            submit: "Submit subscription",
          },
        },
        footer: {
          aboutTitle: "About JamesXP",
          aboutBody:
            "JamesXP is an independent gaming news desk run by James — built to feel like a modern media outlet, not a services agency.",
          midBody:
            "Headlines lean on Steam’s public wires, charts lean on RAWG, and the voice stays human.",
          contactTitle: "Tip us",
          contactBody:
            "Got a scoop, correction, or collab idea? Hit the tip line — James reads every message.",
          phone: "+1 (555) 014‑2200",
          brandHandle: "@jamesxp",
          links: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "News desk",
              href: "/en/news",
            },
            {
              label: "New releases",
              href: "#new-releases",
            },
            {
              label: "Spotlight",
              href: "#showcase",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
          copyright: "© 2026 JamesXP. All rights reserved.",
          a11y: {
            socialNav: "Social media links",
            socialFacebook: "Facebook",
            socialInstagram: "Instagram",
            socialTwitter: "X (Twitter)",
            socialLinkedin: "LinkedIn",
            phone: "Phone number",
          },
        },
      },
      news: {
        meta: {
          title: "JamesXP — News desk",
          description:
            "Searchable Steam headlines, RAWG rails, and an editorial layout tuned for modern gaming coverage.",
        },
        pageTitle: "News desk",
        hubEyebrow: "JamesXP intelligence desk",
        searchPlaceholder: "Search headlines…",
        searchSubmit: "Search",
        railTitle: "Live catalog picks",
        featuredEyebrow: "Featured story",
        featuredRead: "Read feature",
        gridSection: "Trending headlines",
        latestGames: "Latest catalog drops",
        emptyTitle: "Nothing matched",
        emptyBody:
          "Try another keyword or reset your filters to see the full wire.",
        paginationPrev: "Previous",
        paginationNext: "Next",
        categories: {
          all: "All",
          updates: "Updates",
          community: "Community",
        },
        a11y: {
          search: "Search gaming news",
          featured: "Featured gaming article",
          rail: "RAWG games rail",
          pagination: "Pagination",
        },
      },
      hub: {
        reviews: {
          metaTitle: "Reviews — JamesXP",
          metaDescription:
            "Scorecards, critiques, and long-read reviews curated by James — hub launching soon.",
          title: "Reviews",
          body: "This desk will host James’ long-form reviews, scorecards, and seasonal rerankings. Until the CMS lands, jump into the newsroom for fresh takes or browse RAWG charts on the homepage.",
          ctaHome: "Back to home",
        },
        trending: {
          metaTitle: "Trending — JamesXP",
          metaDescription:
            "What the community is booting up right now — powered by RAWG ordering and James’ commentary layers (coming soon).",
          title: "Trending",
          body: "Trending is the live pulse: new installs, viral clips, and surprise drops. This hub will soon add James’ annotations on top of RAWG’s trending ordering.",
          ctaHome: "Back to home",
        },
        upcoming: {
          metaTitle: "Upcoming games — JamesXP",
          metaDescription:
            "Release radar for the next big launches — dates sourced from RAWG’s public catalog.",
          title: "Upcoming games",
          body: "Track the next 90 days of launches with calendar-ready filters. Data hydrates from RAWG’s upcoming ordering while James wires editorial context.",
          ctaHome: "Back to home",
        },
        esports: {
          metaTitle: "Esports — JamesXP",
          metaDescription:
            "Schedules, roster moves, and LAN energy — the esports vertical for JamesXP is spinning up.",
          title: "Esports",
          body: "Esports coverage will aggregate schedules, patch metas, and storyline arcs. For now, follow the news desk for major event headlines pulled from Steam feeds.",
          ctaHome: "Back to home",
        },
        guides: {
          metaTitle: "Guides — JamesXP",
          metaDescription:
            "Build guides, progression routes, and seasonal tips — curated by James.",
          title: "Guides",
          body: "Guides will live here as evergreen walkthroughs with video companions. Until launch, use the homepage filters to deep-dive genres via RAWG.",
          ctaHome: "Back to home",
        },
        topGames: {
          metaTitle: "Top games — JamesXP",
          metaDescription:
            "Top charts, hidden gems, and James’ personal picks — powered by RAWG ratings and community counts.",
          title: "Top games",
          body: "This leaderboard blends RAWG’s rating + engagement metrics with James’ weekly shoutouts. Charts refresh automatically via ISR.",
          ctaHome: "Back to home",
        },
        releases: {
          metaTitle: "Releases — JamesXP",
          metaDescription:
            "Ship lists, day-one patches, and surprise drops — the release radar for JamesXP.",
          title: "Releases",
          body: "Releases centralizes everything hitting digital storefronts. Cross-link with the homepage “New releases” module for RAWG-powered filters.",
          ctaHome: "Back to home",
        },
        community: {
          metaTitle: "Community — JamesXP",
          metaDescription:
            "Discord drops, community spotlights, and reader features for JamesXP.",
          title: "Community",
          body: "Community is where reader voice meets James’ editorial filter — AMAs, highlight reels, and mod spotlights will live here soon.",
          ctaHome: "Back to home",
        },
      },
    };
  },
];

//# sourceMappingURL=lang_messages_en_json_%5Bjson%5D_cjs_02f8qcp._.js.map
