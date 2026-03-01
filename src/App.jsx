import './App.css'
import { LanguageProvider } from './context/LanguageContext'
import { siteConfig } from './data/siteConfig'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Testimonials from './components/Testimonials'
import QuoteForm from './components/QuoteForm'
import CostEstimator from './components/CostEstimator'
import Blog from './components/Blog'
import ChatWidget from './components/ChatWidget'
import Footer from './components/Footer'

function App() {
  return (
    <LanguageProvider defaultLang={siteConfig.defaultLang}>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Services />
          <Portfolio />
          <About />
          <Testimonials />
          <CostEstimator />
          <QuoteForm />
          <Blog />
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </LanguageProvider>
  )
}

export default App
