(() => {
  "use strict";

  const root = document.documentElement;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = matchMedia("(min-width: 993px)").matches;
  const EMAIL = "cedrickmandocdoc@gmail.com";
  const RESUME = "Resume.pdf";

  // Hidden-before-reveal styles only apply under .motion-on, so a failed script leaves the page complete.
  if (!reducedMotion) root.classList.add("motion-on");
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

  // ---------- Theme ----------
  const themeBtn = $("#theme-toggle");
  const darkQuery = matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.dataset.theme || (darkQuery.matches ? "dark" : "light");

  function syncTheme() {
    const dark = currentTheme() === "dark";
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    $(".i-moon", themeBtn).hidden = dark;
    $(".i-sun", themeBtn).hidden = !dark;
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
    if (root.dataset.theme) {
      $$('meta[name="theme-color"]').forEach((m) => { m.content = dark ? "#0A0A0A" : "#FFFFFF"; });
    }
  }
  function toggleTheme() {
    root.dataset.theme = currentTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* private mode */ }
    syncTheme();
  }
  themeBtn.hidden = false;
  themeBtn.addEventListener("click", toggleTheme);
  darkQuery.addEventListener("change", syncTheme);
  syncTheme();

  // ---------- Nav hairline after scroll ----------
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Letter swap on hover ----------
  $$("[data-swap]").forEach((label) => {
    const text = label.textContent.trim();
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    const visual = document.createElement("span");
    visual.className = "swap";
    visual.setAttribute("aria-hidden", "true");
    [...text].forEach((char, i) => {
      const ch = document.createElement("span");
      ch.className = "ch";
      ch.style.setProperty("--l", i);
      const glyph = char === " " ? " " : char;
      const a = document.createElement("span");
      const b = document.createElement("span");
      a.textContent = glyph;
      b.textContent = glyph;
      ch.append(a, b);
      visual.append(ch);
    });
    label.replaceChildren(sr, visual);
  });

  // ---------- Number reels ----------
  $$("[data-reel]").forEach((el) => {
    const text = el.textContent.trim();
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    const visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    let digitIndex = 0;
    [...text].forEach((char) => {
      if (!/\d/.test(char)) {
        visual.append(char === " " ? " " : char);
        return;
      }
      const reel = document.createElement("span");
      reel.className = "reel";
      const strip = document.createElement("span");
      strip.className = "reel-strip";
      strip.style.setProperty("--d", digitIndex++);
      strip.dataset.target = String(10 + Number(char)); // roll through 0–9 once, then land
      for (let n = 0; n < 20; n++) {
        const s = document.createElement("span");
        s.textContent = String(n % 10);
        strip.append(s);
      }
      reel.append(strip);
      visual.append(reel);
    });
    el.replaceChildren(sr, visual);
  });
  const landReels = (el) => $$(".reel-strip", el).forEach((strip) => {
    strip.style.transform = `translateY(-${Number(strip.dataset.target) * 1.1}em)`;
  });

  // ---------- Reveals ----------
  if (wide) {
    $$("[data-stagger]").forEach((group) => {
      [...group.children].forEach((child, i) => child.style.setProperty("--i", i));
    });
  }
  const show = (el) => {
    if (el.classList.contains("seq")) el.classList.add("play");
    else el.classList.add("in");
    if (el.matches(".stats li")) landReels(el);
  };
  const targets = $$("[data-reveal], .seq");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach(show);
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach((el) => io.observe(el));
  }

  // ---------- Typed "Lately" line ----------
  const typer = $("#typer");
  const phrases = [
    "letting coding agents take apps from PRD to production",
    "building an AI assistant that asks before it acts",
    "grounding a tutor in a school's own lessons",
    "making payroll correct to the centavo",
    "shipping React Native apps to both stores",
  ];
  if (typer && !reducedMotion) {
    let index = 0;
    let length = phrases[0].length;
    let direction = -1;
    const step = () => {
      const phrase = phrases[index];
      length += direction;
      typer.textContent = phrase.slice(0, length);
      let delay = direction > 0 ? 32 + Math.random() * 40 : 14;
      if (direction > 0 && length >= phrase.length) { direction = -1; delay = 2600; }
      else if (direction < 0 && length <= 0) { index = (index + 1) % phrases.length; direction = 1; delay = 350; }
      setTimeout(step, delay);
    };
    setTimeout(step, 3200);
  }

  // ---------- Toast ----------
  const toastEl = $("#toast");
  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  // ---------- Copy email ----------
  const copyBtn = $("#copy-email");
  if (copyBtn && navigator.clipboard) {
    copyBtn.hidden = false;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyBtn.textContent = "Copied ✓";
        toast("Email copied");
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
      } catch (e) {
        toast(`Copy failed · ${EMAIL}`);
      }
    });
  }

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  // ---------- Terminal ----------
  const term = $("#term");
  if (!term || typeof term.showModal !== "function") return;

  const out = $("#term-out");
  const form = $("#term-form");
  const input = $("#term-input");
  const history = [];
  let historyIndex = 0;
  let greeted = false;

  const span = (text, cls) => ({ text, cls });
  const link = (text, href) => ({ text, href });
  const pad = (text, width) => text.padEnd(width, " ");

  function print(...parts) {
    const line = document.createElement("div");
    parts.forEach((part) => {
      if (typeof part === "string") {
        line.append(part);
      } else if (part.href) {
        const a = document.createElement("a");
        a.href = part.href;
        a.textContent = part.text;
        if (/^https?:/.test(part.href) || part.href.endsWith(".pdf")) { a.target = "_blank"; a.rel = "noopener"; }
        line.append(a);
      } else {
        const s = document.createElement("span");
        s.className = part.cls;
        s.textContent = part.text;
        line.append(s);
      }
    });
    out.append(line);
  }

  const commands = {
    help() {
      print(span("Things you can type:", "c-hi"));
      [
        ["whoami", "who's Cedrick?"],
        ["now", "what I'm working on"],
        ["projects", "things I've shipped"],
        ["work", "where I've worked"],
        ["stack", "tools I reach for"],
        ["contact", "how to reach me"],
        ["resume", "open my resume (PDF)"],
        ["theme", "flip light / dark"],
        ["clear", "clear the screen"],
        ["exit", "close the terminal"],
      ].forEach(([cmd, desc]) => print("  ", span(pad(cmd, 10), "c-cmd"), span(desc, "c-dim")));
      print(span("A few hidden ones too.", "c-dim"));
    },
    whoami() {
      print("Cedrick Mandocdoc, senior applied AI engineer in the Philippines (UTC+8).");
      print("I build AI features (RAG, speech, agents) into web and mobile apps, then ship them.");
      print("Founder of ", link("Likhara", "https://likhara.com"), ". 9+ years with teams in Singapore, Australia, and the US.");
    },
    now() {
      print(span(pad("building", 10), "c-dim"), "Paygrade's AI admin assistant");
      print(span(pad("shipping", 10), "c-dim"), "AVMENTRYX v2.4 · SkyComms v2.3");
      print(span(pad("open to", 10), "c-dim"), "contract & part-time work, UTC+8");
    },
    projects() {
      [
        ["SkyComms", "AI radio-call trainer", "https://apps.apple.com/ph/app/skycomms/id6798611731"],
        ["AVMENTRYX", "RAG tutor for student pilots", "https://apps.apple.com/ph/app/avmentryx/id6785432788"],
        ["DMS", "documents + cited RAG chat", "https://dms.likhara.com"],
        ["Saho", "payroll, right to the centavo", "https://saho.likhara.com"],
        ["awesome-skills", "open-source agent toolkit", "https://github.com/cedmandocdoc/awesome-skills"],
      ].forEach(([name, desc, href]) => print(span(pad(name, 16), "c-cmd"), pad(desc, 31), link("open ↗", href)));
    },
    work() {
      [
        ["2026 — now ", "Likhara", "Founder & Principal Engineer"],
        ["2026 — now ", "MotorOneGroup", "Senior Software Engineer"],
        ["2024 — 2026", "Moneysmart", "Senior Software Engineer"],
        ["2022 — 2024", "Chromedia", "Lead Frontend Engineer"],
        ["2019 — 2022", "Code and Theory", "Full-Stack Web Developer"],
        ["2017 — 2018", "ISBX", "Full-Stack Web Developer"],
      ].forEach(([when, where, role]) => print(span(when, "c-dim"), "  ", span(pad(where, 16), "c-cmd"), role));
    },
    stack() {
      [
        ["ai", "RAG, pgvector, agents, structured outputs, speech, evals"],
        ["mobile", "React Native, Expo, NativeWind, Reanimated"],
        ["web", "TypeScript, React, Next.js, Nuxt, TanStack, Tailwind"],
        ["backend", "Node.js, NestJS, Python, Supabase, PostgreSQL"],
        ["ship", "Vitest, Playwright, GitHub Actions, Cloudflare, Vercel, AWS"],
        ["daily", "Claude Code, Cursor, Codex, GitHub Copilot"],
      ].forEach(([k, v]) => print(span(pad(k, 10), "c-cmd"), v));
    },
    contact() {
      print(span(pad("email", 10), "c-dim"), link(EMAIL, `mailto:${EMAIL}`));
      print(span(pad("linkedin", 10), "c-dim"), link("cedrick-mandocdoc", "https://www.linkedin.com/in/cedrick-mandocdoc-480550107/"));
      print(span(pad("github", 10), "c-dim"), link("cedmandocdoc", "https://github.com/cedmandocdoc"));
    },
    resume() {
      print("Opening ", link(RESUME, RESUME), " …");
      window.open(RESUME, "_blank", "noopener");
    },
    theme() { toggleTheme(); print(`Theme set to ${currentTheme()}.`); },
    clear() { out.replaceChildren(); },
    exit() { term.close(); },
    // Hidden ones
    sudo(args) {
      if (/hire/.test(args.join(" "))) {
        print("[sudo] password for guest: ********");
        print(span("Access granted. Opening your mail client…", "c-acc"));
        setTimeout(() => { window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`; }, 700);
      } else {
        print(span("Nice try. Maybe ", "c-dim"), span("sudo hire-me", "c-cmd"), span("?", "c-dim"));
      }
    },
    likha() { print("likha (v.) to create. It's where Likhara gets its name."); },
    coffee() { print("☕ Brewing… done. Ready for standup."); },
    ls() { print(span("projects/  work/  side-quests/  ", "c-cmd"), "resume.pdf  secrets.txt"); },
    cat(args) {
      const file = (args[0] || "").toLowerCase();
      if (file === "secrets.txt") {
        print("I name my side projects in Filipino:");
        print("  galaw = motion · agos = flow · guhit = line · indayog = rhythm");
        print("  …and likha = to create, which became Likhara.");
      } else if (file === "resume.pdf") {
        commands.resume();
      } else {
        print(span(`cat: ${args[0] || ""}: No such file`, "c-acc"));
      }
    },
    pwd() { print("/home/guest"); },
    cd() { print("There's nowhere to go. You're already home."); },
    rm() { print(span("Not today.", "c-acc")); },
    date() { print(new Date().toString()); },
    echo(args) { print(args.join(" ")); },
    hello() { print("Hey! Type ", span("help", "c-cmd"), " to look around."); },
  };
  const aliases = {
    "?": "help", man: "help", about: "whoami", experience: "work", jobs: "work", skills: "stack",
    email: "contact", hire: "contact", cv: "resume", cls: "clear", quit: "exit", close: "exit", hi: "hello", hey: "hello",
  };
  const visible = ["help", "whoami", "now", "projects", "work", "stack", "contact", "resume", "theme", "clear", "exit"];
  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function run(raw) {
    const text = raw.trim();
    print(span("$ ", "c-acc"), text);
    if (!text) return;
    const [first, ...args] = text.split(/\s+/);
    const key = first.toLowerCase();
    const name = has(aliases, key) ? aliases[key] : key;
    const command = has(commands, name) ? commands[name] : null;
    if (command) command(args);
    else print(span(`command not found: ${first}. `, "c-acc"), "Try ", span("help", "c-cmd"), ".");
  }

  function openTerminal() {
    if (term.open) return;
    term.showModal();
    if (!greeted) {
      greeted = true;
      print(span("Hi, I'm Cedrick's terminal.", "c-hi"));
      print("Type ", span("help", "c-cmd"), " to see what it can do. ", span("Esc closes it.", "c-dim"));
      print("");
    }
    input.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value;
    if (value.trim()) history.push(value.trim());
    historyIndex = history.length;
    input.value = "";
    run(value);
    out.scrollTop = out.scrollHeight;
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex];
    } else if (e.key === "ArrowDown" && history.length) {
      e.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
    } else if (e.key === "Tab") {
      const partial = input.value.trim().toLowerCase();
      if (!partial) return;
      e.preventDefault();
      const matches = visible.filter((c) => c.startsWith(partial));
      if (matches.length === 1) input.value = matches[0];
      else if (matches.length > 1) { print(span(matches.join("  "), "c-dim")); out.scrollTop = out.scrollHeight; }
    }
  });

  term.addEventListener("click", (e) => { if (e.target === term) term.close(); });
  out.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    if (!String(window.getSelection())) input.focus();
  });
  $("#term-close").addEventListener("click", () => term.close());

  $$("[data-open-term]").forEach((btn) => {
    btn.hidden = false;
    btn.addEventListener("click", openTerminal);
  });
  $("#term-hint").hidden = false;

  document.addEventListener("keydown", (e) => {
    if (e.key !== "`" || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;
    e.preventDefault();
    openTerminal();
  });
})();
