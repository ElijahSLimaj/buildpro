import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

export default function Testimonials() {
  const { t, lang } = useLanguage()
  const [current, setCurrent] = useState(0)
  const reviews = siteConfig.testimonials

  const next = () => setCurrent((c) => (c + 1) % reviews.length)
  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-3">
            {t('testimonials.googleReview')}
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t('testimonials.subtitle', { count: siteConfig.stats.happyClients })}
          </p>
          {/* Google rating */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-accent fill-accent" />
              ))}
            </div>
            <span className="text-white font-bold text-lg">{siteConfig.stats.googleRating}</span>
            <span className="text-white/50 text-sm">/ 5.0</span>
          </div>
        </div>

        {/* Reviews carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-white/10">
            <Quote size={40} className="text-accent/30 mb-6" />

            <p className="text-white text-lg lg:text-xl leading-relaxed mb-8">
              "{reviews[current].text[lang]}"
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-accent font-bold text-lg">
                    {reviews[current].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-white font-semibold">{reviews[current].name}</div>
                  <div className="text-white/50 text-sm">{reviews[current].location}</div>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(reviews[current].rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-accent fill-accent" />
                ))}
              </div>
            </div>
          </div>

          {/* Nav arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            {/* Dots */}
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? 'bg-accent w-8' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
