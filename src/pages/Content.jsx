const caseStudies = [
  {
    title: 'AI Hospital Inventory Manager',
    type: 'Academic Project',
    description:
      'Automated tracking system leveraging machine learning and dashboards to predict stock shortages for hospital equipment.',
    metrics: '2 years in progress',
  },
  {
    title: 'Educational Web Platform',
    type: 'Full-Stack Build',
    description:
      'React + Laravel platform helping students access courses, assignments, and collaborative tools in real time.',
    metrics: '500+ student users',
  },
  {
    title: 'Smart Menu Mobile App',
    type: 'Mobile Application',
    description:
      'Menu scanning and recommendation experience developed with Flutter; integrates Firebase for live updates.',
    metrics: '3 month release',
  },
  {
    title: 'Smart Generate School',
    type: 'Automation Tool',
    description:
      'Workflow that generates school schedules, class resources, and notifications automatically for administrators.',
    metrics: 'Reduced planning time 60%',
  },
  {
    title: 'Smart Maps',
    type: 'Geo Intelligence',
    description:
      'Interactive mapping app built with LeafletJS for navigating university campuses and city wayfinding.',
    metrics: 'Real-time map layers',
  },
]

const contentStreams = [
  {
    title: '2024 · Web Dev Start-up',
    description:
      'Two-month internship building responsive interfaces, integrating APIs, and collaborating on deployment cycles.',
  },
  {
    title: '2023 · Freelancer',
    description:
      'Three-month remote contract delivering bespoke websites for local clients in Tlemcen.',
  },
  {
    title: 'University Research',
    description:
      'Coursework on AI, mathematics, and software engineering underpinning every deliverable.',
  },
]

const cardClasses =
  'rounded-2xl border border-black/10 bg-white/80 p-5 shadow-border backdrop-blur animate-card'

export default function Content() {
  return (
    <section className="space-y-10 text-ink animate-page">
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-ink/60">
          Content System
        </p>
        <h1 className="font-display text-4xl text-ink">Stories with rigor.</h1>
        <p className="max-w-2xl text-lg text-ink/80">
          Every artifact blends research, technical depth, and sharp narrative
          structure. Highlights below track how AI, product, and content meet.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <article key={study.title} className={`${cardClasses} flex flex-col`}>
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.35em] text-ink/50">
              <span>{study.type}</span>
              <span>↗</span>
            </div>
            <h2 className="mt-4 font-display text-2xl text-ink">{study.title}</h2>
            <p className="mt-2 flex-1 text-sm text-ink/70">{study.description}</p>
            <p className="mt-5 inline-flex rounded-full border border-black/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.3em] text-ink/60">
              {study.metrics}
            </p>
          </article>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {contentStreams.map((stream) => (
          <article key={stream.title} className={cardClasses}>
            <p className="text-xs font-mono uppercase tracking-[0.35em] text-ink/50">
              Program
            </p>
            <h3 className="mt-3 font-display text-xl text-ink">{stream.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{stream.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

