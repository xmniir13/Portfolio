const services = [
  {
    title: 'Web Development',
    detail:
      'Responsive React and Laravel applications tailored to startups, educational portals, and inventory dashboards.',
    stack: ['React', 'Laravel', 'JavaScript'],
  },
  {
    title: 'Mobile Applications',
    detail:
      'Flutter-based Android solutions like smart menu experiences or utilities for campus life.',
    stack: ['Flutter', 'Firebase', 'UI/UX'],
  },
  {
    title: 'Machine Learning & AI',
    detail:
      'Model training, experimentation, and deployment for automation projects in healthcare and education.',
    stack: ['Python', 'ML Ops', 'Problem Solving'],
  },
]

const process = [
  { phase: '01 / Discover', detail: 'Gather requirements, study datasets, clarify constraints.' },
  { phase: '02 / Prototype', detail: 'Design flows, validate architecture, iterate quickly.' },
  { phase: '03 / Deliver', detail: 'Develop, test, document, and hand off with Git workflows.' },
]

const testimonials = [
  {
    name: 'Amina L.',
    role: 'Product Manager · Tlemcen Start-up',
    message:
      'Dine translated our vague idea into a working dashboard in two weeks. Clean code, fast iteration, and clear communication.',
    date: 'Feb 2024',
  },
  {
    name: 'Yassine B.',
    role: 'Founder · EdTech Collective',
    message:
      'He owned the entire educational platform build—Laravel APIs, React front-end, even deployment handover.',
    date: 'Nov 2023',
  },
  {
    name: 'Sara K.',
    role: 'Freelance Client',
    message:
      'Great problem solver. The smart menu app exceeded expectations with animations and multi-language support.',
    date: 'Aug 2023',
  },
]

const cardClasses =
  'rounded-2xl border border-black/10 bg-white/80 p-5 shadow-border backdrop-blur animate-card'

export default function Services() {
  return (
    <section className="space-y-10 text-ink animate-page">
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-ink/60">
          Partnerships
        </p>
        <h1 className="font-display text-4xl text-ink">
          Services designed for clarity.
        </h1>
        <p className="max-w-2xl text-lg text-ink/80">
          Engagements flex between architecture sprints, fractional leadership,
          and full delivery. Each stream keeps the interface clean and the
          systems reliable.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className={`${cardClasses} flex flex-col`}>
            <p className="text-xs font-mono uppercase tracking-[0.35em] text-ink/50">
              Service
            </p>
            <h2 className="mt-3 font-display text-2xl text-ink">
              {service.title}
            </h2>
            <p className="mt-2 flex-1 text-sm text-ink/70">{service.detail}</p>
            <ul className="mt-4 space-y-2 text-xs font-mono uppercase tracking-[0.3em] text-ink/60">
              {service.stack.map((item) => (
                <li key={item} className="flex items-center justify-between">
                  {item}
                  <span>—</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className={`${cardClasses} space-y-4`}>
        <p className="text-xs font-mono uppercase tracking-[0.35em] text-ink/50">
          Process
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {process.map((step) => (
            <div key={step.phase} className="rounded-xl border border-black/5 p-4">
              <p className="text-xs font-mono uppercase tracking-[0.35em] text-ink/60">
                {step.phase}
              </p>
              <p className="mt-2 text-sm text-ink/70">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={`${cardClasses} space-y-6`}>
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.35em] text-ink/50">
            Work With Me
          </p>
          <h2 className="mt-2 font-display text-2xl text-ink">
            Share your project details
          </h2>
          <p className="text-sm text-ink/70">
            Fill the form below and I&apos;ll get back within 24 hours. No backend is wired yet—feel free to email once submitted.
          </p>
        </div>
        <form className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-ink/70">
            Full Name
            <input
              type="text"
              placeholder="Your name"
              className="rounded-xl border border-black/10 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-ink/70">
            Email or Phone
            <input
              type="text"
              placeholder="example@mail.com"
              className="rounded-xl border border-black/10 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
            />
          </label>
          <label className="md:col-span-2 flex flex-col gap-2 text-sm text-ink/70">
            Project Summary
            <textarea
              rows="4"
              placeholder="Describe your idea, timeline, and goals..."
              className="rounded-xl border border-black/10 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
            />
          </label>
          <label className="md:col-span-2 flex flex-col gap-2 text-sm text-ink/70">
            Preferred Service
            <select className="rounded-xl border border-black/10 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10">
              {services.map((service) => (
                <option key={service.title}>{service.title}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="md:col-span-2 rounded-xl border border-black/90 bg-ink px-6 py-3 text-sm font-mono uppercase tracking-[0.35em] text-white transition hover:bg-black"
          >
            Send Request 
          </button>
        </form>
      </div>

      <section className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-ink/60">
            Client Feedback
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink">
            Recent comments from collaborators
          </h2>
          <p className="mt-1 text-sm text-ink/70">
            What clients and teammates say about working together
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className={cardClasses}>
              <p className="text-sm text-ink/70">&quot;{testimonial.message}&quot;</p>
              <div className="mt-4">
                <p className="font-display text-lg text-ink">{testimonial.name}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
                  {testimonial.role}
                </p>
                <p className="mt-1 text-xs text-ink/40">{testimonial.date}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}

