import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { MessageCircle, X, Send, Bot, User } from 'lucide-react'

export default function ChatWidget() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [showQuickReplies, setShowQuickReplies] = useState(true)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addBotMessage = (text) => {
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'bot', text }])
    }, 800)
  }

  const handleOpen = () => {
    setOpen(true)
    if (messages.length === 0) {
      setMessages([{ from: 'bot', text: t('chat.greeting') }])
    }
  }

  const handleSend = (text) => {
    const msg = text || input.trim()
    if (!msg) return

    setMessages(prev => [...prev, { from: 'user', text: msg }])
    setInput('')
    setShowQuickReplies(false)

    // Simple auto-response
    const responses = {
      nl: [
        'Bedankt voor uw bericht! Een van onze medewerkers neemt zo snel mogelijk contact met u op.',
        'U kunt ook direct een offerte aanvragen via ons formulier op deze pagina.',
        'Ons kantoor is bereikbaar op werkdagen van 08:00 tot 17:00.',
      ],
      fr: [
        'Merci pour votre message ! Un de nos collaborateurs vous contactera dès que possible.',
        'Vous pouvez également demander un devis directement via notre formulaire sur cette page.',
        'Notre bureau est joignable les jours ouvrables de 08h00 à 17h00.',
      ],
      en: [
        'Thank you for your message! One of our team members will get back to you as soon as possible.',
        'You can also request a quote directly through our form on this page.',
        'Our office is available on weekdays from 08:00 to 17:00.',
      ],
    }

    const lang = t('nav.services') === 'Diensten' ? 'nl' : t('nav.services') === 'Services' ? 'fr' : 'en'
    const resp = responses[lang] || responses.en
    addBotMessage(resp[Math.floor(Math.random() * resp.length)])
  }

  const quickReplies = t('chat.quickReplies')

  return (
    <>
      {/* FAB */}
      {!open && (
        <button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-accent hover:bg-accent-dark text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 animate-pulse-glow"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl border border-neutral-200 flex flex-col overflow-hidden" style={{ height: '520px' }}>
          {/* Header */}
          <div className="bg-primary px-5 py-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{t('chat.title')}</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-success rounded-full" />
                  <span className="text-white/60 text-xs">{t('chat.online')}</span>
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 chat-bubble ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.from === 'bot' ? 'bg-primary/10' : 'bg-accent/10'
                }`}>
                  {msg.from === 'bot'
                    ? <Bot size={14} className="text-primary" />
                    : <User size={14} className="text-accent" />
                  }
                </div>
                <div className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.from === 'bot'
                    ? 'bg-neutral-100 text-neutral-700 rounded-tl-none'
                    : 'bg-accent text-white rounded-tr-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick replies */}
            {showQuickReplies && Array.isArray(quickReplies) && messages.length > 0 && (
              <div className="space-y-2 pt-2">
                {quickReplies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(reply)}
                    className="block w-full text-left px-4 py-2.5 bg-neutral-50 hover:bg-accent/5 border border-neutral-200 hover:border-accent rounded-xl text-sm text-neutral-600 hover:text-primary transition-all"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-neutral-100 p-3 shrink-0">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend() }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('chat.placeholder')}
                className="flex-1 px-4 py-2.5 bg-neutral-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 bg-accent hover:bg-accent-dark text-white rounded-xl flex items-center justify-center transition-colors disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
