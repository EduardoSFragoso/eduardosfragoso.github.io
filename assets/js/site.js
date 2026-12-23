/* Tema, idioma, revelação no scroll e navegação — sem dependências. */
(function () {
  "use strict";

  var doc = document.documentElement;
  var store = {
    get: function (key) {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {}
    },
  };

  /* ------------------------------ conteúdo ------------------------------ */

  var copy = {
    pt: {
      title: "Eduardo Fragoso — Desenvolvedor Backend & Full-Stack",
      description:
        "Portfólio de Eduardo Fragoso: aplicações de ponta a ponta em Java, TypeScript e Python — de APIs em produção a guias de jogo com dados reais.",
      strings: {
        "a11y.skip": "Pular para os projetos",
        "a11y.lang": "mudar idioma",
        "nav.projects": "Projetos",
        "nav.others": "Outros",
        "nav.about": "Sobre",
        "nav.contact": "Contato",
        "hero.eyebrow": "Portfólio · 2026",
        "hero.title": "Eduardo Fragoso",
        "hero.role": "Desenvolvedor backend & full-stack",
        "hero.lead":
          "Construo aplicações de ponta a ponta: APIs em Java e Python, interfaces em TypeScript e ferramentas que rodam de verdade — com deploy, dados reais e documentação que outra pessoa consegue seguir.",
        "hero.cta1": "Ver projetos",
        "hero.cta2": "Abrir GitHub",
        "hero.stat1.k": "No ar",
        "hero.stat2.k": "Linguagens",
        "hero.stat3.k": "Base",
        "hero.stat3.v": "Brasil",
        "panel.live": "no ar",
        "panel.foot": "4 sites em produção · 1 bot · tudo aberto",
        "projects.eyebrow": "Projetos em destaque",
        "projects.title": "Quatro sistemas que estão no ar",
        "projects.sub":
          "Cada um resolve um problema que eu tinha — e todos rodam em produção, com dados reais e código aberto.",
        "p.albion.desc":
          "Ferramentas de mercado para Albion Online com preços reais: custo de craft, arbitragem entre cidades, encantamento, refino, facção e fundição. Um único monorepo TypeScript alimenta o site, o bot do Discord e o app desktop.",
        "p.albion.b1": "Site, bot e app desktop compartilham o mesmo núcleo de cálculo (<code>@albion/core</code>)",
        "p.albion.b2": "Preços ao vivo do Albion Online Data Project, com cache de sessão e rate limit próprios",
        "p.albion.b3": "Bot do Discord com 9 comandos rodando na Cloudflare Workers, dentro do free tier",
        "p.albion.b4": "Release do app Windows com checksum SHA-256 e atestado de procedência",
        "p.atlas.desc":
          "Guia comunitário em português para Ragnarok Online LATAM: equipamentos por episódio, encantamentos, custos, materiais, reforma de armas, grau e refinamento — com calculadoras que rodam no navegador.",
        "p.atlas.b1": "HTML, CSS e JavaScript puros, sem etapa de build: o site lê os dados direto de JSON",
        "p.atlas.b2": "Calculadoras 100% no cliente — nada do que você digita é enviado ou salvo",
        "p.atlas.b3": "Scripts em Python mantêm dados e ícones em sincronia com as fontes do jogo",
        "p.atlas.b4": "Temas claro e escuro, busca global e navegação episódio a episódio",
        "p.campeao.desc":
          "Explorador de campeões de League of Legends com splasharts, lore e habilidades, login próprio, favoritos e busca de invocador com dados ao vivo da Riot API.",
        "p.campeao.b1":
          "Frontend Angular 22 no GitHub Pages consumindo uma API Spring Boot 4 hospedada em VM Oracle Cloud",
        "p.campeao.b2": "Login com JWT e PostgreSQL serverless na Neon",
        "p.campeao.b3": "Deploy completo com nginx, TLS e systemd — documentado passo a passo no repositório",
        "p.campeao.b4": "Splasharts e conteúdo estático vêm do Data Dragon, sem gastar cota da Riot API",
        "p.lista.desc":
          "Uma lista viva dos 364 jogos que já joguei, com notas e reviews, capas encontradas automaticamente, índice alfabético e tema neon — bilíngue em português e inglês.",
        "p.lista.b1": "Front estático no Pages conversando com uma API REST na Cloudflare Workers",
        "p.lista.b2": "PostgreSQL na Neon, com seed gerado a partir do JSON do projeto",
        "p.lista.b3": "Pipeline que caça capas em seis fontes diferentes e gera as miniaturas",
        "p.lista.b4": "CI com ESLint, Prettier, Stylelint e testes a cada push",
        "link.live": "Ver ao vivo",
        "link.code": "Código",
        "link.repo": "Repositório",
        "others.eyebrow": "Também construí",
        "others.title": "Bots, APIs e experimentos",
        "others.sub": "Projetos menores que continuam rodando, ou que me ensinaram algo que uso todos os dias.",
        "o.laro.desc":
          "Bot de Discord que rastreia MVPs do Ragnarok Online LATAM: tabela de respawn em tempo real, apelidos em inglês e português, aviso de WoE e configuração por servidor.",
        "o.bank.desc":
          "Estudo de caso full-stack de conta bancária: app Android em Kotlin, API REST em Spring Boot e interface web em Angular.",
        "o.cities.desc":
          "API REST para consulta de cidades e estados, construída com Spring Boot e persistência relacional.",
        "o.react.desc":
          "Interface totalmente componentizada em React consumindo a API do GitHub — um exercício de composição, estado e requisições.",
        "o.patterns.desc":
          "Implementações dos padrões de projeto do GoF em Java puro e em Spring, com exemplos comentados de cada um.",
        "o.docs.desc":
          "Documentação e templates do bot YAGPDB: sistema de leveling com XP e cargos, menu de reação e loja de mídia, além dos assets usados nos comandos.",
        "about.eyebrow": "Sobre",
        "about.title": "Gosto de software que termina em produção",
        "about.p1":
          "Sou desenvolvedor e construo software de ponta a ponta — do banco de dados à interface, do primeiro commit ao deploy. Meus projetos favoritos começam com um problema que eu mesmo tenho: o preço de um item num jogo, um guia que ninguém tinha organizado, uma lista que eu queria manter.",
        "about.p2":
          "O que me interessa é o meio do caminho: modelar dados que aguentam uso real, escrever APIs que fazem uma coisa bem-feita, e deixar tudo documentado para que outra pessoa — ou eu, seis meses depois — consiga continuar.",
        "about.p3":
          "Fora do código, jogo Ragnarok e Albion Online, acompanho League of Legends e mantenho uma lista teimosamente atualizada de tudo o que já joguei.",
        "about.cta": "Todos os repositórios",
        "stack.eyebrow": "Stack do dia a dia",
        "stack.backend": "Backend",
        "stack.frontend": "Frontend",
        "stack.data": "Dados & infra",
        "stack.tools": "Ferramentas",
        "contact.eyebrow": "Contato",
        "contact.title": "Vamos trocar uma ideia",
        "contact.text":
          "Aberto a conversas sobre backend, automações e ferramentas de dados — ou sobre qual jogo vale a pena jogar em 2026.",
        "contact.github": "GitHub",
        "footer.left": "© {year} Eduardo Fragoso. Feito à mão em HTML, CSS e JavaScript.",
        "footer.top": "Voltar ao topo ↑",
      },
    },
    en: {
      title: "Eduardo Fragoso — Backend & Full-Stack Developer",
      description:
        "Eduardo Fragoso's portfolio: end-to-end applications in Java, TypeScript and Python — from production APIs to game guides built on real data.",
      strings: {
        "a11y.skip": "Skip to projects",
        "a11y.lang": "switch language",
        "nav.projects": "Projects",
        "nav.others": "More",
        "nav.about": "About",
        "nav.contact": "Contact",
        "hero.eyebrow": "Portfolio · 2026",
        "hero.title": "Eduardo Fragoso",
        "hero.role": "Backend & full-stack developer",
        "hero.lead":
          "I build applications end to end: APIs in Java and Python, interfaces in TypeScript, and tools that actually run — deployed, fed by real data, and documented well enough for someone else to pick up.",
        "hero.cta1": "See projects",
        "hero.cta2": "Open GitHub",
        "hero.stat1.k": "Live",
        "hero.stat2.k": "Languages",
        "hero.stat3.k": "Based in",
        "hero.stat3.v": "Brazil",
        "panel.live": "live",
        "panel.foot": "4 live sites · 1 bot · all source open",
        "projects.eyebrow": "Featured projects",
        "projects.title": "Four systems running in production",
        "projects.sub":
          "Each one solves a problem I had myself — and all of them are deployed, running on real data, with the source open.",
        "p.albion.desc":
          "Market tools for Albion Online built on real prices: crafting cost, cross-city arbitrage, enchanting, refining, faction and smelting. A single TypeScript monorepo powers the site, the Discord bot and the desktop app.",
        "p.albion.b1": "Site, bot and desktop app share the same calculation core (<code>@albion/core</code>)",
        "p.albion.b2": "Live prices from the Albion Online Data Project, with session cache and its own rate limiter",
        "p.albion.b3": "Discord bot with 9 commands running on Cloudflare Workers, inside the free tier",
        "p.albion.b4": "Windows app releases ship with a SHA-256 checksum and provenance attestation",
        "p.atlas.desc":
          "A community guide in Portuguese for Ragnarok Online LATAM: equipment by episode, enchants, costs, materials, weapon reformation, grade and refining — with calculators that run in the browser.",
        "p.atlas.b1": "Plain HTML, CSS and JavaScript with no build step: the site reads its data straight from JSON",
        "p.atlas.b2": "Calculators run entirely on the client — nothing you type is sent or stored",
        "p.atlas.b3": "Python scripts keep data and icons in sync with the game's sources",
        "p.atlas.b4": "Light and dark themes, global search and episode-by-episode navigation",
        "p.campeao.desc":
          "A League of Legends champion explorer with splash arts, lore and abilities, its own login, favourites and summoner lookup backed by live Riot API data.",
        "p.campeao.b1":
          "Angular 22 frontend on GitHub Pages consuming a Spring Boot 4 API hosted on an Oracle Cloud VM",
        "p.campeao.b2": "JWT login with serverless PostgreSQL on Neon",
        "p.campeao.b3": "Full deployment with nginx, TLS and systemd — documented step by step in the repo",
        "p.campeao.b4": "Splash arts and static content come from Data Dragon, keeping Riot API quota untouched",
        "p.lista.desc":
          "A living list of the 364 games I have played, with ratings and reviews, automatically sourced covers, an A–Z index and a neon theme — bilingual in Portuguese and English.",
        "p.lista.b1": "Static frontend on Pages talking to a REST API on Cloudflare Workers",
        "p.lista.b2": "PostgreSQL on Neon, seeded from the project's own JSON",
        "p.lista.b3": "A pipeline that hunts covers across six different sources and generates thumbnails",
        "p.lista.b4": "CI with ESLint, Prettier, Stylelint and tests on every push",
        "link.live": "View live",
        "link.code": "Source",
        "link.repo": "Repository",
        "others.eyebrow": "Also built",
        "others.title": "Bots, APIs and experiments",
        "others.sub": "Smaller projects that are still running, or that taught me something I use every day.",
        "o.laro.desc":
          "Discord bot that tracks Ragnarok Online LATAM MVPs: a real-time respawn table, English and Portuguese aliases, WoE alerts and per-server configuration.",
        "o.bank.desc":
          "A full-stack bank account case study: Kotlin Android app, Spring Boot REST API and an Angular web interface.",
        "o.cities.desc":
          "REST API for looking up cities and states, built with Spring Boot and relational persistence.",
        "o.react.desc":
          "A fully componentized React interface consuming the GitHub API — an exercise in composition, state and data fetching.",
        "o.patterns.desc":
          "GoF design pattern implementations in plain Java and in Spring, each one with commented examples.",
        "o.docs.desc":
          "Documentation and templates for the YAGPDB bot: an XP and role-reward leveling system, a reaction menu and a media shop, plus the assets its commands use.",
        "about.eyebrow": "About",
        "about.title": "I like software that ends up in production",
        "about.p1":
          "I'm a developer who builds software end to end — from the database to the interface, from the first commit to the deploy. My favourite projects start with a problem I have myself: the price of an in-game item, a guide nobody had organised, a list I wanted to keep.",
        "about.p2":
          "What interests me is the middle of that path: modelling data that holds up under real use, writing APIs that do one thing well, and leaving everything documented so someone else — or me, six months later — can keep going.",
        "about.p3":
          "Away from the keyboard I play Ragnarok and Albion Online, follow League of Legends, and stubbornly keep an up-to-date list of every game I've ever played.",
        "about.cta": "All repositories",
        "stack.eyebrow": "Everyday stack",
        "stack.backend": "Backend",
        "stack.frontend": "Frontend",
        "stack.data": "Data & infra",
        "stack.tools": "Tooling",
        "contact.eyebrow": "Contact",
        "contact.title": "Let's talk",
        "contact.text":
          "Open to conversations about backend work, automation and data tooling — or about which game is actually worth playing in 2026.",
        "contact.github": "GitHub",
        "footer.left": "© {year} Eduardo Fragoso. Hand-built with HTML, CSS and JavaScript.",
        "footer.top": "Back to top ↑",
      },
    },
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var metaDescription = document.querySelector('meta[name="description"]');
  var langButton = document.getElementById("lang");

  function applyLang(lang) {
    var pack = copy[lang] || copy.pt;
    nodes.forEach(function (node) {
      var value = pack.strings[node.dataset.i18n];
      if (value == null) return;
      node.innerHTML = value.replace("{year}", String(new Date().getFullYear()));
    });
    document.title = pack.title;
    if (metaDescription) metaDescription.setAttribute("content", pack.description);
    doc.lang = lang === "en" ? "en" : "pt-BR";
    if (langButton) {
      langButton.querySelector(".lang-current").textContent = lang === "en" ? "PT" : "EN";
      langButton.title = lang === "en" ? "Mudar para português" : "Switch language to English";
    }
  }

  var lang = store.get("ef-lang") === "en" ? "en" : "pt";
  applyLang(lang);

  if (langButton) {
    langButton.addEventListener("click", function () {
      lang = lang === "en" ? "pt" : "en";
      store.set("ef-lang", lang);
      applyLang(lang);
    });
  }

  /* ------------------------------- tema ------------------------------- */

  var themeButton = document.getElementById("theme");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    doc.dataset.theme = theme;
    if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f6f6f4" : "#08090b");
  }

  applyTheme(store.get("ef-theme") === "light" ? "light" : "dark");

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = doc.dataset.theme === "light" ? "dark" : "light";
      store.set("ef-theme", next);
      applyTheme(next);
    });
  }

  /* ------------------------- revelar no scroll ------------------------ */

  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (node) {
      node.classList.add("is-in");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    reveals.forEach(function (node) {
      observer.observe(node);
    });
  }

  /* ------------------------- nav e scrollspy ------------------------- */

  var nav = document.getElementById("nav");
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function onScroll() {
    if (nav) nav.classList.toggle("is-stuck", window.scrollY > 6);
    var current = "";
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 120) current = "#" + section.id;
    });
    links.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
