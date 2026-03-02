import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { CheckCircle, ArrowRight, ArrowLeft, Send, Shield } from 'lucide-react'

export default function QuoteForm() {
  const { t } = useLanguage()
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    projectType: '',
    budget: '',
    timeline: '',
    description: '',
    name: '',
    email: '',
    phone: '',
    address: '',
  })

  const update = (key, value) => setFormData(prev => ({ ...prev, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    // In production, send to API
  }

  const steps = [t('quote.step1'), t('quote.step2'), t('quote.step3')]
  const projectTypes = t('quote.projectTypes')
  const budgetOptions = t('quote.budgetOptions')

  if (submitted) {
    return (
      <section id="quote" className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="bg-white rounded-2xl p-12 shadow-lg">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-success" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">{t('quote.success')}</h3>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="quote" className="py-20 lg:py-28 bg-neutral-50">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-3">
            {t('quote.step1')}
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">
            {t('quote.title')}
          </h2>
          <p className="text-neutral-500 text-lg">{t('quote.subtitle')}</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {steps.map((label, i) => (
            <div key={i} className="flex items-center">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step > i + 1 ? 'bg-success text-white' :
                  step === i + 1 ? 'bg-accent text-white shadow-lg' :
                  'bg-neutral-200 text-neutral-400'
                }`}>
                  {step > i + 1 ? <CheckCircle size={18} /> : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${
                  step === i + 1 ? 'text-primary' : 'text-neutral-400'
                }`}>{label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-12 sm:w-20 h-0.5 mx-2 transition-colors ${
                  step > i + 1 ? 'bg-success' : 'bg-neutral-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 lg:p-10">
          {/* Step 1: Project Type */}
          {step === 1 && (
            <div className="form-step">
              <h3 className="text-xl font-bold text-primary mb-6">{t('quote.step1Title')}</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {projectTypes && typeof projectTypes === 'object' && Object.entries(projectTypes).map(([key, label]) => (
                  <button
                    type="button"
                    key={key}
                    onClick={() => update('projectType', key)}
                    className={`p-4 rounded-xl border-2 text-left transition-all font-medium ${
                      formData.projectType === key
                        ? 'border-accent bg-accent/5 text-primary'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="form-step space-y-6">
              <h3 className="text-xl font-bold text-primary mb-6">{t('quote.step2Title')}</h3>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-2">
                  {t('quote.budget')}
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {budgetOptions && typeof budgetOptions === 'object' && Object.entries(budgetOptions).map(([key, label]) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => update('budget', key)}
                      className={`p-3 rounded-lg border-2 text-sm transition-all ${
                        formData.budget === key
                          ? 'border-accent bg-accent/5 text-primary font-semibold'
                          : 'border-neutral-200 hover:border-neutral-300 text-neutral-600'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-2">
                  {t('quote.timeline')}
                </label>
                <input
                  type="date"
                  value={formData.timeline}
                  onChange={(e) => update('timeline', e.target.value)}
                  className="w-full border-2 border-neutral-200 rounded-lg ps-4 pe-10 py-3 focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-2">
                  {t('quote.description')}
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder={t('quote.descriptionPlaceholder')}
                  className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:border-accent focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 3: Contact */}
          {step === 3 && (
            <div className="form-step space-y-5">
              <h3 className="text-xl font-bold text-primary mb-6">{t('quote.step3Title')}</h3>

              {[
                { key: 'name', type: 'text' },
                { key: 'email', type: 'email' },
                { key: 'phone', type: 'tel' },
                { key: 'address', type: 'text' },
              ].map(({ key, type }) => (
                <div key={key}>
                  <label className="block text-sm font-semibold text-neutral-700 mb-2">
                    {t(`quote.${key}`)}
                  </label>
                  <input
                    type={type}
                    value={formData[key]}
                    onChange={(e) => update(key, e.target.value)}
                    className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:border-accent focus:outline-none transition-colors"
                    required={key === 'name' || key === 'phone'}
                  />
                </div>
              ))}

              <div className="flex items-center gap-2 text-sm text-neutral-400 mt-4">
                <Shield size={14} />
                {t('quote.noObligation')}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-neutral-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(s => s - 1)}
                className="flex items-center gap-2 text-neutral-500 hover:text-primary font-medium transition-colors"
              >
                <ArrowLeft size={18} />
                {t('quote.prev')}
              </button>
            ) : <div />}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(s => s + 1)}
                disabled={step === 1 && !formData.projectType}
                className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-3 rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t('quote.next')}
                <ArrowRight size={18} />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-3 rounded-xl transition-all hover:shadow-lg"
              >
                {t('quote.submit')}
                <Send size={18} />
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
