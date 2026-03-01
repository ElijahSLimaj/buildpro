import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { Shield, Users, Award, CheckCircle } from 'lucide-react'

function AnimatedCounter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const start = 0
          const startTime = performance.now()
          const animate = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * (end - start) + start))
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <span ref={ref} className="counter-value">
      {count}{suffix}
    </span>
  )
}

export default function About() {
  const { t } = useLanguage()
  const { stats } = siteConfig
  const values = t('about.values')

  const counters = [
    { value: stats.yearsExperience, suffix: '+', label: t('about.experience'), icon: Shield },
    { value: stats.projectsCompleted, suffix: '+', label: t('about.projects'), icon: Award },
    { value: stats.happyClients, suffix: '+', label: t('about.clients'), icon: Users },
    { value: stats.certifications, suffix: '', label: t('about.certifications'), icon: CheckCircle },
  ]

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80"
                alt="Construction team"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl p-6 shadow-xl hidden sm:block">
              <div className="text-4xl font-bold">
                <AnimatedCounter end={stats.yearsExperience} />+
              </div>
              <div className="text-sm text-white/80 font-medium">{t('about.experience')}</div>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-3">
              {t('about.title')}
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">
              {t('about.subtitle')}
            </h2>
            <p className="text-neutral-500 text-lg leading-relaxed mb-10">
              {t('about.description', { years: stats.yearsExperience })}
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {Array.isArray(values) && values.map((v, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-neutral-50 rounded-xl">
                  <CheckCircle size={20} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-primary text-sm">{v.title}</h4>
                    <p className="text-neutral-500 text-sm">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary hover:bg-primary-light text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg"
            >
              {t('nav.estimate')}
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 pt-16 border-t border-neutral-100">
          {counters.map(({ value, suffix, label, icon: Icon }, i) => (
            <div key={i} className="text-center">
              <Icon size={28} className="text-accent mx-auto mb-3" />
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-1">
                <AnimatedCounter end={value} suffix={suffix} />
              </div>
              <div className="text-neutral-500 text-sm font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
