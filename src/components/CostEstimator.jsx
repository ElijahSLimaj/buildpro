import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { Calculator, ArrowRight } from 'lucide-react'

export default function CostEstimator() {
  const { t } = useLanguage()
  const [projectType, setProjectType] = useState('renovation')
  const [area, setArea] = useState(100)
  const [quality, setQuality] = useState('standard')
  const [calculated, setCalculated] = useState(false)

  const rates = siteConfig.estimatorRates
  const projectTypes = t('quote.projectTypes')
  const qualityOptions = t('estimator.qualityOptions')

  const rate = rates[projectType]?.[quality] || 0
  const minCost = Math.round(rate * area * 0.85)
  const maxCost = Math.round(rate * area * 1.15)

  const formatCurrency = (n) => {
    return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
  }

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Form */}
          <div>
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-3">
              <Calculator size={16} className="inline mr-2" />
              {t('estimator.title')}
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
              {t('estimator.title')}
            </h2>
            <p className="text-neutral-500 text-lg mb-8">
              {t('estimator.subtitle')}
            </p>

            <div className="space-y-6">
              {/* Project type */}
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-2">
                  {t('estimator.projectType')}
                </label>
                <select
                  value={projectType}
                  onChange={(e) => { setProjectType(e.target.value); setCalculated(false) }}
                  className="w-full border-2 border-neutral-200 rounded-lg ps-4 pe-10 py-3 focus:border-accent focus:outline-none transition-colors bg-white"
                >
                  {rates && Object.keys(rates).map(key => (
                    <option key={key} value={key}>
                      {projectTypes?.[key] || key}
                    </option>
                  ))}
                </select>
              </div>

              {/* Area slider */}
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-2">
                  {t('estimator.area')}: <span className="text-accent">{area} m²</span>
                </label>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="10"
                  value={area}
                  onChange={(e) => { setArea(Number(e.target.value)); setCalculated(false) }}
                  className="w-full h-2 bg-neutral-200 rounded-full appearance-none cursor-pointer accent-accent"
                />
                <div className="flex justify-between text-xs text-neutral-400 mt-1">
                  <span>20 m²</span>
                  <span>500 m²</span>
                </div>
              </div>

              {/* Quality */}
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-2">
                  {t('estimator.quality')}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {qualityOptions && typeof qualityOptions === 'object' && Object.entries(qualityOptions).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => { setQuality(key); setCalculated(false) }}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                        quality === key
                          ? 'border-accent bg-accent/5 text-primary'
                          : 'border-neutral-200 hover:border-neutral-300 text-neutral-500'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate button */}
              <button
                onClick={() => setCalculated(true)}
                className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2 text-lg"
              >
                <Calculator size={20} />
                {t('estimator.calculate')}
              </button>
            </div>
          </div>

          {/* Right — Result */}
          <div className="flex items-center justify-center">
            <div className={`bg-neutral-50 rounded-2xl p-10 w-full max-w-md text-center transition-all ${
              calculated ? 'shadow-xl scale-100' : 'shadow-sm'
            }`}>
              {calculated ? (
                <>
                  <div className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                    {t('estimator.result')}
                  </div>
                  <div className="text-xl text-neutral-500 mb-1">{t('estimator.from')}</div>
                  <div className="text-5xl lg:text-6xl font-bold text-primary mb-1">
                    {formatCurrency(minCost)}
                  </div>
                  <div className="text-xl text-neutral-500 mb-1">{t('estimator.to')}</div>
                  <div className="text-4xl font-bold text-primary-light mb-6">
                    {formatCurrency(maxCost)}
                  </div>
                  <p className="text-sm text-neutral-400 mb-8">{t('estimator.disclaimer')}</p>
                  <button
                    onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2 mx-auto"
                  >
                    {t('estimator.getExactQuote')}
                    <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                <div className="py-12">
                  <Calculator size={64} className="text-neutral-200 mx-auto mb-4" />
                  <p className="text-neutral-400">{t('estimator.subtitle')}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
