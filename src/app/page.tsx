import Link from "next/link";
import { ContactForm } from "@/components/contact-form";

const heroHighlights = [
  {
    title: "Delivery end-to-end",
    description:
      "Dal concept al rilascio continuo affiancando team e stakeholder.",
  },
  {
    title: "Stack adattivo",
    description:
      "Angular e .NET per ecosistemi enterprise, Vue e Laravel per prodotto veloce.",
  },
  {
    title: "Approccio guidato dai dati",
    description:
      "Esperienze curate con metriche chiare e feedback ciclici.",
  },
];

const stats = [
  {
    label: "Esperienza",
    value: "2+ anni",
    detail: "Bootcamp intensivo Boolean e progettazione enterprise in Altesia.",
    accent: "from-teal-500 via-emerald-400 to-sky-400",
  },
  {
    label: "Specs",
    value: "Full stack",
    detail: "UI moderne, API robuste e pipeline Azure in sincronia.",
    accent: "from-indigo-500 via-sky-500 to-teal-400",
  },
  {
    label: "Mindset",
    value: "Product first",
    detail: "Focus su impatto misurabile e time to value ridotto.",
    accent: "from-rose-500 via-purple-500 to-indigo-500",
  },
];

const focusAreas = [
  "Modernizzazione di interfacce legacy con Angular",
  "Servizi .NET scalabili integrati con database relazionali",
  "Workflow assistiti da AI per ridurre operazioni ripetitive",
];

const skillMatrix = [
  {
    category: "Frontend",
    pitch:
      "Interfacce coerenti e accessibili con componenti modulari e design system evolutivi.",
    stack: ["Angular", "Vue", "Next.js", "Tailwind CSS", "Storybook"],
  },
  {
    category: "Backend",
    pitch:
      "Servizi affidabili con attenzione a performance, sicurezza e monitoraggio continuo.",
    stack: [".NET", "Laravel", "Node.js", "REST", "CQRS"],
  },
  {
    category: "Data & DevOps",
    pitch:
      "Database relazionali strutturati e pipeline automatizzate per rilasci sereni.",
    stack: ["MySQL", "SQL Server", "Azure DevOps", "Docker", "CI/CD"],
  },
];

const experiences = [
  {
    role: "Software Developer",
    company: "Altesia",
    period: "Tempo indeterminato | 2024 - oggi",
    summary:
      "Sviluppo soluzioni enterprise sull ecosistema Microsoft, coordinando frontend Angular e servizi .NET.",
    contributions: [
      "Ottimizzazione di componenti Angular riusabili con miglioramento delle performance percepite.",
      "Introduzione di pipeline CI/CD su Azure e automazioni di quality gate condivise con il team.",
    ],
  },
  {
    role: "Full Stack Trainee",
    company: "Boolean",
    period: "Bootcamp intensivo | 2023 - 2024",
    summary:
      "Percorso full time con progetti completi sviluppati in coppia e revisioni giornaliere.",
    contributions: [
      "Applicazioni end-to-end con Vue, Laravel e MySQL curate da UX a deploy.",
      "Allenamento su metodologie Agile e collaborazione su Git in scenari reali.",
    ],
  },
];

const projects = [
  {
    name: "Calendario Intelligente",
    description:
      "Agenda avanzata con assistente AI in grado di aggiungere, modificare e cancellare appuntamenti attraverso richieste naturali.",
    impact:
      "Riduzione drastica dei conflitti di pianificazione grazie a controlli smart e suggerimenti pro-attivi.",
    stack: ["Vue", "Node.js", "LangChain", "Tailwind", "Supabase"],
  },
  {
    name: "Portale Gestionale Laravel",
    description:
      "Dashboard multi-ruolo per monitoraggio ordini, reportistica personalizzata e workflow approvativi.",
    impact:
      "Processi decisionali piu veloci grazie ad automazioni e viste focalizzate per reparto.",
    stack: ["Laravel", "MySQL", "Vue", "Redis", "Inertia"],
  },
];

const process = [
  {
    step: "Discovery mirata",
    detail:
      "Raccolta requisiti, definizione indicatori e bozza di roadmap con prototipi rapidi.",
  },
  {
    step: "Build iterativa",
    detail:
      "Sviluppo modulare con feedback frequenti, test automatici e attenzione all accessibilita.",
  },
  {
    step: "Release misurabile",
    detail:
      "Rilascio controllato, raccolta metriche e ottimizzazione continua basata sui dati.",
  },
];

const surfaces = {
  shell:
    "relative overflow-hidden rounded-[40px] border border-white/15 bg-gradient-to-br from-[#0f172a]/90 via-[#0b1120]/85 to-[#121d35]/80 backdrop-blur-xl text-slate-100 shadow-[0_50px_160px_-80px_rgba(14,165,233,0.55)]",
  card:
    "relative overflow-hidden rounded-[28px] border border-white/12 bg-slate-900/70 shadow-[0_25px_70px_-45px_rgba(14,165,233,0.45)] transition duration-300",
  subCard:
    "relative overflow-hidden rounded-[24px] border border-white/10 bg-slate-900/60 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.07)]",
};

export default function Home() {
  return (
    <div className="relative isolate min-h-screen">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-[-200px] h-[480px] bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.35),_transparent_65%)] blur-3xl" />
        <div className="absolute right-[-120px] top-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(79,70,229,0.45),_transparent_70%)] blur-3xl" />
        <div className="absolute left-[-160px] bottom-[-80px] h-96 w-96 rounded-full bg-[radial-gradient(circle,_rgba(15,118,110,0.45),_transparent_70%)] blur-3xl" />
      </div>

      <header className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 pb-6 pt-8 text-slate-100 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10 lg:pt-10">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.4em] text-slate-300 sm:text-xs">
            Edoardo B.
          </p>
          <h1 className="text-[1.6rem] font-semibold text-white drop-shadow-sm sm:text-3xl">
            Full Stack Developer
          </h1>
        </div>
        <nav className="flex gap-3 overflow-x-auto whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.35em] text-slate-200 scrollbar-thin sm:flex-wrap sm:justify-end sm:text-xs sm:tracking-[0.3em] md:text-sm md:tracking-[0.2em] md:overflow-visible">
          <Link
            href="#profilo"
            className="transition hover:text-white hover:drop-shadow-sm"
          >
            Profilo
          </Link>
          <Link
            href="#skills"
            className="transition hover:text-white hover:drop-shadow-sm"
          >
            Competenze
          </Link>
          <Link
            href="#esperienze"
            className="transition hover:text-white hover:drop-shadow-sm"
          >
            Esperienze
          </Link>
          <Link
            href="#processo"
            className="transition hover:text-white hover:drop-shadow-sm"
          >
            Metodo
          </Link>
          <Link
            href="#progetti"
            className="transition hover:text-white hover:drop-shadow-sm"
          >
            Progetti
          </Link>
          <Link
            href="#contatti"
            className="transition hover:text-white hover:drop-shadow-sm"
          >
            Contatti
          </Link>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 pb-20 sm:gap-24 sm:px-8 sm:pb-24 lg:gap-28 lg:px-10">
        <section
          id="profilo"
          className={`${surfaces.shell} px-8 py-14 sm:px-14`}
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(29,78,216,0.25),_transparent_70%)]" />
          <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[conic-gradient(from_100deg,_rgba(45,212,191,0.35),_transparent_65%)] blur-3xl" />
          <div className="relative grid gap-12 text-slate-100 lg:grid-cols-[1.65fr_1fr] lg:gap-14">
            <div className="space-y-8 sm:space-y-10">
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-teal-200 shadow-[0_10px_30px_-20px_rgba(20,184,166,0.9)] sm:text-xs">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-teal-400 to-sky-400" />
                  Disponibile
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-200 sm:text-xs">
                  Calendario AI incluso
                </span>
              </div>

              <div className="space-y-4 sm:space-y-5">
                <h2 className="text-3xl font-semibold leading-tight text-white drop-shadow sm:text-4xl lg:text-5xl">
                  Costruisco prodotti digitali distintivi con basi solide e
                  una user experience memorabile.
                </h2>
                <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
                  Ho iniziato con il bootcamp Boolean e oggi porto il mio
                  contributo nell ecosistema Microsoft di Altesia. Mi piace
                  guidare feature complesse tenendo insieme visione, codice e
                  metriche.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div
                    key={item.title}
                    className={`${surfaces.subCard} group grid gap-2 rounded-[24px] bg-slate-900/70 p-4 text-sm text-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-slate-900/80 hover:text-slate-100 sm:p-5`}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.25),_transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-teal-200 sm:text-xs">
                      Insight
                    </span>
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`${surfaces.card} group flex min-h-[180px] flex-col justify-between bg-slate-900/75 p-5 sm:min-h-[210px] sm:p-6 lg:p-7`}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative flex items-center justify-between">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${stat.accent} text-[11px] font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-black/20 sm:h-10 sm:w-10`}
                        aria-hidden
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.32em] text-slate-200 sm:text-[11px]">
                        {stat.label}
                      </span>
                    </div>
                    <p className="relative mt-5 text-2xl font-semibold text-white sm:mt-6 sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="relative mt-2 text-xs text-slate-300 sm:mt-3 sm:text-sm">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="#contatti"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 via-sky-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:brightness-110 sm:w-auto sm:px-6"
                >
                  Parliamo del prossimo sprint
                  <span aria-hidden className="text-base">
                    &rarr;
                  </span>
                </Link>
                <Link
                  href="#progetti"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-teal-300/40 hover:text-white sm:w-auto sm:px-6"
                >
                  Esplora i progetti
                </Link>
              </div>
            </div>

            <aside className="relative mt-8 lg:mt-0">
              <div className="absolute -top-14 right-[-32px] hidden h-36 w-36 rounded-3xl bg-[radial-gradient(circle,_rgba(56,189,248,0.35),_transparent_70%)] blur-2xl sm:right-[-52px] sm:block" />
              <div
                className={`${surfaces.card} group h-full rounded-[32px] border-white/15 bg-slate-900/80 p-6 text-slate-100 shadow-[0_30px_90px_-60px_rgba(79,70,229,0.55)] sm:p-8`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.22),_transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative space-y-5 sm:space-y-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.35em] text-teal-200 sm:text-xs">
                      Focus attuale
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">
                      Mondi enterprise piu umani, grazie al design sistemico.
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-200/90 sm:space-y-4">
                    {focusAreas.map((focus) => (
                      <li
                        key={focus}
                        className={`${surfaces.subCard} flex items-start gap-3 rounded-2xl border-white/5 bg-white/5 p-4 text-slate-300`}
                      >
                        <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none items-center justify-center rounded-full bg-gradient-to-b from-teal-400 to-sky-400" />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={`${surfaces.subCard} border-white/10 bg-white/5 p-4 text-xs text-slate-300`}>
                    <p className="font-semibold text-white">
                      Prossima sperimentazione
                    </p>
                    <p className="mt-2">
                      Integrare copiloti AI direttamente nei flussi .NET per
                      suggerire azioni e compilazioni contestuali agli utenti.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="skills" className="space-y-10 text-slate-100 sm:space-y-12">
          <div className="flex flex-col gap-3 sm:gap-4">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-300 sm:text-sm sm:tracking-[0.4em]">
              Competenze
            </p>
            <h2 className="text-2xl font-semibold text-white drop-shadow sm:text-3xl lg:text-4xl">
              Tecnologia al servizio di obiettivi chiari e persone reali.
            </h2>
            <p className="max-w-3xl text-base text-slate-300 sm:text-lg">
              Unisco strumenti moderni a processi condivisi: componenti
              documentati, API stabili, automazioni che rendono i team piu
              liberi di innovare.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillMatrix.map((skill) => (
              <article
                key={skill.category}
                className={`${surfaces.card} group rounded-[32px] border-white/15 bg-slate-900/75 p-6 text-slate-100 sm:p-7 lg:p-8`}
              >
                <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                    {skill.category}
                  </h3>
                  <span className="inline-flex items-center justify-center rounded-full border border-teal-300/40 bg-teal-500/20 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-teal-200 sm:text-xs sm:tracking-[0.3em]">
                    Core
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-300">{skill.pitch}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {skill.stack.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 transition group-hover:border-teal-300/40 group-hover:text-white"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="esperienze" className="space-y-12 text-slate-100">
          <div className="flex flex-col gap-4">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-300">
              Esperienze
            </p>
            <h2 className="text-3xl font-semibold text-white drop-shadow sm:text-4xl">
              Un percorso che mescola formazione intensiva e delivery
              enterprise.
            </h2>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-[2px] rounded-md -translate-x-1/2 bg-gradient-to-b from-teal-400 via-sky-400 to-indigo-500 md:block" />
            <ol className="grid gap-12 sm:gap-16">
              {experiences.map((experience, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <li
                    key={experience.company}
                    className="relative md:grid md:grid-cols-[1fr_auto_1fr] md:items-stretch md:gap-12"
                  >
                    <div
                      className={`${
                        isLeft
                          ? "md:col-start-1 md:justify-self-end"
                          : "md:col-start-3 md:justify-self-start"
                      }`}
                    >
                      <article
                        className={`${surfaces.card} group w-full rounded-[32px] border-white/15 bg-slate-900/80 p-5 text-slate-100 transition duration-300 hover:-translate-y-1 sm:p-6 md:max-w-xl`}
                      >
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
                          <span className="text-teal-200">{experience.period}</span>
                          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] tracking-[0.35em] text-slate-200">
                            {experience.company}
                          </span>
                        </div>
                        <h3 className="mt-4 text-xl font-semibold text-white">
                          {experience.role}
                        </h3>
                        <p className="mt-3 text-sm text-slate-300">
                          {experience.summary}
                        </p>
                        <ul className="mt-6 grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
                          {experience.contributions.map((contribution) => (
                            <li
                              key={contribution}
                              className={`${surfaces.subCard} flex h-full items-start gap-3 rounded-[20px] border-white/10 bg-white/5 p-4`}
                            >
                              <span className="mt-1 inline-flex h-2 w-2 flex-none rounded-full bg-gradient-to-r from-teal-400 to-sky-400" />
                              <span>{contribution}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </div>
                    {/* <div className="relative hidden md:col-start-2 md:flex md:h-full md:flex-col md:items-center">
                      <span className="block h-full w-px bg-white/10" />
                      <span className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-white/40 bg-gradient-to-b from-teal-400 to-sky-500 shadow-[0_0_20px_rgba(56,189,248,0.35)]" />
                    </div> */}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section
          id="processo"
          className={`${surfaces.shell} rounded-[36px] border-white/15 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-900/80 p-8 sm:p-10`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-teal-200 sm:tracking-[0.4em]">
                Metodo
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                Un processo trasparente che crea valore reale.
              </h2>
            </div>
            <Link
              href="#contatti"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/20 sm:px-6"
            >
              Organizza una call
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 md:grid-cols-3">
            {process.map((stage, index) => (
              <div
                key={stage.step}
                className={`${surfaces.subCard} group border-white/10 bg-white/5 p-5 text-slate-100 transition duration-300 hover:-translate-y-1 sm:p-6`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.4em] text-teal-200">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {stage.step}
                  </h3>
                  <p className="mt-3 text-sm text-slate-200/80">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="progetti" className="space-y-10 text-slate-100 sm:space-y-12">
          <div className="flex flex-col gap-3 sm:gap-4">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-300 sm:text-sm sm:tracking-[0.4em]">
              Progetti
            </p>
            <h2 className="text-2xl font-semibold text-white drop-shadow sm:text-3xl lg:text-4xl">
              Esperienze costruite con curiosita tecnica e attenzione al
              business.
            </h2>
            <p className="max-w-3xl text-base text-slate-300 sm:text-lg">
              Ogni progetto e un laboratorio dove porto nuove idee,
              automatismi intelligenti e attenzione ai dettagli.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 md:gap-6">
            {projects.map((project) => (
              <article
                key={project.name}
                className={`${surfaces.card} group rounded-[32px] border-white/15 bg-slate-900/75 p-6 text-slate-100 transition duration-300 hover:-translate-y-1 sm:p-7`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.2),_transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    {project.name}
                  </h3>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-200 sm:text-xs">
                    Highlight
                  </span>
                </div>
                <p className="relative mt-3 text-sm text-slate-300 sm:mt-4">
                  {project.description}
                </p>
                <p className="relative mt-3 text-sm font-medium text-teal-200 sm:mt-4">
                  Impatto: {project.impact}
                </p>
                <div className="relative mt-5 flex flex-wrap gap-2 sm:mt-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contatti"
          className={`${surfaces.shell} grid gap-8 rounded-[36px] border-white/15 p-7 sm:grid-cols-[1.1fr_1fr] sm:gap-10 sm:p-10`}
        >
          <div className="space-y-5 text-slate-100 sm:space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-teal-200 sm:text-sm sm:tracking-[0.4em]">
              Contatti
            </p>
            <h2 className="text-2xl font-semibold text-white drop-shadow sm:text-4xl">
              Disegniamo insieme la prossima iterazione del tuo prodotto.
            </h2>
            <p className="text-base text-slate-300 sm:text-lg">
              Se hai una roadmap da definire, un prototipo da costruire o un
              ecosistema Microsoft da potenziare, scrivimi. Parliamo di come
              posso aiutarti ad accelerare.
            </p>
            <div className="space-y-3 text-sm text-slate-300">
              <p>
                Preferisci partire con una mail diretta?{" "}
                <Link
                  href="mailto:edoardo.dev@example.com"
                  className="font-semibold text-teal-200 underline-offset-4 hover:text-teal-100 hover:underline"
                >
                  edoardo.dev@example.com
                </Link>
              </p>
              <p className="text-xs text-slate-400">
                Questo form invia i dati a un endpoint mock: lascia il tuo
                messaggio e ti rispondero personalmente entro 24 ore.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.3),_transparent_70%)] blur-3xl" />
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-5 pb-10 pt-8 text-sm text-slate-300 sm:px-8 sm:pb-12 sm:pt-10 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p>
            &copy; {new Date().getFullYear()} Edoardo B. Codice, strategia e
            persone al centro.
          </p>
          <div className="flex gap-4">
            <Link href="#profilo" className="hover:text-teal-600">
              Profilo
            </Link>
            <Link href="#processo" className="hover:text-teal-600">
              Metodo
            </Link>
            <Link href="#progetti" className="hover:text-teal-600">
              Progetti
            </Link>
            <Link href="#contatti" className="hover:text-teal-600">
              Contatti
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
