(() => {
  "use strict";

  const root = document.documentElement;
  const $ = (sel) => document.querySelector(sel);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EMAIL = "cedrickmandocdoc@gmail.com";
  const RESUME = "Resume.pdf";

  root.classList.add("reveal-ready");

  // ---------- Theme ----------
  const themeBtn = $("#theme-toggle");
  const darkQuery = matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.dataset.theme || (darkQuery.matches ? "dark" : "light");

  function syncTheme() {
    const dark = currentTheme() === "dark";
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    themeBtn.textContent = dark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
    if (root.dataset.theme) {
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
        m.content = dark ? "#16141B" : "#FFF7EC";
      });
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

  // ---------- Sticky nav border ----------
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Typed "Lately" line ----------
  const typer = $("#typer");
  const phrases = [
    "teaching an AI to talk like air traffic control.",
    "grounding a tutor in flight-school lessons.",
    "letting coding agents take apps from PRD to production.",
    "making payroll correct to the centavo.",
    "shipping React Native apps to both stores.",
  ];
  if (typer && !reducedMotion) {
    let index = 0;
    let length = phrases[0].length;
    let direction = -1;
    const step = () => {
      const phrase = phrases[index];
      length += direction;
      typer.textContent = phrase.slice(0, length);
      let delay = direction > 0 ? 35 + Math.random() * 45 : 16;
      if (direction > 0 && length >= phrase.length) {
        direction = -1;
        delay = 2400;
      } else if (direction < 0 && length <= 0) {
        index = (index + 1) % phrases.length;
        direction = 1;
        delay = 380;
      }
      setTimeout(step, delay);
    };
    setTimeout(step, 2800);
  }

  // ---------- Scroll reveals ----------
  const revealTargets = document.querySelectorAll(".reveal, .seq");
  const show = (el) => el.classList.add(el.classList.contains("seq") ? "play" : "in");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(show);
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    revealTargets.forEach((el) => io.observe(el));
  }

  // ---------- Toast + paper plane ----------
  const toastEl = $("#toast");
  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function launchPlane(fromEl) {
    if (reducedMotion || !fromEl.animate) return;
    const rect = fromEl.getBoundingClientRect();
    const plane = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    plane.setAttribute("class", "flyer");
    plane.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#plane");
    plane.appendChild(use);
    plane.style.left = `${rect.left + rect.width / 2 - 17}px`;
    plane.style.top = `${rect.top - 10}px`;
    document.body.appendChild(plane);
    const dx = window.innerWidth - rect.left + 80;
    const dy = -(rect.top + 140);
    plane.animate(
      [
        { transform: "translate(0, 0) rotate(45deg) scale(.8)", opacity: 1 },
        { transform: `translate(${dx * 0.35}px, ${dy * 0.15}px) rotate(55deg) scale(1.1)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${dx}px, ${dy}px) rotate(40deg) scale(1.5)`, opacity: 0 },
      ],
      { duration: 1300, easing: "cubic-bezier(.4, 0, .6, 1)" }
    ).onfinish = () => plane.remove();
  }

  // ---------- Copy email ----------
  const copyBtn = $("#copy-email");
  if (copyBtn && navigator.clipboard) {
    copyBtn.hidden = false;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyBtn.textContent = "Copied!";
        toast("Email copied. Cleared for takeoff ✈️");
        launchPlane(copyBtn);
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
      } catch (e) {
        toast(`Couldn't copy. It's ${EMAIL}`);
      }
    });
  }

  // ---------- Footer year ----------
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  // ---------- Terminal ----------
  const term = $("#term");
  if (!term || typeof term.showModal !== "function") return;

  const out = $("#term-out");
  const form = $("#term-form");
  const input = $("#term-input");
  const openBtn = $("#term-open");
  const history = [];
  let historyIndex = 0;
  let greeted = false;

  const span = (text, cls) => ({ text, cls });
  const link = (text, href) => ({ text, href });

  function print(...parts) {
    const line = document.createElement("div");
    parts.forEach((part) => {
      if (typeof part === "string") {
        line.append(part);
      } else if (part.href) {
        const a = document.createElement("a");
        a.href = part.href;
        a.textContent = part.text;
        if (/^https?:/.test(part.href) || part.href.endsWith(".pdf")) {
          a.target = "_blank";
          a.rel = "noopener";
        }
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

  const pad = (text, width) => text.padEnd(width, " ");

  const commands = {
    help() {
      print(span("Things you can type:", "c-hi"));
      [
        ["whoami", "who's Cedrick?"],
        ["projects", "things I've shipped"],
        ["work", "where I've worked"],
        ["stack", "tools I reach for"],
        ["contact", "how to reach me"],
        ["resume", "open my resume (PDF)"],
        ["radio", "radio check"],
        ["theme", "flip light / dark"],
        ["clear", "clear the screen"],
        ["exit", "close the terminal"],
      ].forEach(([cmd, desc]) => print("  ", span(pad(cmd, 10), "c-cmd"), span(desc, "c-dim")));
      print(span("There may be a few hidden ones too.", "c-dim"));
    },
    whoami() {
      print("Cedrick Mandocdoc, senior applied AI engineer in the Philippines (UTC+8).");
      print("I build AI features (RAG, speech, agents) into web and mobile apps, then ship them.");
      print("9+ years, teams in Singapore, Australia, and the US. Founder of ", link("Likhara", "https://likhara.com"), ".");
    },
    projects() {
      [
        ["SkyComms", "AI air traffic control trainer", "https://apps.apple.com/ph/app/skycomms/id6798611731"],
        ["AVMENTRYX", "RAG tutor for student pilots", "https://apps.apple.com/ph/app/avmentryx/id6785432788"],
        ["DMS", "documents + cited RAG chat", "https://dms.likhara.com"],
        ["Saho", "payroll, right to the centavo", "https://saho.likhara.com"],
        ["awesome-skills", "open-source agent toolkit", "https://github.com/cedmandocdoc/awesome-skills"],
      ].forEach(([name, desc, href]) => print(span(pad(name, 16), "c-cmd"), pad(desc, 32), link("open ↗", href)));
    },
    work() {
      [
        ["2026 → now ", "Likhara", "Founder & Principal Engineer"],
        ["2026 → now ", "MotorOneGroup", "Senior Software Engineer"],
        ["2024 → 2026", "Moneysmart", "Senior Software Engineer"],
        ["2022 → 2024", "Chromedia", "Lead Frontend Engineer"],
        ["2019 → 2022", "Code and Theory", "Full-Stack Web Developer"],
        ["2017 → 2018", "ISBX", "Full-Stack Web Developer"],
      ].forEach(([when, where, role]) => print(span(when, "c-dim"), "  ", span(pad(where, 16), "c-cmd"), role));
    },
    stack() {
      [
        ["ai", "RAG, pgvector, agents, structured outputs, speech, evals"],
        ["mobile", "React Native, Expo, NativeWind, Reanimated"],
        ["web", "TypeScript, React, Next.js, Nuxt, TanStack, Tailwind"],
        ["backend", "Node.js, NestJS, Python, Supabase, PostgreSQL"],
        ["ship", "Vitest, Playwright, GitHub Actions, Cloudflare, Vercel, AWS"],
        ["co-pilots", "Claude Code, Cursor, Codex, GitHub Copilot"],
      ].forEach(([k, v]) => print(span(pad(k, 11), "c-cmd"), v));
    },
    contact() {
      print(span(pad("email", 10), "c-cmd"), link(EMAIL, `mailto:${EMAIL}`));
      print(span(pad("linkedin", 10), "c-cmd"), link("cedrick-mandocdoc", "https://www.linkedin.com/in/cedrick-mandocdoc-480550107/"));
      print(span(pad("github", 10), "c-cmd"), link("cedmandocdoc", "https://github.com/cedmandocdoc"));
    },
    resume() {
      print("Opening ", link(RESUME, RESUME), " …");
      window.open(RESUME, "_blank", "noopener");
    },
    radio() {
      print(span("📻 Loud and clear. Readback correct.", "c-ok"));
    },
    theme() {
      toggleTheme();
      print(`Theme set to ${currentTheme()}.`);
    },
    clear() {
      out.replaceChildren();
    },
    exit() {
      term.close();
    },
    // Hidden ones
    sudo(args) {
      if (/hire/.test(args.join(" "))) {
        print("[sudo] password for guest: ********");
        print(span("Access granted. Opening your mail client…", "c-ok"));
        setTimeout(() => {
          window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`;
        }, 700);
      } else {
        print(span("Nice try. Maybe ", "c-dim"), span("sudo hire-me", "c-cmd"), span("?", "c-dim"));
      }
    },
    coffee() { print("☕ Brewing… done. Ready for standup."); },
    ls() { print(span("projects/  work/  stack/  ", "c-cmd"), "resume.pdf  secrets.txt"); },
    cat(args) {
      const file = (args[0] || "").toLowerCase();
      if (file === "secrets.txt") {
        print("I name my side projects in Filipino:");
        print("  galaw = motion · agos = flow · guhit = line · indayog = rhythm");
      } else if (file === "resume.pdf") {
        commands.resume();
      } else {
        print(span(`cat: ${args[0] || ""}: No such file`, "c-err"));
      }
    },
    pwd() { print("/home/guest"); },
    cd() { print("There's nowhere to go. You're already home."); },
    rm() { print(span("Not today. 🙅", "c-err")); },
    date() { print(new Date().toString()); },
    echo(args) { print(args.join(" ")); },
    hello() { print("Hey! 👋 Type ", span("help", "c-cmd"), " to look around."); },
  };
  const aliases = { "?": "help", man: "help", about: "whoami", experience: "work", jobs: "work", skills: "stack", email: "contact", hire: "contact", cv: "resume", cls: "clear", quit: "exit", close: "exit", hi: "hello", hey: "hello" };
  const visible = ["help", "whoami", "projects", "work", "stack", "contact", "resume", "radio", "theme", "clear", "exit"];

  function run(raw) {
    const text = raw.trim();
    print(span("➜ ~ ", "c-ok"), text);
    if (!text) return;
    const [first, ...args] = text.split(/\s+/);
    const key = first.toLowerCase();
    const has = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
    const name = has(aliases, key) ? aliases[key] : key;
    const command = has(commands, name) ? commands[name] : null;
    if (command) {
      command(args);
    } else {
      print(span(`command not found: ${first}. `, "c-err"), "Try ", span("help", "c-cmd"), ".");
    }
  }

  function openTerminal() {
    if (term.open) return;
    term.showModal();
    if (!greeted) {
      greeted = true;
      print(span("Welcome aboard ✈", "c-hi"), "  This is a tiny terminal.");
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

  // Click the backdrop to close; click the output to refocus the prompt.
  term.addEventListener("click", (e) => { if (e.target === term) term.close(); });
  out.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    if (!String(window.getSelection())) input.focus();
  });
  $("#term-close").addEventListener("click", () => term.close());

  openBtn.hidden = false;
  openBtn.addEventListener("click", openTerminal);
  $("#term-hint").hidden = false;

  document.addEventListener("keydown", (e) => {
    if (e.key !== "`" || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;
    e.preventDefault();
    openTerminal();
  });
})();
