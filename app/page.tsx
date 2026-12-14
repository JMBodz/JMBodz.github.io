import Image from "next/image";

type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  context: string;
  featured?: { project: string; outcome: string; detail: string };
  highlights: string[];
  tags: string[];
  links?: { label: string; href: string }[];
};

const experience: Experience[] = [
  {
    id: "nlite-sports",
    role: "Senior Software Engineer",
    company: "N-LITE Sports",
    period: "Dec 2021 – Nov 2026",
    context: "Helped take a sports analytics platform from initial architecture to production and coordinated feature delivery.",
    featured: {
      project: "Subscription billing and AI player reports",
      outcome: "15 sports organizations",
      detail: "used the Stripe seat-based subscription billing I implemented, including academies, professional clubs, and amateur clubs.",
    },
    highlights: [
      "Built AI-powered player performance reports for single and multiple assessment events with DigitalOcean Agent Platform.",
      "Added organization-wide controls for generating and regenerating reports, development plan validation, and optional human-review flags.",
      "Built recurring practice scheduling and multi-sport support for clubs and teams.",
    ],
    tags: ["Next.js", "NestJS", "MongoDB", "Stripe", "DigitalOcean Agent Platform"],
    links: [
      { label: "N-LITE public website", href: "https://nlitesports.com/" },
      { label: "N-LITE enterprise platform", href: "https://enterprise.n-lite.us/" },
    ],
  },
  {
    id: "assembled-systems",
    role: "Senior Full-Stack Developer",
    company: "Assembled Systems",
    period: "Dec 2025 – Sep 2026",
    context: "Led architecture and full-stack development of a multi-tenant platform for reviewing and coaching customer support agents.",
    featured: {
      project: "Customer support quality assurance",
      outcome: "50 files per batch",
      detail: "could be analyzed through the Redis-backed BullMQ queue I built, which also handled individual files.",
    },
    highlights: [
      "Integrated AssemblyAI into a FastAPI service to transcribe and analyze recordings from Zendesk, Gorgias, and Intercom. Built transcript parsing and redaction.",
      "Delivered exportable QA reports with configurable weighted scores and prioritized coaching recommendations.",
      "Automated tenant subdomain provisioning and welcome emails for an AI mentor platform. Refined Jira tickets with product owners and project managers and clarified requirements through client demos.",
    ],
    tags: ["TypeScript", "Next.js", "NestJS", "MongoDB", "FastAPI", "AssemblyAI", "Redis", "BullMQ"],
  },
  {
    id: "icti",
    role: "Backend Engineer",
    company: "ICTI",
    period: "Dec 2025 – Feb 2026",
    context: "Asset tokenization on the Internet Computer.",
    highlights: [
      "Evaluated existing tokenization and ledger code and implemented initial asset tokenization in Rust on Internet Computer (ICP) canisters.",
      "Added CI smoke tests for canisters and ledgers, monitored staging cycle balances and consumption, and automated top-ups.",
    ],
    tags: ["Rust", "ICP", "CI/CD"],
  },
  {
    id: "trade-imperial",
    role: "DevOps Engineer",
    company: "Trade Imperial",
    period: "Jul 2025 – Aug 2025",
    context: "Deployment and integrations for a trading application.",
    highlights: [
      "Deployed the application to DigitalOcean and automated releases with CI/CD.",
      "Integrated Twilio notifications and real-time market data webhooks.",
    ],
    tags: ["DigitalOcean", "PostgreSQL", "Twilio"],
  },
  {
    id: "rapidsignal-electronics",
    role: "Software Engineer",
    company: "RapidSignal Electronics",
    period: "May 2021 – Dec 2022",
    context: "Enterprise systems for batching plants and manufacturing management.",
    highlights: [
      "Built batching plant software with ASP.NET Core, Blazor, Microsoft Dynamics, and SQL Server.",
      "Contributed to a point-of-sale system for a donut shop built with ERPNext and Vue.js.",
    ],
    tags: ["ASP.NET Core", "Blazor", "Microsoft Dynamics", "SQL Server", "ERPNext", "Vue.js"],
  },
];

const businessOutcomes = [
  {
    title: "Faster product delivery",
    description: "Launch a focused first version of your product and start learning from real customers sooner.",
    iconPath: "M13 3 4 14h7l-1 7 10-12h-7l1-6Z",
  },
  {
    title: "Operational efficiency",
    description: "Spend less time on repetitive tasks by automating workflows and connecting your business systems.",
    iconPath: "M4 7h9m-3-3 3 3-3 3M20 17h-9m3-3-3 3 3 3M4 12v5h3M20 12V7h-3",
  },
  {
    title: "Business growth",
    description: "Create new revenue opportunities with digital products, subscriptions, and payment integrations.",
    iconPath: "M3 17l6-6 4 4 8-9m-6 0h6v6",
  },
  {
    title: "Cost optimization",
    description: "Keep development, hosting, and maintenance costs in balance with practical technology choices.",
    iconPath: "M3 7h18v13H3zM3 7l14-4v4m0 6h4v3h-4z",
  },
  {
    title: "Intelligent automation",
    description: "Turn business data into useful reports, insights, and recommendations with practical AI.",
    iconPath: "M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z",
  },
  {
    title: "Long-term scalability",
    description: "Build on software that can evolve as your customer base and business needs grow.",
    iconPath: "M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  },
  {
    title: "Reduced technical risk",
    description: "Reduce avoidable rework and complexity through thoughtful architecture and engineering practices.",
    iconPath: "M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6l-8-3Zm-4 9 3 3 5-6",
  },
  {
    title: "End-to-end ownership",
    description: "Have a dependable technical partner from planning and development through deployment.",
    iconPath: "M3 12h5l3 3 4-4 6 6M3 12l3-6 5 1 3-2 7 5v7M3 12v5l4 2m4-4 4 4 2-2",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Analyze business and startup ideas, understand client needs, and turn them into clear goals and requirements.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Manage scope and delivery, design the system architecture, and plan a practical MVP.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Build the MVP through full-stack engineering: interfaces, APIs, data, and integrations.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Deploy, improve, and scale the product into reliable production software.",
  },
];

const technologyGroups = [
  {
    title: "Frontend",
    tools: [
      { name: "TypeScript", icon: "typescript.svg" },
      { name: "React", icon: "react.svg" },
      { name: "Next.js", icon: "nextjs.svg" },
      { name: "Vite", icon: "vite.svg" },
      { name: "Blazor", icon: "blazor.svg" },
    ],
  },
  {
    title: "Backend & APIs",
    tools: [
      { name: "Node.js", icon: "nodejs.svg" },
      { name: "NestJS", icon: "nestjs.svg" },
      { name: "BullMQ", icon: "bullmq.png" },
      { name: "C#", icon: "csharp.svg" },
      { name: ".NET", icon: "dotnet.svg" },
      { name: "ASP.NET Core", icon: "dotnet.svg" },
      { name: "Python", icon: "python.svg" },
      { name: "FastAPI", icon: "fastapi.svg" },
    ],
  },
  {
    title: "Data & enterprise",
    tools: [
      { name: "PostgreSQL", icon: "postgresql.svg" },
      { name: "MongoDB", icon: "mongodb.svg" },
      { name: "Redis", icon: "redis.png" },
      { name: "SQL Server", icon: "sqlserver.svg" },
      { name: "Dynamics 365 Business Central", icon: "dynamics-business-central.svg" },
      { name: "HighLevel (GoHighLevel)", icon: "highlevel.svg" },
    ],
  },
  {
    title: "AI integrations",
    tools: [
      { name: "OpenAI API", icon: "openai.svg" },
      { name: "Gemini", icon: "googlegemini.svg" },
      { name: "AssemblyAI", icon: "assemblyai.svg" },
      { name: "Retell AI", icon: "retell.svg" },
      { name: "DigitalOcean Agent Platform", icon: "digitalocean.svg" },
    ],
  },
  {
    title: "Cloud platforms",
    tools: [
      { name: "Vercel", icon: "vercel.svg" },
      { name: "Render", icon: "render.svg" },
      { name: "DigitalOcean", icon: "digitalocean.svg" },
      { name: "Google Cloud", icon: "googlecloud.svg" },
      { name: "Azure", icon: "azure.svg" },
    ],
  },
  {
    title: "Deployment & CI/CD",
    tools: [
      { name: "Docker", icon: "docker.svg" },
      { name: "Docker Hub", icon: "docker.svg" },
      { name: "GitHub", icon: "github.svg" },
      { name: "GitHub Actions", icon: "githubactions.svg" },
    ],
  },
  {
    title: "Blockchain",
    tools: [
      { name: "Rust", icon: "rust.svg" },
      { name: "Internet Computer (ICP)", icon: "internet-computer.svg" },
      { name: "DFX (Internet Computer CLI)", icon: "internet-computer.svg" },
    ],
  },
  {
    title: "Development assistants",
    tools: [
      { name: "Codex", icon: "codex.png" },
      { name: "Claude Code", icon: "claude.svg" },
    ],
  },
  {
    title: "Testing",
    tools: [
      { name: "Playwright", icon: "playwright.svg" },
      { name: "Cypress", icon: "cypress.svg" },
      { name: "Jest", icon: "jest.svg" },
    ],
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="John Mark Bodegas, back to top">
            JMB<span className="wordmark-dot">.</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Experience</a>
            <a href="#approach">Approach</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero shell" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">John Mark Bodegas</h1>
            <p className="hero-role">Senior Full-Stack Engineer</p>
            <p className="hero-description">
              I help founders and engineering teams take TypeScript SaaS products from architecture to production.
              I bring 5+ years of experience building billing systems, AI workflows, and enterprise software.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#selected-work">
                See selected work
              </a>
              <a className="text-link" href="mailto:johnmarkbodegas041095@gmail.com" data-umami-event="contact_email" data-umami-event-placement="hero">
                Get in touch
              </a>
            </div>
          </div>
          <div className="hero-panel">
            <Image
              className="panel-photo"
              src="/JMB.webp"
              alt="John Mark Bodegas"
              fill
              sizes="(max-width: 620px) 144px, 320px"
              priority
            />
          </div>
        </section>

        <section className="outcomes-section shell" id="outcomes" aria-labelledby="outcomes-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">The value I bring</p>
              <h2 id="outcomes-title">What you can expect when working with me.</h2>
            </div>
          </div>
          <p className="outcomes-intro">
            I turn business challenges into practical software solutions that improve efficiency, enable growth, and create long-term value.
          </p>
          <div className="outcomes-grid">
            {businessOutcomes.map((item) => (
              <article className="outcome-card" key={item.title}>
                <span className="outcome-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                    <path d={item.iconPath} />
                  </svg>
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="outcomes-actions">
            <a className="button button-primary" href="#contact">Discuss your business goals <span aria-hidden="true">→</span></a>
            <a className="text-link" href="#selected-work">See the results in practice <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="selected-work" id="selected-work" aria-labelledby="selected-work-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="selected-work-title">Selected work</h2>
            </div>

            <article className="case-study" id="sports-analytics" aria-labelledby="sports-analytics-title">
              <div className="case-copy">
                <h3 id="sports-analytics-title">N-LITE Sports</h3>
                <p className="case-summary">Sports organizations needed to manage subscriptions by seat and turn player assessments into development plans.</p>
                <p>I implemented seat-based Stripe billing used by <strong>15 sports organizations</strong>, including academies and professional clubs.</p>
                <p>I built AI analysis for single or multiple assessment events. I made human review optional so organizations could choose which reports to flag for a second look.</p>
              </div>
              <div className="case-visual case-visual-report">
                <figure className="sample-report">
                  <figcaption className="sample-report-heading">
                    <strong>Participant Summary</strong>
                    <span>Excerpt from a generated report. Identifying details removed.</span>
                  </figcaption>
                  <p className="report-context">Soccer assessment</p>
                  <table className="report-scores">
                    <caption>Selected KPI Average Scores</caption>
                    <thead><tr><th scope="col">KPI</th><th scope="col">Score and rating</th></tr></thead>
                    <tbody>
                      <tr><th scope="row">Working as a team in defense</th><td>8.56/10 <span>Advanced</span></td></tr>
                      <tr><th scope="row">Reading the best passing option</th><td>3.76/10 <span>Needs Improvement</span></td></tr>
                    </tbody>
                  </table>
                  <div className="report-feedback">
                    <h4>Performance Analysis</h4>
                    <p>Team defending was the strongest result. The player coordinated well with teammates to press and close down space. Identifying the best passing option was a development priority.</p>
                    <h4>Individual Development Plan</h4>
                    <p>To improve passing decisions, use 3v2 or 4v3 transition drills to practice choosing a pass, dribble, or shot within two touches.</p>
                  </div>
                </figure>
              </div>
            </article>

            <article className="case-study" id="support-qa" aria-labelledby="support-qa-title">
              <div className="case-copy">
                <h3 id="support-qa-title">Assembled Systems</h3>
                <p className="case-summary">Support teams needed to review interactions from several platforms and turn evaluations into coaching feedback.</p>
                <p>I led the architecture and full-stack development. I built a Redis-backed BullMQ queue to process individual recordings or <strong>up to 50 files per batch</strong>.</p>
                <p>I integrated transcription and built transcript redaction, configurable weighted scoring, and exportable reports with coaching recommendations.</p>
              </div>
              <div className="case-visual case-visual-pipeline">
                <figure className="sample-report">
                  <figcaption className="sample-report-heading">
                    <strong>Quality Analytics</strong>
                    <span>Excerpt from a generated report. Identifying details removed.</span>
                  </figcaption>
                  <p className="report-context">Email support evaluation</p>
                  <p className="report-context">Reported overall score: <strong>75%</strong> · Passed (75% or higher)</p>
                  <table className="report-scores">
                    <caption>Selected Metric Scores</caption>
                    <thead><tr><th scope="col">Metric</th><th scope="col">Effective weight</th><th scope="col">Score</th></tr></thead>
                    <tbody>
                      <tr><th scope="row">Professionalism</th><td>20%</td><td>80%</td></tr>
                      <tr><th scope="row">Resolution Effectiveness</th><td>9%</td><td>0%</td></tr>
                      <tr><th scope="row">Hold Etiquette</th><td colSpan={2} className="score-not-applicable">Not applicable</td></tr>
                    </tbody>
                  </table>
                  <p className="report-scoring-note">The overall score uses the full evaluation. The report displays weights in whole percentages and redistributes weight from inapplicable criteria.</p>
                  <div className="report-feedback">
                    <h4>Resolution Effectiveness</h4>
                    <p>Resolution Effectiveness received 0% because the customer had already accepted the automated solution before the human agent took over.</p>
                    <h4>Coaching Priorities</h4>
                    <p>Review successful resolutions from peers to find ways to help the customer after an automated handoff.</p>
                  </div>
                </figure>
                <div className="qa-workflow">
                  <p id="qa-workflow-title">Audio recording workflow</p>
                  <ol className="qa-pipeline" aria-labelledby="qa-workflow-title">
                    <li>Import and queue</li>
                    <li>Transcribe and redact</li>
                    <li>Score and export</li>
                  </ol>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section shell" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Experience</h2>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" id={item.id} aria-labelledby={`${item.id}-title`} key={item.id}>
                <header className="experience-header">
                  <div>
                    <h3 id={`${item.id}-title`}>{item.company}</h3>
                    <p className="experience-role">{item.role}</p>
                  </div>
                  <p className="experience-period">{item.period}</p>
                </header>
                <div className="experience-main">
                  <p className="experience-context">{item.context}</p>
                  {item.featured && (
                    <div className="experience-feature">
                      <h4>{item.featured.project}</h4>
                      <p><strong>{item.featured.outcome}</strong> {item.featured.detail}</p>
                    </div>
                  )}
                  <ul className="experience-highlights">
                    {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <ul className="tag-list" aria-label={`Technologies used at ${item.company}`}>
                    {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {item.links && (
                    <div className="experience-links">
                      {item.links.map((link) => (
                        <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer" data-umami-event="visit_project" data-umami-event-project={link.label}>
                          {link.label} <span aria-hidden="true">↗</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="shell">
            <div className="section-heading approach-heading">
              <div>
                <p className="section-kicker">How I work</p>
                <h2 id="approach-title">From the first idea to production.</h2>
              </div>
            </div>
            <div className="capability-grid">
              {capabilities.map((item) => (
                <article className="capability-card" key={item.number}>
                  <span className="capability-number">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="tools-section shell" aria-labelledby="tools-title">
          <div className="section-heading tools-heading">
            <div>
              <p className="section-kicker">Tools and technologies</p>
              <h2 id="tools-title">The stack behind the work.</h2>
            </div>
            <p>Next.js, React, NestJS, Node.js, Python/FastAPI, TypeScript, and MongoDB/PostgreSQL,
              complemented by hands-on blockchain and DevOps experience.</p>
          </div>
          <div className="tool-groups">
            {technologyGroups.map((group) => (
              <div className="tool-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.tools.map((tool) => (
                    <li key={tool.name}>
                      <img src={`/tech/${tool.icon}`} width="28" height="28" alt="" aria-hidden="true" />
                      <span>{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section shell" id="contact" aria-labelledby="contact-title">
          <p className="section-kicker">Let's connect</p>
          <div className="contact-layout">
            <div>
              <h2 id="contact-title">Have something<br /><em>in mind?</em></h2>
              <p>Have a product idea or a senior engineering role in mind? I’d be glad to hear from you.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="https://wa.me/639103394419">Chat on WhatsApp</a>
              <a className="contact-link" href="mailto:johnmarkbodegas041095@gmail.com" data-umami-event="contact_email" data-umami-event-placement="contact">
                Email me <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>© {new Date().getFullYear()} John Mark Bodegas</p>
          <div className="footer-links">
            <a href="https://github.com/JMBodz" target="_blank" rel="noreferrer" data-umami-event="visit_github">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/john-mark-bodegas/" target="_blank" rel="noreferrer" data-umami-event="visit_linkedin">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="mailto:johnmarkbodegas041095@gmail.com" data-umami-event="contact_email" data-umami-event-placement="footer">Email <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
