/* Site A — interactions. Vanilla JS, no dependencies. */
(() => {
  "use strict";

  const DATA = window.A_DATA;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const state = {
    caseOpen: false,
    current: null,
    lastTrigger: null,
    scrollY: 0
  };

  /* ---------------------------------------------------------------------
     text splitting
     --------------------------------------------------------------------- */
  function splitNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      for (const ch of node.textContent) {
        if (ch.trim() === "") {
          frag.appendChild(document.createTextNode(ch));
        } else {
          const span = document.createElement("span");
          span.className = "char";
          span.textContent = ch;
          frag.appendChild(span);
        }
      }
      return frag;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return node;
    if (node.tagName === "BR") return node.cloneNode();
    const clone = node.cloneNode(false);
    Array.from(node.childNodes).forEach((child) => clone.appendChild(splitNode(child)));
    return clone;
  }

  function splitAll() {
    $$("[data-split]").forEach((el) => {
      if (el.dataset.splitDone) return;
      const frag = document.createDocumentFragment();
      Array.from(el.childNodes).forEach((child) => frag.appendChild(splitNode(child)));
      el.innerHTML = "";
      el.appendChild(frag);
      el.dataset.splitDone = "1";
    });
  }

  /* ---------------------------------------------------------------------
     loader
     --------------------------------------------------------------------- */
  function runLoader() {
    const loader = $("#loader");
    const bar = $("#loaderBar");
    const num = $("#loaderNum");
    if (!loader) return;
    if (new URLSearchParams(location.search).has("no-loader")) {
      loader.remove();
      document.body.classList.remove("is-locked");
      revealInitial();
      return;
    }
    if (reduced) {
      loader.classList.add("is-done");
      document.body.classList.remove("is-locked");
      revealInitial();
      return;
    }
    document.body.classList.add("is-locked");
    let n = 0;
    const started = performance.now();
    const tick = (now) => {
      const t = Math.min((now - started) / 1500, 1);
      n = Math.floor(100 * (1 - Math.pow(1 - t, 3)));
      if (bar) bar.style.width = n + "%";
      if (num) num.textContent = String(n).padStart(2, "0");
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          loader.classList.add("is-done");
          document.body.classList.remove("is-locked");
          revealInitial();
          setTimeout(() => loader.remove(), 1200);
        }, 180);
      }
    };
    requestAnimationFrame(tick);
  }

  function revealInitial() {
    const display = $(".display");
    if (display) display.classList.add("is-in");
    $$("[data-reveal]").forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.1) {
        setTimeout(() => el.classList.add("is-in"), 60 + i * 70);
      }
    });
    $$(".hero .stack-card").forEach((el, i) => setTimeout(() => el.classList.add("is-in"), 250 + i * 110));
  }

  /* ---------------------------------------------------------------------
     observer
     --------------------------------------------------------------------- */
  function initObserver() {
    if (!("IntersectionObserver" in window)) {
      $$("[data-reveal], [data-split], .work-row, .archive-card, .timeline-item, .method-card").forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-in");
        if (el.matches("[data-split]")) el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    $$("[data-reveal], [data-split], .work-row, .archive-card, .timeline-item, .method-card").forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------------------
     clock
     --------------------------------------------------------------------- */
  function initClock() {
    const el = $("#clock");
    if (!el) return;
    const update = () => {
      try {
        const t = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hour12: false
        }).format(new Date());
        el.textContent = `CN ${t}`;
      } catch (e) {
        el.textContent = "CN --:--";
      }
    };
    update();
    setInterval(update, 30000);
  }

  /* ---------------------------------------------------------------------
     custom cursor
     --------------------------------------------------------------------- */
  function initCursor() {
    if (!isFine) return;
    const xhair = $("#cursor");
    const label = $("#cursorLabel");
    const hint = $("#cursorHint");
    if (!xhair) return;
    document.body.classList.add("has-archive-cursor");

    function paint(x, y) {
      xhair.style.setProperty("--x", x + "px");
      xhair.style.setProperty("--y", y + "px");
      if (label) label.textContent = `X ${String(Math.round(x)).padStart(4, "0")} / Y ${String(Math.round(y)).padStart(4, "0")}`;
    }
    window.addEventListener("mousemove", (e) => paint(e.clientX, e.clientY), { passive: true });

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-cursor], a, button");
      if (!target) return;
      const mode = target.getAttribute("data-cursor");
      xhair.classList.toggle("is-view", mode === "view");
      xhair.classList.toggle("is-link", mode !== "view");
      if (hint) hint.textContent = mode === "view" ? "OPEN FILE / 打开" : "LINK / 跳转";
    });
    document.addEventListener("mouseout", (e) => {
      if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("[data-cursor], a, button")) return;
      xhair.classList.remove("is-view", "is-link");
      if (hint) hint.textContent = "POINT / 指向";
    });
    document.addEventListener("mouseleave", () => xhair.classList.remove("is-view", "is-link"));
  }

  /* ---------------------------------------------------------------------
     evidence trail
     --------------------------------------------------------------------- */
  function initEvidenceTrail() {
    if (reduced || !isFine) return;
    const layer = $("#evidenceLayer");
    if (!layer) return;
    let last = 0;
    document.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - last < 150) return;
      const row = e.target.closest(".work-row, .archive-card");
      if (!row) return;
      last = now;
      const work = row.dataset.work ? DATA.works[row.dataset.work] : null;
      const src = work ? work.cover : row.querySelector("img")?.getAttribute("src");
      if (!src) return;
      const no = work ? work.index : row.dataset.archive || "";
      const fig = document.createElement("figure");
      fig.className = "evidence";
      fig.dataset.no = no;
      fig.style.left = e.clientX + "px";
      fig.style.top = e.clientY + "px";
      fig.style.setProperty("--r", (Math.random() * 22 - 11).toFixed(1) + "deg");
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      fig.appendChild(img);
      layer.appendChild(fig);
      if (layer.children.length > 9) layer.firstElementChild.remove();
      setTimeout(() => fig.remove(), 1350);
    }, { passive: true });
  }

  /* ---------------------------------------------------------------------
     parallax
     --------------------------------------------------------------------- */
  function initParallax() {
    if (reduced) return;
    const items = $$("[data-parallax]");
    if (!items.length) return;
    let mx = 0, my = 0;
    let raf = 0;
    window.addEventListener("mousemove", (e) => {
      mx = (e.clientX / window.innerWidth - .5) * 2;
      my = (e.clientY / window.innerHeight - .5) * 2;
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener("scroll", () => {
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });

    function update() {
      const sy = window.scrollY;
      items.forEach((el) => {
        const f = parseFloat(el.dataset.parallax) || .04;
        const y = -sy * f * .35 + my * f * 40;
        const x = mx * f * 30;
        el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      });
      raf = 0;
    }
    update();
  }

  /* ---------------------------------------------------------------------
     work preview
     --------------------------------------------------------------------- */
  function initWorkPreview() {
    const preview = $("#workPreview");
    const img = $("#workPreviewImg");
    const label = $("#workPreviewLabel");
    if (!preview || !isFine) return;
    let px = 0, py = 0, tx = 0, ty = 0, raf = 0;

    function move(e) {
      tx = e.clientX; ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    }
    function loop() {
      px += (tx - px) * 0.18;
      py += (ty - py) * 0.18;
      preview.style.left = px + "px";
      preview.style.top = py + "px";
      if (Math.abs(tx - px) > 0.2 || Math.abs(ty - py) > 0.2) raf = requestAnimationFrame(loop);
      else raf = 0;
    }

    $$(".work-row").forEach((row) => {
      row.addEventListener("mouseenter", (e) => {
        const work = DATA.works[row.dataset.work];
        if (!work) return;
        img.src = work.cover;
        label.textContent = `${work.index} / ${work.title}`;
        preview.classList.add("is-on");
        tx = e.clientX; ty = e.clientY;
        if (!px) { px = tx; py = ty; }
        if (!raf) raf = requestAnimationFrame(loop);
      });
      row.addEventListener("mousemove", move);
      row.addEventListener("mouseleave", () => preview.classList.remove("is-on"));
    });
  }

  /* ---------------------------------------------------------------------
     menu
     --------------------------------------------------------------------- */
  function initMenu() {
    const menu = $("#menu");
    const trigger = $("#menuTrigger");
    const close = $("#menuClose");
    if (!menu || !trigger) return;
    let open = false;

    function setMenu(v) {
      open = v;
      menu.classList.toggle("is-open", v);
      menu.setAttribute("aria-hidden", String(!v));
      trigger.setAttribute("aria-expanded", String(v));
      document.body.classList.toggle("is-locked", v);
      if (v) {
        setTimeout(() => close && close.focus(), 450);
      } else {
        trigger.focus({ preventScroll: true });
      }
    }
    trigger.addEventListener("click", () => setMenu(true));
    close && close.addEventListener("click", () => setMenu(false));
    $$("[data-menu-link]").forEach((a) => {
      a.addEventListener("click", () => {
        setMenu(false);
        document.body.classList.remove("is-locked");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) setMenu(false);
    });
  }

  /* ---------------------------------------------------------------------
     timeline
     --------------------------------------------------------------------- */
  function initTimeline() {
    const list = $("#timelineList");
    if (!list || !DATA.timeline) return;
    list.innerHTML = DATA.timeline.map(([year, title, body, now]) => `
      <article class="timeline-item">
        <span class="timeline-item__year">${year}</span>
        <div class="timeline-item__body">
          <h3>${title}${now ? '<span class="timeline-item__now">NOW</span>' : ""}</h3>
          <p>${body}</p>
        </div>
      </article>`).join("");
  }

  /* ---------------------------------------------------------------------
     case rendering
     --------------------------------------------------------------------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function safeHistory(method, url) {
    try {
      history[method]({}, "", url);
    } catch (err) {
      /* file:// 直接打开时浏览器可能拒绝 pushState；不影响案例浏览 */
    }
  }

  function figure(src, alt, caption) {
    return `<figure class="case-figure"><img src="${src}" alt="${esc(alt || "")}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;
  }

  function moduleHead(section) {
    return `<div class="module-head">
      <p class="case-kicker">${section.kicker || ""}</p>
      <h3>${section.title || ""}</h3>
      ${section.intro ? `<p>${section.intro}</p>` : ""}
    </div>`;
  }

  function renderCardfan(s) {
    const cards = [
      "证据 / EVIDENCE", "档案 / DOCUMENT", "录音 / AUDIO", "工具 / TOOL"
    ].map((label, i) => `<div class="cardfan__card" style="--i:${i}" aria-label="${label}"></div>`).join("");
    return `<section class="case-section">
      ${moduleHead(s)}
      <div class="cardfan" data-cardfan>
        <div class="cardfan__inner">${cards}</div>
        <span class="cardfan__hint">MOVE OVER THE DECK / 移到卡组上展开</span>
      </div>
    </section>`;
  }

  function renderHistopad(s) {
    const buttons = s.modes.map((m, i) => `<button class="histo__mode${i === 0 ? " is-active" : ""}" data-mode="${m[0]}" aria-pressed="${i === 0}">
      <span>0${i + 1}</span><b>${m[1]}</b><i>↗</i>
    </button>`).join("");
    return `<section class="case-section">
      ${moduleHead(s)}
      <div class="histo" data-mode="now" data-histo>
        <div class="histo__stage">
          <img src="${s.image}" alt="HistoPad 现场照片">
          <div class="histo__overlay"></div>
          <span class="histo__badge">VIEW / ${s.modes[0][1]}</span>
        </div>
        <div class="histo__panel">
          <div class="histo__modes">${buttons}</div>
          <p class="histo__desc">${s.modes[0][2]}</p>
        </div>
      </div>
    </section>`;
  }

  function renderSpecimen(s) {
    const first = s.items[0];
    const thumbs = s.items.map((it, i) => `<button class="specimen__thumb${i === 0 ? " is-active" : ""}" data-spec="${it.id}" aria-label="${it.title}">
      <img src="${it.detail}" alt="${esc(it.title)}"><span>${it.no}</span>
    </button>`).join("");
    return `<section class="case-section">
      ${moduleHead(s)}
      <div class="specimen" data-specimen>
        <div>
          <div class="specimen__stage" data-spec-stage><img src="${first.full}" alt="${esc(first.title)}" data-spec-img></div>
          <div class="specimen__thumbs">${thumbs}</div>
        </div>
        <div class="specimen__panel">
          <span class="specimen__no">${first.no} / 04</span>
          <h4 data-spec-title>${first.title}</h4>
          <span class="specimen__en" data-spec-en>${first.en}</span>
          <p class="specimen__note" data-spec-note>${first.note}</p>
          <p class="specimen__q"><span>QUESTION</span><em data-spec-q>${first.question}</em></p>
        </div>
      </div>
    </section>`;
  }

  function renderSection(s, work) {
    switch (s.type) {
      case "text":
        return `<section class="case-section case-text">
          <p class="case-kicker">${s.kicker}</p>
          <div class="case-text__body">
            <h3>${s.title}</h3>
            ${s.body.map((p) => `<p>${p}</p>`).join("")}
          </div>
        </section>`;
      case "image":
        return figure(s.src, s.alt, s.caption);
      case "process":
        return `<section class="case-process">
          <div class="case-process__head">
            <p class="case-kicker">${s.kicker}</p>
            <div><h3>${s.title}</h3>${s.intro ? `<p class="case-process__intro">${s.intro}</p>` : ""}</div>
          </div>
          ${s.steps.map((st) => `<div class="process-step">
            <span class="process-step__no">${st.no}</span>
            <div class="process-step__text"><h4>${st.title}</h4><p>${st.body}</p></div>
            ${st.src ? `<figure><img src="${st.src}" alt="${esc(st.title)}" loading="lazy" style="object-position:${st.pos || "center"}"></figure>` : ""}
          </div>`).join("")}
        </section>`;
      case "module":
        if (s.name === "cardfan") return renderCardfan(s);
        if (s.name === "histopad") return renderHistopad(s);
        if (s.name === "specimen") return renderSpecimen(s);
        return "";
      case "quote":
        return `<section class="case-quote"><blockquote>“${s.text}”</blockquote><cite>${s.cite}</cite></section>`;
      case "stats":
        return `<section class="case-stats">
          <div class="case-stats__head"><h3>${s.title}</h3><span>${s.kicker}</span></div>
          <div class="stats-grid">${s.items.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("")}</div>
        </section>`;
      case "gallery":
        return `<section class="case-gallery">
          <div class="case-gallery__head"><h3>${s.title}</h3><span>${s.kicker}</span></div>
          <div class="gallery-grid">${s.items.map(([src, cap]) => `<figure class="gallery-item"><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join("")}</div>
        </section>`;
      case "video":
        return `<section class="case-video">
          <div class="case-video__head"><h3>${s.title}</h3><span>${s.kicker}</span></div>
          <video controls playsinline preload="metadata" poster="${s.poster}">
            <source src="${s.src}" type="video/mp4">
            你的浏览器不支持视频播放。          </video>
          <p>${s.caption}</p>
        </section>`;
      case "cta":
        return `<section class="case-cta">
          <div><p class="kicker">${s.kicker}</p><h3>${s.title}</h3><p>${s.body}</p></div>
          <a href="${s.href}" ${s.external ? 'target="_blank" rel="noopener"' : ""} data-cursor="link">${s.label}<span>↗</span></a>
        </section>`;
      default:
        return "";
    }
  }

  function renderWork(work) {
    const sections = work.sections.map((s) => renderSection(s, work)).join("");
    const meta = work.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    const next = DATA.works[work.next];
    return `
      <header class="case-hero">
        <div class="case-hero__media"><img src="${work.cover}" alt="${esc(work.title)}" style="object-position:${work.coverPos || "center"}"></div>
        <div class="case-hero__top"><span>ARCHIVE / ${work.index}</span><span>${work.year} · LENG SICHENG</span></div>
        <div class="case-hero__title">
          <p class="kicker">${work.type}</p>
          <h2>${work.title}</h2>
          <em>${work.en}</em>
          <p>${work.tagline}</p>
        </div>
      </header>
      <div class="case-intro">
        <p class="case-tagline">${work.tagline}</p>
        <dl class="case-meta">${meta}</dl>
      </div>
      <section class="case-section case-text">
        <p class="case-kicker">00 / 200 字总结 / SUMMARY</p>
        <div class="case-text__body"><p>${work.abstract}</p></div>
      </section>
      ${sections}
      ${next ? `<div class="case-next">
        <span>NEXT / 下一件</span>
        <button data-next="${next.id}" data-cursor="link"><b>${next.title}</b><em>${next.en}</em></button>
      </div>` : ""}`;
  }

  function renderNote(n) {
    return `<div class="note-case">
      <div class="note-case__img"><img src="${n.cover}" alt="${esc(n.title)}"></div>
      <div class="note-case__body">
        <p class="case-kicker">${n.index} / PRACTICE ARCHIVE</p>
        <h2>${n.title}<em>${n.en}</em></h2>
        <p>${n.note}</p>
        <div class="note-case__tags">${n.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        <p class="note-case__notice">这是一页过程档案，不是一件完整的公开展示作品。图片为版式封面，不含客户数据或未授权素材。</p>
      </div>
    </div>
    <div class="case-next"><span>ARCHIVE / ${n.index}</span><button data-close-case data-cursor="link"><b>返回目录</b><em>BACK TO INDEX</em></button></div>`;
  }

  function initModules() {
    const root = $("#caseContent");

    const fan = $("[data-cardfan]", root);
    if (fan) {
      $$(".cardfan__card", fan).forEach((card, i) => {
        card.addEventListener("mouseenter", () => { card.style.zIndex = 20 + i; });
        card.addEventListener("mouseleave", () => { card.style.zIndex = ""; });
        card.addEventListener("click", () => {
          card.style.zIndex = 30;
          card.classList.toggle("is-picked");
          if (card.classList.contains("is-picked")) {
            card.style.transform = "translate(-50%, -58%) rotate(0deg) scale(1.08)";
          } else {
            card.style.transform = "";
          }
        });
      });
    }

    const histo = $("[data-histo]", root);
    if (histo) {
      const buttons = $$(".histo__mode", histo);
      const desc = $(".histo__desc", histo);
      const badge = $(".histo__badge", histo);
      const section = histo.closest(".case-section");
      const data = section ? section.__histo : null;
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          histo.dataset.mode = btn.dataset.mode;
          buttons.forEach((b) => {
            b.classList.toggle("is-active", b === btn);
            b.setAttribute("aria-pressed", String(b === btn));
          });
          const text = btn.dataset.desc || "";
          if (desc) {
            desc.style.opacity = "0";
            setTimeout(() => { desc.textContent = text; desc.style.opacity = "1"; }, 160);
          }
          if (badge) badge.textContent = "VIEW / " + btn.querySelector("b").textContent;
        });
      });
    }

    const spec = $("[data-specimen]", root);
    if (spec) {
      const stage = $("[data-spec-stage]", spec);
      const img = $("[data-spec-img]", spec);
      const title = $("[data-spec-title]", spec);
      const en = $("[data-spec-en]", spec);
      const note = $("[data-spec-note]", spec);
      const q = $("[data-spec-q]", spec);
      const no = $(".specimen__no", spec);
      const thumbs = $$(".specimen__thumb", spec);
      const section = spec.closest(".case-section");
      const items = section && section.__specimen ? section.__specimen : [];
      let current = 0;

      function select(i) {
        const it = items[i];
        if (!it) return;
        current = i;
        stage.classList.remove("is-zoom");
        img.style.opacity = "0";
        setTimeout(() => {
          img.src = it.full;
          img.alt = it.title;
          img.style.opacity = "1";
        }, 160);
        title.textContent = it.title;
        en.textContent = it.en;
        note.textContent = it.note;
        q.textContent = it.question;
        no.textContent = `${it.no} / 04`;
        thumbs.forEach((t, k) => t.classList.toggle("is-active", k === i));
      }
      thumbs.forEach((t, i) => {
        t.addEventListener("click", () => select(i));
        t.addEventListener("mouseenter", () => { if (window.innerWidth > 900) select(i); });
      });
      if (isFine) {
        stage.addEventListener("mousemove", (e) => {
          const r = stage.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width) * 100;
          const y = ((e.clientY - r.top) / r.height) * 100;
          img.style.transformOrigin = `${x}% ${y}%`;
        });
        stage.addEventListener("mouseenter", () => stage.classList.add("is-zoom"));
        stage.addEventListener("mouseleave", () => stage.classList.remove("is-zoom"));
      }
      stage.addEventListener("click", () => stage.classList.toggle("is-zoom"));
    }
  }

  function attachModuleData(work) {
    if (!work || !Array.isArray(work.sections)) return;
    const root = $("#caseContent");
    work.sections.forEach((s) => {
      if (s.type !== "module") return;
      if (s.name === "histopad") {
        const el = $("[data-histo]", root);
        if (el) {
          const section = el.closest(".case-section");
          if (section) section.__histo = s;
          $$(".histo__mode", el).forEach((b, i) => { b.dataset.desc = s.modes[i][2]; });
        }
      }
      if (s.name === "specimen") {
        const el = $("[data-specimen]", root);
        if (el) {
          const section = el.closest(".case-section");
          if (section) section.__specimen = s.items;
        }
      }
    });
  }

  /* ---------------------------------------------------------------------
     case open / close / route
     --------------------------------------------------------------------- */
  function setBar(work) {
    const title = $("#caseBarTitle");
    const count = $("#caseBarCount");
    if (title) title.textContent = work.kind === "note" ? `${work.index} / ${work.title}` : `${work.index} / ${work.title} — ${work.en}`;
    if (count) count.textContent = work.kind === "note" ? "ARCHIVE" : `${work.index} / 03`;
  }

  function openCase(id, opts = {}) {
    const work = DATA.works[id] || DATA.archive[id];
    if (!work) return;
    state.current = work;
    const caseEl = $("#case");
    const content = $("#caseContent");
    const scroll = $("#caseScroll");
    const trigger = opts.trigger || document.activeElement;

    content.innerHTML = work.kind === "note" ? renderNote(work) : renderWork(work);
    setBar(work);
    attachModuleData(work);
    initModules();
    scroll.scrollTop = 0;
    caseEl.classList.add("is-open");
    caseEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked", "is-case");
    if (!state.caseOpen) state.scrollY = window.scrollY;
    state.caseOpen = true;
    state.lastTrigger = trigger;

    if (!opts.fromHash) {
      const hash = work.kind === "note" ? `#archive/${id}` : `#work/${id}`;
      safeHistory("pushState", hash);
    }
    setTimeout(() => {
      const back = $("#caseBack");
      if (back) back.focus({ preventScroll: true });
    }, 380);
  }

  function closeCase(opts = {}) {
    if (!state.caseOpen) return;
    const caseEl = $("#case");
    caseEl.classList.remove("is-open");
    caseEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked", "is-case");
    state.caseOpen = false;
    state.current = null;
    if (!opts.fromHash) safeHistory("replaceState", location.pathname + location.search);
    if (state.lastTrigger && document.contains(state.lastTrigger)) {
      state.lastTrigger.focus({ preventScroll: true });
    }
  }

  function routeFromHash() {
    const m = location.hash.match(/^#(work|archive)\/([a-z0-9-]+)$/i);
    if (m) {
      const id = m[2];
      if (DATA.works[id] || DATA.archive[id]) {
        openCase(id, { fromHash: true });
        return true;
      }
    }
    if (state.caseOpen) closeCase({ fromHash: true });
    return false;
  }

  function initCaseEvents() {
    const caseEl = $("#case");
    const back = $("#caseBack");
    back && back.addEventListener("click", () => {
      closeCase();
    });

    document.addEventListener("click", (e) => {
      const workLink = e.target.closest("[data-work]");
      if (workLink) {
        e.preventDefault();
        openCase(workLink.dataset.work, { trigger: workLink });
        return;
      }
      const archive = e.target.closest("[data-archive]");
      if (archive) {
        openCase(archive.dataset.archive, { trigger: archive });
        return;
      }
      const next = e.target.closest("[data-next]");
      if (next) {
        const work = DATA.works[next.dataset.next];
        if (work) {
          openCase(work.id, { trigger: next });
        }
        return;
      }
      const close = e.target.closest("[data-close-case]");
      if (close) {
        closeCase();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.caseOpen) {
        closeCase();
      }
    });

    window.addEventListener("hashchange", routeFromHash);
    window.addEventListener("popstate", routeFromHash);
  }

  /* ---------------------------------------------------------------------
     tilt
     --------------------------------------------------------------------- */
  function initTilt() {
    if (!isFine || reduced) return;
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.setProperty("--rx", (-y * 5).toFixed(2) + "deg");
        card.style.setProperty("--ry", (x * 5).toFixed(2) + "deg");
      });
      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------------------------------------------------------------------
     boot
     --------------------------------------------------------------------- */
  function boot() {
    splitAll();
    initClock();
    initCursor();
    initEvidenceTrail();
    initParallax();
    initWorkPreview();
    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() !== "r") return;
      if (document.body.classList.contains("is-locked")) return;
      const ids = Object.keys(DATA.works || {});
      if (!ids.length) return;
      openCase(ids[(Math.random() * ids.length) | 0]);
    });
    initMenu();
    initTimeline();
    initTilt();
    initCaseEvents();
    initObserver();
    runLoader();
    if (location.hash) {
      const has = routeFromHash();
      if (has) document.body.classList.remove("is-locked");
    }
    window.addEventListener("scroll", () => {
      const bar = $("#topbar");
      if (bar) bar.classList.toggle("is-scrolled", window.scrollY > 40);
    }, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
