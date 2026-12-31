/* Jordan at Night — 78 films. Vanilla JS, no dependencies. */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- header state ---------- */
  const head = $(".site-head");
  const onScroll = () => head && head.classList.toggle("scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- reveal on scroll ---------- */
  const reveals = $$(".reveal");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reveals.length && "IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- trailer call to action ---------- */
  const trailer = $("#trailer-video");
  $$("[data-play-trailer]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const target = $("#trailer");
      if (!trailer || !target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      window.setTimeout(() => {
        const p = trailer.play();
        if (p && p.catch) p.catch(() => {});
      }, reduce ? 0 : 480);
    });
  });

  /* ---------- catalogue: search, sort, count ---------- */
  const grid = $("#film-grid");
  const search = $("#film-search");
  const sort = $("#film-sort");
  const countEl = $("#film-count");
  const empty = $("#film-empty");
  const emptyTerm = $("#film-empty-term");
  const clearBtn = $("#film-clear");
  const shuffleBtn = $("#film-shuffle");
  const cards = $$(".film", grid);
  const total = cards.length;
  const pad = (n) => String(n).padStart(2, "0");

  const normalize = (s) =>
    (s || "")
      .toString()
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064a")
      .replace(/\u0629/g, "\u0647")
      .replace(/[\u0640\s]+/g, " ")
      .trim();

  let shownIndexes = [];

  function applyFilter() {
    const q = normalize(search ? search.value : "");
    let shown = 0;
    shownIndexes = [];
    cards.forEach((card) => {
      const haystack = normalize(
        [card.dataset.en, card.dataset.ar, card.dataset.slug, card.dataset.index].join(" ")
      );
      const ok = !q || haystack.includes(q);
      card.hidden = !ok;
      if (ok) {
        shown += 1;
        shownIndexes.push(card);
      }
    });
    if (countEl) countEl.innerHTML = `<b>${pad(shown)}</b> / ${total} films`;
    if (empty) {
      empty.hidden = shown !== 0;
      if (!shown && emptyTerm) emptyTerm.textContent = (search.value || "").trim();
    }
    if (grid) grid.style.display = shown ? "" : "none";
  }

  function applySort() {
    if (!sort) return;
    const mode = sort.value;
    const ordered = cards.slice().sort((a, b) => {
      if (mode === "az") return a.dataset.en.localeCompare(b.dataset.en, "en", { sensitivity: "base" });
      return Number(a.dataset.index) - Number(b.dataset.index);
    });
    ordered.forEach((card) => grid.appendChild(card));
  }

  if (cards.length) {
    if (search) {
      search.addEventListener("input", applyFilter);
      search.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && search.value) {
          search.value = "";
          applyFilter();
        }
      });
    }
    if (sort) {
      sort.addEventListener("change", () => {
        applySort();
        applyFilter();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (search) search.value = "";
        applyFilter();
        if (search) search.focus();
      });
    }
    applyFilter();
  }

  /* ---------- film dialog ---------- */
  const dlg = $("#film-dialog");
  const canDialog = !!(dlg && typeof dlg.showModal === "function");
  let dlgIndex = 0;
  let opener = null;

  if (canDialog) {
    const video = $("#dlg-video");
    const el = {
      kicker: $("#dlg-kicker"),
      ar: $("#dlg-ar"),
      title: $("#dlg-title"),
      facts: $("#dlg-facts"),
      note: $("#dlg-note"),
      download: $("#dlg-download"),
      prev: $("#dlg-prev"),
      next: $("#dlg-next"),
      pos: $("#dlg-pos"),
      close: $("#dlg-close"),
    };

    const byIndex = (n) => cards.find((c) => Number(c.dataset.index) === n);

    function fact(label, value) {
      const wrap = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      wrap.append(dt, dd);
      return wrap;
    }

    function openFilm(card, fromHash) {
      if (!card) return;
      const d = card.dataset;
      dlgIndex = Number(d.index);
      opener = document.activeElement;
      if (el.kicker) el.kicker.textContent = `Film ${pad(dlgIndex)} / ${total}`;
      if (el.ar) el.ar.textContent = d.ar;
      if (el.title) el.title.textContent = d.en;
      if (el.facts) {
        el.facts.replaceChildren(
          fact("Duration", `${Number(d.duration).toFixed(1)} s`),
          fact("Picture", `${d.width} × ${d.height} · ${d.fps} fps`),
          fact("Coordinates", `${Number(d.lat).toFixed(4)}° N, ${Number(d.lon).toFixed(4)}° E`),
          fact("Captions", "Arabic + English"),
          fact("Original master", `H.264 / AAC stereo · ${(Number(d.masterBytes) / 1e6).toFixed(1)} MB`),
          fact("Web preview", `540 × 960 · 30 fps · ${(Number(d.previewBytes) / 1e6).toFixed(1)} MB`)
        );
      }
      if (el.note) {
        el.note.textContent =
          "This page plays the lightweight 540×960 preview. The master is 1080×1920 at 60 fps with the original music; write to press@steadywrk.app for licensing or the full-resolution file.";
      }
      if (el.download) {
        el.download.href = d.preview;
        el.download.setAttribute("download", `${d.slug}-preview.mp4`);
      }
      if (el.pos) el.pos.textContent = `${pad(dlgIndex)} / ${total}`;
      if (el.prev) el.prev.disabled = total < 2;
      if (el.next) el.next.disabled = total < 2;
      if (video) {
        video.pause();
        video.src = d.preview;
        video.poster = d.thumb;
        video.load();
      }
      if (!dlg.open) {
        dlg.showModal();
        if (video) {
          const p = video.play();
          if (p && p.catch) p.catch(() => {});
        }
      } else if (video) {
        const p = video.play();
        if (p && p.catch) p.catch(() => {});
      }
      if (!fromHash) {
        try {
          history.replaceState(null, "", `#film=${encodeURIComponent(d.slug)}`);
        } catch (_) {}
      }
    }

    function step(delta) {
      if (!total) return;
      let n = dlgIndex + delta;
      if (n > total) n = 1;
      if (n < 1) n = total;
      const card = byIndex(n);
      if (card) openFilm(card);
    }

    function closeDialog() {
      if (dlg.open) dlg.close();
    }

    cards.forEach((card) => {
      card.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        openFilm(card);
      });
    });

    $$(".poster[data-film]").forEach((poster) => {
      poster.addEventListener("click", (event) => {
        const card = cards.find((c) => c.dataset.slug === poster.dataset.film);
        if (!card) return;
        event.preventDefault();
        openFilm(card);
      });
    });

    if (el.close) el.close.addEventListener("click", closeDialog);
    if (el.prev) el.prev.addEventListener("click", () => step(-1));
    if (el.next) el.next.addEventListener("click", () => step(1));

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        const pool = shownIndexes.length ? shownIndexes : cards;
        const card = pool[Math.floor(Math.random() * pool.length)];
        if (card) openFilm(card);
      });
    }

    dlg.addEventListener("click", (event) => {
      if (event.target === dlg) closeDialog();
    });

    dlg.addEventListener("close", () => {
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.removeAttribute("poster");
        video.load();
      }
      if (location.hash.indexOf("#film=") === 0) {
        try {
          history.replaceState(null, "", location.pathname + location.search);
        } catch (_) {}
      }
      if (opener && typeof opener.focus === "function" && document.contains(opener)) opener.focus();
    });

    document.addEventListener("keydown", (event) => {
      if (!dlg.open) return;
      const tag = (event.target && event.target.tagName) || "";
      if (tag === "VIDEO") return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
    });

    function openFromHash() {
      const m = /^#film=([\w-]+)/.exec(location.hash || "");
      if (!m) return;
      const slug = decodeURIComponent(m[1]);
      const card = cards.find((c) => c.dataset.slug === slug);
      if (card) {
        window.setTimeout(() => openFilm(card, true), 120);
      }
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  } else if (shuffleBtn) {
    shuffleBtn.hidden = true;
  }
})();
