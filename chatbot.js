/* Deckardtyler scripted FAQ chatbot. No AI, no backend, no cost.
   To edit or add an answer, change the FAQ list below. Each entry:
   id, label (chip text), keywords (matched against typed questions), answer (paragraphs), links. */
(function () {
  const WA = "https://wa.me/2348057213245";
  const FAQ = [
    {
      id: "about",
      label: "What does Deckardtyler do?",
      keywords: [
        "what do you do",
        "what does",
        "about",
        "who are you",
        "company",
        "firm",
        "deckard",
        "since 2010",
        "overview",
        "tell me",
      ],
      answer: [
        "Deckardtyler is a strategy, architecture and infrastructure consultancy working across Nigeria since 2010, with 16 years of architecture, planning and design.",
        "We deliver integrated solutions across Strategy, Planning and AEC(O): Architecture, Engineering, Construction and Operations, with a sustainability-led approach.",
      ],
      links: [{ t: "About us", h: "about.html" }],
    },
    {
      id: "services",
      label: "What services do you offer?",
      keywords: [
        "service",
        "offer",
        "strategy",
        "resolve",
        "solution",
        "help with",
        "what can you",
        "architecture",
        "engineering",
      ],
      answer: [
        "We offer three services:",
        "Strategy: strategy design and value development.",
        "Resolve: tailored, future-proof and sustainable solutions to planning and development challenges.",
        "Solution: specialised Architecture, Engineering, Construction and Operations delivery as a collaboration platform.",
      ],
      links: [{ t: "See services", h: "services.html" }],
    },
    {
      id: "sectors",
      label: "Which sectors do you work in?",
      keywords: [
        "sector",
        "industry",
        "industries",
        "regional",
        "urban",
        "industrial",
        "institutional",
        "commercial",
        "residential",
        "mixed",
      ],
      answer: [
        "We work in Regional, Urban, Industrial, Institutional, Commercial, Residential and Mixed use projects.",
        "Regional work means large-scale interventions integrating transport, energy, water and urban planning to drive economic integration, connectivity and climate resilience.",
      ],
      links: [{ t: "See sectors", h: "services.html#sectors" }],
    },
    {
      id: "offices",
      label: "Where are your offices?",
      keywords: [
        "office",
        "location",
        "address",
        "where",
        "abuja",
        "port harcourt",
        "uk",
        "visit",
        "map",
        "based",
      ],
      answer: [
        "Abuja: 304 Midel Center, Plot 14 off Oladipo Diya Way, Sector Center D, Gudu District, Abuja 900110.",
        "Port Harcourt: Pyale Workhub, No 21 Bekwere Wosu Street, D-line, Diobu, Port Harcourt 500261.",
        "United Kingdom: EC2M 4QP.",
      ],
      links: [
        {
          t: "Abuja on map",
          h: "https://www.google.com/maps?q=8.995690,7.47689",
        },
        {
          t: "Port Harcourt on map",
          h: "https://www.google.com/maps?q=4.80030,7.00338",
        },
      ],
    },
    {
      id: "start",
      label: "How do I start a project?",
      keywords: [
        "start a project",
        "start",
        "brief",
        "begin",
        "new project",
        "get started",
        "hire",
        "quote",
        "proposal",
        "form",
        "enquir",
        "inquir",
        "work with you",
      ],
      answer: [
        "The easiest way is to send us a brief using the form on the Contact page: your name, email, company, project type and a short description. The team will reply with next steps.",
      ],
      links: [{ t: "Open the brief form", h: "contact.html" }],
    },
    {
      id: "contact",
      label: "How can I contact you?",
      keywords: [
        "contact",
        "call",
        "phone",
        "email",
        "whatsapp",
        "reach",
        "number",
        "speak",
        "talk",
        "mail",
      ],
      answer: [
        "Phone: +234 80 5721 3245, +234 90 9292 3495, or UK +44 77 7343 3468.",
        "Email: clientmanager@deckardtyler.com",
        "You can also message us on WhatsApp.",
      ],
      links: [
        { t: "Call", h: "tel:+2348057213245" },
        { t: "Email", h: "mailto:clientmanager@deckardtyler.com" },
        { t: "WhatsApp", h: WA },
      ],
    },
    {
      id: "certs",
      label: "Are you certified?",
      keywords: [
        "certif",
        "iso",
        "edge",
        "gbc",
        "green building",
        "pmp",
        "member",
        "accredit",
        "standard",
        "qualif",
      ],
      answer: [
        "Yes. We are ISO 9001 certified, and our certifications and memberships include EDGE Buildings, Green Building Council Nigeria, Project Management Professional (PMP) and the Association of Consulting Architects.",
      ],
      links: [{ t: "About us", h: "about.html" }],
    },
    {
      id: "projects",
      label: "What projects have you done?",
      keywords: [
        "project",
        "portfolio",
        "work",
        "built",
        "done",
        "city center",
        "solar",
        "centenary",
        "sapz",
        "agro",
        "pacm",
        "omrc",
        "rivoc",
        "example",
        "experience",
      ],
      answer: [
        "Selected projects include City Center (Abuja), 95 Rivoc Road (Port Harcourt), JBN Solar Roofs (Abuja), Centenary City FZE (Abuja), Enterprise Resort + Hub (Akwa Ibom State), the Oil & Gas Museum & Research Center (Bayelsa) and the People's Automotive Construction & Manufacturing City (Osun).",
        "We have also advised on AfDB/IsDB-funded Special Agro-Processing Zones (SAPZ).",
      ],
      links: [{ t: "See projects", h: "projects.html" }],
    },
    {
      id: "leader",
      label: "Who leads the firm?",
      keywords: [
        "who leads",
        "leader",
        "director",
        "ninah",
        "briggs",
        "ceo",
        "head",
        "founder",
        "owner",
        "management",
        "team",
      ],
      answer: [
        "Deckardtyler is led by Ninah Nimi Briggs, Architect and Director.",
      ],
      links: [{ t: "About us", h: "about.html" }],
    },
    {
      id: "pricing",
      label: null,
      keywords: [
        "price",
        "cost",
        "fee",
        "fees",
        "charge",
        "how much",
        "budget",
        "timeline",
        "how long",
        "duration",
        "available",
        "availability",
        "rate",
      ],
      answer: [
        "Costs and timelines depend on the project, so I can't give figures here. Send us a brief and the team will come back to you directly.",
      ],
      links: [
        { t: "Send a brief", h: "contact.html" },
        { t: "WhatsApp", h: WA },
      ],
    },
  ];
  const GREET = {
    answer: [
      "Hello! I can answer questions about Deckardtyler. Pick a topic below or type your question.",
    ],
  };
  const FALLBACK = {
    answer: [
      "I don't have that information here. The team can help you directly:",
    ],
    links: [
      { t: "Contact page", h: "contact.html" },
      { t: "Call", h: "tel:+2348057213245" },
      { t: "Email", h: "mailto:clientmanager@deckardtyler.com" },
      { t: "WhatsApp", h: WA },
    ],
  };

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  };

  // Build UI
  const launcher = el("button", "cb-l", "Ask us");
  launcher.type = "button";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "cb-panel");
  const panel = el("div", "cb-p");
  panel.id = "cb-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Deckardtyler assistant");
  panel.hidden = true;
  const head = el("div", "cb-h");
  const title = el("strong", "", "Deckardtyler assistant");
  const close = el("button", "cb-x", "×");
  close.type = "button";
  close.setAttribute("aria-label", "Close chat");
  head.append(title, close);
  const msgs = el("div", "cb-m");
  msgs.setAttribute("role", "log");
  msgs.setAttribute("aria-live", "polite");
  const chips = el("div", "cb-c");
  const form = el("form", "cb-f");
  const input = el("input");
  input.type = "text";
  input.placeholder = "Type your question";
  input.setAttribute("aria-label", "Your question");
  input.maxLength = 200;
  const send = el("button", "cb-s", "Send");
  send.type = "submit";
  form.append(input, send);
  const note = el(
    "p",
    "cb-n",
    "Automated answers from our website information.",
  );
  panel.append(head, msgs, chips, form, note);
  document.body.append(launcher, panel);

  function addMsg(who, paras, links) {
    const b = el("div", "cb-b " + who);
    paras.forEach((p) => b.append(el("p", "", p)));
    if (links && links.length) {
      const l = el("div", "cb-lk");
      links.forEach((k) => {
        const a = el("a", "", k.t);
        a.href = k.h;
        if (/^https?:/.test(k.h)) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        l.append(a);
      });
      b.append(l);
    }
    msgs.append(b);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function showChips(excludeId) {
    chips.textContent = "";
    FAQ.filter((f) => f.label && f.id !== excludeId)
      .slice(0, 6)
      .forEach((f) => {
        const c = el("button", "cb-chip", f.label);
        c.type = "button";
        c.onclick = () => ask(f.label, f);
        chips.append(c);
      });
  }
  function match(q) {
    const t =
      " " +
      q
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim() +
      " ";
    if (/^ (hi|hello|hey|good (morning|afternoon|evening)) $/.test(t))
      return GREET;
    let best = null,
      top = 0;
    FAQ.forEach((f) => {
      let s = 0;
      f.keywords.forEach((k) => {
        if (t.includes(k)) s += k.length;
      });
      if (s > top) {
        top = s;
        best = f;
      }
    });
    return best || FALLBACK;
  }
  function ask(text, entry) {
    addMsg("me", [text]);
    chips.textContent = "";
    const r = entry || match(text);
    const typing = el("div", "cb-b bot", "…");
    typing.setAttribute("aria-hidden", "true");
    msgs.append(typing);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(
      () => {
        typing.remove();
        addMsg("bot", r.answer, r.links);
        showChips(r.id);
      },
      reduce ? 0 : 500,
    );
  }
  function open() {
    panel.hidden = false;
    panel.classList.add("open");
    launcher.setAttribute("aria-expanded", "true");
    if (!msgs.children.length) {
      addMsg("bot", GREET.answer);
      showChips();
    }
    input.focus();
  }
  function shut() {
    panel.hidden = true;
    panel.classList.remove("open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }
  launcher.onclick = () => (panel.hidden ? open() : shut());
  close.onclick = shut;
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") shut();
  });
  form.onsubmit = (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (v) {
      input.value = "";
      ask(v);
    }
  };
})();
