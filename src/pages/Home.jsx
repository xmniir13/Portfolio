import { useEffect, useState } from 'react'

const technicalSkills = [
  { name: 'React', percentage: 85, category: 'web' },
  { name: 'JavaScript', percentage: 90, category: 'web' },
  { name: 'Laravel', percentage: 80, category: 'web' },
  { name: 'HTML/CSS', percentage: 90, category: 'web' },
  { name: 'TypeScript', percentage: 75, category: 'web' },
  { name: 'Node.js', percentage: 75, category: 'web' },
  { name: 'SQL', percentage: 80, category: 'web' },
  { name: 'Git', percentage: 85, category: 'web' },
  { name: 'Flutter', percentage: 70, category: 'app' },
  { name: 'Firebase', percentage: 70, category: 'app' },
  { name: 'Python', percentage: 85, category: 'ai' },
  { name: 'Machine Learning', percentage: 75, category: 'ai' },
]

const phrases = ['AI Engineer', 'Full-Stack Web Developer', 'AI Systems Architect']

const cardClasses =
  'rounded-2xl border border-black/10 bg-white/70 p-5 shadow-border backdrop-blur animate-card'

const SkillCategory = ({ title, skills }) => (
  <div className={`${cardClasses} space-y-4`}>
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-ink/60">
        {title}
      </p>
    </div>
    <div className="space-y-3">
      {skills.map((skill) => (
        <div key={skill.name} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-ink">{skill.name}</span>
            <span className="font-mono text-xs text-ink/60">{skill.percentage}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full border border-black/10 bg-white">
            <div
              className="h-full bg-ink transition-all duration-1000 ease-out"
              style={{ width: `${skill.percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
)

export default function Home() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex]

    if (!isDeleting && subIndex === current.length) {
      const timeout = setTimeout(() => setIsDeleting(true), 1200)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && subIndex === 0) {
      setIsDeleting(false)
      setPhraseIndex((prev) => (prev + 1) % phrases.length)
      return
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1))
    }, isDeleting ? 60 : 120)

    return () => clearTimeout(timeout)
  }, [phraseIndex, subIndex, isDeleting])

  const typedText = phrases[phraseIndex].substring(0, subIndex)

  const webSkills = technicalSkills.filter((skill) => skill.category === 'web')
  const appSkills = technicalSkills.filter((skill) => skill.category === 'app')
  const aiSkills = technicalSkills.filter((skill) => skill.category === 'ai')

  return (
    <section className="text-ink animate-page">
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-3xl space-y-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.45em] text-ink/60">
            About Me
          </p>
          <h1 className="font-display text-4xl text-ink sm:text-5xl">
            Hi, I&apos;m Dine Reda Mounir
            <br />
            <span className="text-3xl font-normal text-ink/80 sm:text-4xl">
              / Developer &{' '}
              <span className="typewriter-caret">{typedText}</span>
            </span>
          </h1>
          <p className="text-lg text-ink/80">
            AI Engineer & Full-Stack Developer building intelligent solutions
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-mono uppercase tracking-[0.35em] text-ink/60">
            <span className="rounded-full border border-black/10 px-4 py-2">
              Tlemcen, Algeria
            </span>
            <span className="rounded-full border border-black/10 px-4 py-2">
              redamounir.dine@univ-tlemcen.dz
            </span>
            <span className="rounded-full border border-black/10 px-4 py-2">
              +213 5 55 55 55 55
            </span>
          </div>
        </div>
      </div>

      <div className="mt-32 space-y-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-ink/60">
            Technical Skills
          </p>
          <h2 className="mt-2 font-display text-2xl text-ink">
            Language & Technology Mastery
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <SkillCategory title="Web Development" skills={webSkills} />
          <SkillCategory title="Mobile Apps" skills={appSkills} />
          <SkillCategory title="AI & Machine Learning" skills={aiSkills} />
        </div>
      </div>
    </section>
  )
}

