import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { MapPin, Calendar, Clock, ExternalLink } from 'lucide-react'

const categories = ['all', 'residential', 'commercial', 'renovation', 'interior']

export default function Portfolio() {
  const { t, lang } = useLanguage()
  const [activeFilter, setActiveFilter] = useState('all')
  const [hoveredId, setHoveredId] = useState(null)

  const filtered = activeFilter === 'all'
    ? siteConfig.projects
    : siteConfig.projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="py-20 lg:py-28 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-3">
            Portfolio
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">
            {t('portfolio.title')}
          </h2>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
              }`}
            >
              {t(`portfolio.${cat}`)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="portfolio-item group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Overlay content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-5 py-2.5 rounded-lg text-sm hover:bg-accent-dark transition-colors">
                    {t('portfolio.viewProject')}
                    <ExternalLink size={14} />
                  </button>
                </div>

                {/* Category badge */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1 rounded-full">
                  {t(`portfolio.${project.category}`)}
                </span>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-primary mb-2">
                  {project.title[lang]}
                </h3>
                <p className="text-neutral-500 text-sm mb-4 leading-relaxed">
                  {project.description[lang]}
                </p>
                <div className="flex items-center gap-4 text-xs text-neutral-400">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {project.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {project.year}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {project.duration}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
