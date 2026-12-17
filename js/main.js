/* =========================================================
   MAIN.JS — Render konten + seluruh interaksi website
   Bergantung pada: js/config.js (window.SITE)
   ========================================================= */

(function () {
  "use strict";

  const SITE = window.SITE || {};
  const img = window.resolveImage || function (v) { return typeof v === "string" ? v : ""; };

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(sel));

  /* Placeholder gambar bila gambar gagal dimuat */
  const IMG_FALLBACK =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#F6E9DF"/><stop offset="100%" stop-color="#F2C6CE"/>' +
      "</linearGradient></defs>" +
      '<rect width="800" height="600" fill="url(#g)"/>' +
      '<text x="400" y="310" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#705B5C">Gambar belum tersedia</text>' +
      "</svg>"
    );

  function imageTag(src, alt) {
    return (
      '<img src="' + src + '" alt="' + escapeAttr(alt) + '" loading="lazy" decoding="async" ' +
      'onerror="this.onerror=null;this.src=\'' + IMG_FALLBACK + '\'">'
    );
  }

  function escapeAttr(str) {
    return String(str || "").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  /* =========================================================
     TOAST NOTIFICATION
     ========================================================= */
  const Toast = {
    el: null,
    icons: {
      success: "fa-solid fa-circle-check",
      error:   "fa-solid fa-circle-exclamation",
      info:    "fa-solid fa-circle-info"
    },
    _timer: null,

    mount() { this.el = $("#toast"); },

    show(type, title, message, duration) {
      if (!this.el) return;
      const icon = $("i", this.el);
      icon.className = this.icons[type] || this.icons.info;
      this.el.classList.remove("success", "error", "info");
      this.el.classList.add(type || "info");

      $("#toastTitle").textContent = title || "";
      $("#toastMsg").textContent = message || "";

      this.el.classList.add("show");
      clearTimeout(this._timer);
      this._timer = setTimeout(() => this.el.classList.remove("show"), duration || 4200);
    }
  };

  /* =========================================================
     RENDER: IDENTITAS, HERO, FOOTER
     ========================================================= */
  function renderIdentity() {
    const p = SITE.profile || {};
    const socials = SITE.socials || [];

    document.title = (p.fullName || "Portfolio") + " — Personal Portfolio";
    const preName = $("#preloaderName");
    if (preName) preName.textContent = p.fullName || "Portfolio";

    /* Navbar + footer brand */
    $("#brandMark").textContent = p.brandMark || "N";
    $("#brandText").innerHTML = escapeAttr(p.brandText || "") + '<span class="brand-dot">.</span>';
    const fbm = $("#footerBrandMark");
    const fbt = $("#footerBrandText");
    if (fbm) fbm.textContent = p.brandMark || "N";
    if (fbt) fbt.innerHTML = escapeAttr(p.brandText || "") + '<span class="brand-dot">.</span>';

    /* Hero */
    $("#heroGreeting").textContent = p.greeting || "Hello, I'm";
    $("#heroName").innerHTML = escapeAttr(p.nameFirst || "") + " <em>" + escapeAttr(p.nameAccent || "") + "</em>";

    const role = $("#heroRole");
    role.innerHTML = escapeAttr(p.role || "").split("•").join('<span class="sep">•</span>');

    $("#heroDesc").textContent = p.description || "";

    const heroPhoto = $("#heroPhoto");
    heroPhoto.src = img(p.photo);
    heroPhoto.alt = "Foto profil " + (p.fullName || "");

    /* Floating stats */
    const stats = p.floatingStats || [];
    stats.slice(0, 2).forEach((s, i) => {
      const card = $$(".float-card")[i];
      if (!card) return;
      $("i", card).className = s.icon;
      $("strong", card).textContent = s.value;
      $("span", card).textContent = s.label;
    });

    /* Sosial media (hero + contact + footer) */
    const heroSocial = $("#heroSocial");
    const contactSocial = $("#contactSocial");
    const footerSocial = $("#footerSocial");

    socials.forEach((s) => {
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = s.url || "#";
      a.target = /^https?:/.test(s.url || "") ? "_blank" : "_self";
      a.rel = "noopener noreferrer";
      a.title = s.name + (s.handle ? " — " + s.handle : "");
      a.setAttribute("aria-label", s.name);
      a.innerHTML = '<i class="' + (s.icon || "fa-solid fa-link") + '"></i>';
      if (heroSocial) heroSocial.appendChild(a.cloneNode(true));
      if (contactSocial) contactSocial.appendChild(a.cloneNode(true));

      if (footerSocial) {
        const fl = document.createElement("a");
        fl.href = s.url || "#";
        fl.target = /^https?:/.test(s.url || "") ? "_blank" : "_self";
        fl.rel = "noopener noreferrer";
        fl.innerHTML = '<i class="' + (s.icon || "fa-solid fa-link") + '" style="width:16px"></i> ' + (s.name || "");
        footerSocial.appendChild(fl);
      }
    });

    /* Footer */
    const tagline = $("#footerTagline");
    if (tagline && SITE.footer) tagline.innerHTML = SITE.footer.tagline || tagline.innerHTML;
    $("#footerOwner").textContent = p.fullName || "";

    /* Navigasi footer (mengikuti tautan navbar) */
    const footerNav = $("#footerNav");
    if (footerNav) {
      $$("#navLinks .nav-link").forEach((link) => {
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = link.textContent;
        footerNav.appendChild(a);
      });
    }
  }

  /* =========================================================
     RENDER: ABOUT
     ========================================================= */
  function renderAbout() {
    const a = SITE.about || {};

    const aboutPhoto = $("#aboutPhoto");
    if (aboutPhoto) {
      aboutPhoto.src = img(a.photo);
      aboutPhoto.alt = "Foto " + ((SITE.profile || {}).fullName || "");
    }

    if (a.accent) {
      $("#aboutAccentValue").textContent = a.accent.value || "";
      $("#aboutAccentLabel").innerHTML = a.accent.label || "";
    }

    $("#aboutIntro").innerHTML = a.introHtml || "";
    $("#aboutText").textContent = a.text || "";
    $("#careerGoal").textContent = a.careerGoal || "";

    /* Biodata */
    const bioTable = $("#bioTable");
    (a.bio || []).forEach((row) => {
      const wrap = document.createElement("div");
      wrap.className = "bio-row";
      const dt = document.createElement("dt");
      dt.textContent = row.label;
      const dd = document.createElement("dd");
      dd.textContent = row.value;
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      bioTable.appendChild(wrap);
    });

    /* Timeline pendidikan & pengalaman */
    buildTimeline($("#educationTimeline"), a.education);
    buildTimeline($("#experienceTimeline"), a.experience);

    /* Minat */
    const interests = $("#interestTags");
    (a.interests || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      interests.appendChild(li);
    });
  }

  function buildTimeline(container, items) {
    if (!container) return;
    (items || []).forEach((item) => {
      const div = document.createElement("div");
      div.className = "timeline-item";
      div.innerHTML =
        "<h4>" + escapeAttr(item.title) + "</h4>" +
        '<p class="meta">' + escapeAttr(item.meta) + "</p>" +
        "<p>" + escapeAttr(item.desc) + "</p>";
      container.appendChild(div);
    });
  }

  /* =========================================================
     RENDER: PROJECTS
     ========================================================= */
  const ProjectState = { filter: "All", items: [] };

  function renderProjects() {
    const grid = $("#projectsGrid");
    const filterBar = $("#projectFilter");
    const projects = SITE.projects || [];
    ProjectState.items = projects;

    if (!projects.length) {
      grid.innerHTML = '<div class="empty-state"><i class="fa-regular fa-folder-open"></i>Belum ada proyek. Tambahkan pada <code>js/config.js</code>.</div>';
      return;
    }

    /* Tombol filter dari kategori unik */
    const categories = ["All"].concat(
      projects.map((p) => p.category).filter((c, i, arr) => c && arr.indexOf(c) === i)
    );

    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (cat === "All" ? " active" : "");
      btn.dataset.filter = cat;
      btn.textContent = cat === "All" ? "Semua" : cat;
      btn.addEventListener("click", () => {
        ProjectState.filter = cat;
        $$(".filter-btn", filterBar).forEach((b) => b.classList.toggle("active", b === btn));
        applyProjectFilter();
      });
      filterBar.appendChild(btn);
    });

    projects.forEach((p, i) => {
      const cat = escapeAttr(p.category || "Project");
      const tech = (p.tech || [])
        .map((t) => '<span class="tech-chip">' + escapeAttr(t) + "</span>")
        .join("");

      const demoDisabled = !p.demo;
      const codeDisabled = !p.code;

      const card = document.createElement("article");
      card.className = "project-card reveal";
      card.dataset.category = p.category || "";
      card.style.setProperty("--delay", (i % 3) * 90 + "ms");

      card.innerHTML =
        '<div class="project-thumb">' +
          imageTag(img(p.image), "Pratinjau proyek " + p.title) +
          '<span class="project-cat">' + cat + "</span>" +
          (p.year ? '<span class="project-year">' + escapeAttr(p.year) + "</span>" : "") +
        "</div>" +
        '<div class="project-body">' +
          '<h3 class="project-title">' + escapeAttr(p.title) + "</h3>" +
          '<p class="project-desc">' + escapeAttr(p.description) + "</p>" +
          '<div class="tech-list">' + tech + "</div>" +
          '<div class="project-actions">' +
            '<a href="' + (p.demo || "#") + '" class="link-btn link-btn--solid js-demo' + (demoDisabled ? " is-disabled" : "") + '" ' +
              (demoDisabled ? "" : 'target="_blank" rel="noopener noreferrer"') + ">" +
              '<i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>' +
            '<a href="' + (p.code || "#") + '" class="link-btn link-btn--outline js-code' + (codeDisabled ? " is-disabled" : "") + '" ' +
              (codeDisabled ? "" : 'target="_blank" rel="noopener noreferrer"') + ">" +
              '<i class="fa-brands fa-github"></i> Source Code</a>' +
          "</div>" +
        "</div>";

      /* Notifikasi bila link belum diisi (tombol tetap berfungsi) */
      if (demoDisabled || codeDisabled) {
        const demoBtn = $(".js-demo", card);
        const codeBtn = $(".js-code", card);
        demoBtn.addEventListener("click", (e) => {
          e.preventDefault();
          Toast.show("info", "Link Live Demo belum tersedia", "Tambahkan pada bagian `projects` di js/config.js.");
        });
        codeBtn.addEventListener("click", (e) => {
          e.preventDefault();
          Toast.show("info", "Link Source Code belum tersedia", "Tambahkan pada bagian `projects` di js/config.js.");
        });
      }

      grid.appendChild(card);
    });

    observeReveal();
  }

  function applyProjectFilter() {
    const f = ProjectState.filter;
    $$(".project-card").forEach((card) => {
      const match = f === "All" || card.dataset.category === f;
      card.classList.toggle("is-hidden", !match);
    });
  }

  /* =========================================================
     RENDER: SKILLS
     ========================================================= */
  function renderSkills() {
    const grid = $("#skillsGrid");
    const groups = SITE.skillGroups || [];

    if (!groups.length) {
      grid.innerHTML = '<div class="empty-state"><i class="fa-solid fa-wand-magic-sparkles"></i>Belum ada data skill.</div>';
      return;
    }

    groups.forEach((g, gi) => {
      const card = document.createElement("div");
      card.className = "skill-card reveal";
      card.style.setProperty("--delay", (gi % 3) * 80 + "ms");

      const items = (g.skills || [])
        .map((s) => {
          return (
            '<div class="skill-item">' +
              '<div class="skill-top">' +
                '<i class="' + (s.icon || "fa-solid fa-code") + '"></i>' +
                '<span class="skill-name">' + escapeAttr(s.name) + "</span>" +
                '<span class="skill-level">' + (s.level || 0) + "%</span>" +
              "</div>" +
              '<div class="skill-bar"><span class="skill-fill" data-level="' + (s.level || 0) + '"></span></div>' +
            "</div>"
          );
        })
        .join("");

      card.innerHTML =
        '<div class="skill-card-head">' +
          '<span class="skill-card-icon"><i class="' + (g.icon || "fa-solid fa-code") + '"></i></span>' +
          "<div><h3>" + escapeAttr(g.title) + "</h3><p>" + escapeAttr(g.subtitle || "") + "</p></div>" +
        "</div>" +
        items;

      grid.appendChild(card);
    });

    const note = $("#skillsNote");
    if (note && SITE.skillsNote) note.innerHTML = '<i class="fa-solid fa-circle-info"></i> ' + SITE.skillsNote;

    observeReveal();
  }

  /* Animasi progress bar saat masuk viewport */
  function animateSkillBars() {
    const skillSection = $("#skills");
    if (!skillSection) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$(".skill-fill", skillSection).forEach((bar, i) => {
          const level = bar.dataset.level || 0;
          setTimeout(() => { bar.style.width = level + "%"; }, i * 70);
        });
        obs.disconnect();
      });
    }, { threshold: 0.18 });

    obs.observe(skillSection);
  }

  /* =========================================================
     RENDER: CERTIFICATES
     ========================================================= */
  const CertState = { items: [] };

  function renderCertificates() {
    const grid = $("#certGrid");
    if (!grid) return;

    const certs = SITE.certificates || [];
    CertState.items = certs;

    if (!certs.length) {
      grid.innerHTML = '<div class="empty-state"><i class="fa-solid fa-award"></i>Belum ada sertifikat. Tambahkan pada <code>js/config.js</code>.</div>';
      return;
    }

    certs.forEach((c, i) => {
      const card = document.createElement("article");
      card.className = "cert-card reveal";
      card.style.setProperty("--delay", (i % 3) * 90 + "ms");

      const file = c.file ? encodeURI(c.file) : "";

      card.innerHTML =
        '<button type="button" class="cert-thumb js-cert-open" data-index="' + i + '" ' +
          'aria-label="Lihat sertifikat ' + escapeAttr(c.title) + '">' +
          imageTag(img(c.image), "Sertifikat " + (c.title || "")) +
          '<span class="cert-zoom"><i class="fa-solid fa-magnifying-glass-plus"></i></span>' +
        "</button>" +
        '<div class="cert-body">' +
          '<span class="cert-issuer"><i class="fa-solid fa-award"></i> ' + escapeAttr(c.issuer || "") + "</span>" +
          '<h3 class="cert-title">' + escapeAttr(c.title || "") + "</h3>" +
          '<p class="cert-desc">' + escapeAttr(c.description || "") + "</p>" +
          '<div class="cert-meta">' +
            (c.date ? '<span><i class="fa-regular fa-calendar"></i> ' + escapeAttr(c.date) + "</span>" : "") +
            (c.number ? '<span><i class="fa-solid fa-hashtag"></i> ' + escapeAttr(c.number) + "</span>" : "") +
          "</div>" +
          '<div class="cert-actions">' +
            '<button type="button" class="link-btn link-btn--solid js-cert-open" data-index="' + i + '">' +
              '<i class="fa-regular fa-eye"></i> View Certificate</button>' +
            (file
              ? '<a class="link-btn link-btn--outline" href="' + file + '" target="_blank" rel="noopener noreferrer">' +
                  '<i class="fa-solid fa-arrow-up-right-from-square"></i> Buka Berkas</a>'
              : "") +
          "</div>" +
        "</div>";

      grid.appendChild(card);
    });

    $$(".js-cert-open", grid).forEach((el) => {
      el.addEventListener("click", () => Lightbox.open(parseInt(el.dataset.index, 10)));
    });

    observeReveal();
  }

  /* =========================================================
     LIGHTBOX — pratinjau sertifikat
     ========================================================= */
  const Lightbox = {
    el: null,
    index: 0,

    mount() {
      this.el = $("#lightbox");
      if (!this.el) return;

      $("#lbClose").addEventListener("click", () => this.close());
      $("#lbPrev").addEventListener("click", () => this.step(-1));
      $("#lbNext").addEventListener("click", () => this.step(1));

      $$("[data-lb-close]", this.el).forEach((el) => {
        el.addEventListener("click", () => this.close());
      });

      window.addEventListener("keydown", (e) => {
        if (!this.el.classList.contains("open")) return;
        if (e.key === "Escape") this.close();
        if (e.key === "ArrowLeft") this.step(-1);
        if (e.key === "ArrowRight") this.step(1);
      });
    },

    open(index) {
      const items = CertState.items || [];
      if (!items.length || !this.el) return;
      this.index = (index + items.length) % items.length;
      this.render();
      this.el.classList.add("open");
      document.body.classList.add("is-locked");
    },

    step(dir) {
      const items = CertState.items || [];
      if (!items.length) return;
      this.index = (this.index + dir + items.length) % items.length;
      this.render();
    },

    render() {
      const items = CertState.items || [];
      const c = items[this.index];
      if (!c) return;

      const image = $("#lbImage");
      image.src = img(c.image);
      image.alt = "Sertifikat " + (c.title || "");

      $("#lbTitle").textContent = c.title || "";
      $("#lbMeta").textContent = [c.issuer, c.date].filter(Boolean).join(" • ");
      $("#lbCount").textContent = (this.index + 1) + " / " + items.length;

      const open = $("#lbOpen");
      if (c.file) {
        open.href = encodeURI(c.file);
        open.style.display = "";
      } else {
        open.style.display = "none";
      }

      const single = items.length < 2;
      $("#lbPrev").style.display = single ? "none" : "";
      $("#lbNext").style.display = single ? "none" : "";
    },

    close() {
      if (!this.el) return;
      this.el.classList.remove("open");
      document.body.classList.remove("is-locked");
    }
  };

  /* =========================================================
     NAVBAR: sticky state, mobile menu, active link, smooth scroll
     ========================================================= */
  function initNavbar() {
    const navbar = $("#navbar");
    const navLinks = $("#navLinks");
    const toggle = $("#navToggle");
    const overlay = $("#navOverlay");

    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const closeMenu = () => {
      navLinks.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      overlay.classList.remove("show");
      document.body.classList.remove("is-locked");
    };

    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      overlay.classList.toggle("show", isOpen);
      document.body.classList.toggle("is-locked", isOpen);
    });

    overlay.addEventListener("click", closeMenu);
    $$("a", navLinks).forEach((a) => a.addEventListener("click", closeMenu));
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 992) closeMenu(); });

    /* Active section indicator */
    const sections = $$("main section[id], section[id]");
    const linkFor = {};
    $$(".nav-link").forEach((l) => { linkFor[l.getAttribute("href")] = l; });

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const link = linkFor["#" + entry.target.id];
          if (!link) return;
          $$(".nav-link").forEach((l) => l.classList.remove("active"));
          link.classList.add("active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* =========================================================
     SCROLL REVEAL
     ========================================================= */
  let revealObserver = null;

  function observeReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal, .reveal-left, .reveal-right").forEach((el) => el.classList.add("visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }
    $$(".reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)")
      .forEach((el) => revealObserver.observe(el));
  }

  /* =========================================================
     BACK TO TOP
     ========================================================= */
  function initBackToTop() {
    const btn = $("#backToTop");
    const onScroll = () => btn.classList.toggle("show", window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* =========================================================
     PRELOADER
     ========================================================= */
  function initPreloader() {
    const pre = $("#preloader");
    const hide = () => {
      document.body.classList.add("loaded");
      setTimeout(() => pre.classList.add("hide"), 220);
    };
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide);
    /* Jaring pengaman agar tidak menggantung */
    setTimeout(hide, 4000);
  }

  /* =========================================================
     INIT
     ========================================================= */
  function init() {
    Toast.mount();
    Lightbox.mount();

    renderIdentity();
    renderAbout();
    renderProjects();
    renderSkills();
    renderCertificates();

    initNavbar();
    initBackToTop();
    animateSkillBars();
    observeReveal();
    initPreloader();

    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
