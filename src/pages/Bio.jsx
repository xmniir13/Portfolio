const milestones = [
  {
    year: '2024',
    role: '4th Year Engineering · AI',
    details:
      'Computer Science program at Aboubek Belkaid University. Coursework spans machine learning, web engineering, and mobile computing.',
  },
  {
    year: '2024',
    role: 'Intern · Web Development Start-up',
    details:
      'Two-month internship in Tlemcen building product features, debugging, and collaborating with founders.',
  },
  {
    year: '2023',
    role: 'Freelancer · Web & Mobile',
    details:
      'Three-month stint delivering custom sites and prototypes for local clients.',
  },
  {
    year: '2022',
    role: 'Mathematics Baccalaureate',
    details: 'High distinction in mathematics, enabling entry into engineering cycle.',
  },
]

const stats = [
  { label: 'Years of Professional Experience', value: '2+' },
  { label: 'Internships & Freelance Projects', value: '3' },
  { label: 'Languages (AR/FR/EN)', value: 'Trilingual' },
]

const cardClasses =
  'rounded-2xl border border-black/10 bg-white/80 p-5 shadow-border backdrop-blur animate-card'

export default function Bio() {
  return (
    <section className="space-y-10 text-ink animate-page">
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-ink/60">
          Bio & Ethos
        </p>
        <h1 className="font-display text-4xl text-ink">Human-centered maker.</h1>
        <p className="max-w-3xl text-lg text-ink/80">
          Algerian engineer passionate about creating reliable software. I blend
          AI fundamentals with hands-on web/mobile builds and stay adaptable
          through internships, freelance work, and academic research.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className={cardClasses}>
            <p className="text-xs font-mono uppercase tracking-[0.35em] text-ink/50">
              {stat.label}
            </p>
            <p className="mt-4 text-4xl font-semibold text-ink">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {milestones.map((milestone, index) => (
          <article
            key={`${milestone.year}-${milestone.role}-${index}`}
            className={`${cardClasses} grid gap-4 md:grid-cols-[120px,1fr]`}
          >
            <p className="text-sm font-mono uppercase tracking-[0.35em] text-ink/60">
              {milestone.year}
            </p>
            <div>
              <h2 className="font-display text-2xl text-ink">{milestone.role}</h2>
              <p className="mt-2 text-sm text-ink/70">{milestone.details}</p>
            </div>
          </article>
        ))}
      </div>

     
    </section>
  )
}

