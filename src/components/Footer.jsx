import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react'

export default function Footer() {
  const { t } = useLanguage()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const navItems = [
    { key: 'services', href: '#services' },
    { key: 'projects', href: '#projects' },
    { key: 'about', href: '#about' },
    { key: 'reviews', href: '#reviews' },
    { key: 'blog', href: '#blog' },
    { key: 'contact', href: '#quote' },
  ]

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="bg-primary-dark text-white">
      {/* CTA Banner */}
      <div className="bg-accent">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{t('quote.title')}</h3>
            <p className="text-white/80 text-sm">{t('quote.subtitle')}</p>
          </div>
          <button
            onClick={() => scrollTo('#quote')}
            className="bg-white text-accent hover:bg-neutral-50 font-bold px-8 py-3 rounded-xl transition-all whitespace-nowrap"
          >
            {t('nav.estimate')}
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-lg text-primary">
                {siteConfig.companyName.charAt(0)}
              </div>
              <div>
                <span className="text-xl font-bold">{siteConfig.companyName}</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-white/50">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: siteConfig.social.facebook },
                { icon: Instagram, href: siteConfig.social.instagram },
                { icon: Linkedin, href: siteConfig.social.linkedin },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">{t('footer.quickLinks')}</h4>
            <nav className="space-y-3">
              {navItems.map(({ key, href }) => (
                <button
                  key={key}
                  onClick={() => scrollTo(href)}
                  className="block text-white/60 hover:text-accent text-sm transition-colors"
                >
                  {t(`nav.${key}`)}
                </button>
              ))}
            </nav>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">{t('footer.serviceArea')}</h4>
            <div className="grid grid-cols-2 gap-2">
              {siteConfig.serviceAreas.map((city) => (
                <span key={city} className="text-white/60 text-sm">{city}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">{t('footer.contactInfo')}</h4>
            <div className="space-y-4">
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3 text-white/60 hover:text-accent text-sm transition-colors">
                <Phone size={16} className="shrink-0" />
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-white/60 hover:text-accent text-sm transition-colors">
                <Mail size={16} className="shrink-0" />
                {siteConfig.email}
              </a>
              <div className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin size={16} className="shrink-0 mt-0.5" />
                {siteConfig.address}
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-white/10 text-xs text-white/40 space-y-1">
              <div>{t('footer.kvk')}: {siteConfig.kvk}</div>
              <div>{t('footer.btw')}: {siteConfig.btw}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white/40 text-sm">
            © {new Date().getFullYear()} {siteConfig.companyName}. {t('footer.rights')}
          </div>
          <div className="flex items-center gap-6 text-sm">
            <button className="text-white/40 hover:text-white/60 transition-colors">{t('footer.privacy')}</button>
            <button className="text-white/40 hover:text-white/60 transition-colors">{t('footer.terms')}</button>
            <button className="text-white/40 hover:text-white/60 transition-colors">{t('footer.cookies')}</button>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
