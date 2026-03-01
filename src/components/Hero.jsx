import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { ArrowRight, ChevronDown, Shield, Award, Star, Clock } from 'lucide-react'

export default function Hero() {
  const { t } = useLanguage()
  const { stats } = siteConfig

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary/80 to-primary/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 lg:pt-40 lg:pb-0 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in-up">
            <Award size={16} className="text-accent" />
            <span className="text-white/90 text-sm font-medium">
              {t('hero.trustYears', { years: stats.yearsExperience })}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-in-up delay-100">
            {t('hero.title')}
            <br />
            <span className="text-accent">{t('hero.titleHighlight')}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed animate-fade-in-up delay-200">
            {t('hero.subtitle', { years: stats.yearsExperience })}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in-up delay-300">
            <button
              onClick={() => scrollTo('#quote')}
              className="group bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-2xl hover:-translate-y-0.5 text-lg flex items-center justify-center gap-2 animate-pulse-glow"
            >
              {t('hero.cta')}
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo('#projects')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-all text-lg"
            >
              {t('hero.ctaSecondary')}
            </button>
          </div>

          {/* Trust bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in-up delay-400">
            {[
              { icon: Clock, text: t('hero.trustYears', { years: stats.yearsExperience }) },
              { icon: Award, text: t('hero.trustProjects', { count: stats.projectsCompleted }) },
              { icon: Star, text: t('hero.trustRating', { rating: stats.googleRating }) },
              { icon: Shield, text: t('hero.trustGuarantee') },
            ].map(({ icon: Icon, text }, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 border border-white/10"
              >
                <Icon size={20} className="text-accent shrink-0" />
                <span className="text-white text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#services')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator text-white/50 hover:text-white transition-colors"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  )
}
