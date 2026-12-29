import { useEffect } from 'react'
import { CONTACT_EMAIL } from '../config'

const UPDATED = '29 December 2026'

const sections = [
  {
    h: 'Who I am',
    body: [
      'This website is run by Ross Coy, trading as Coylabs Development (business name registered with the Companies Registration Office, Ireland, no. 799497), Dublin, Ireland. I am the data controller for the personal information described here.',
    ],
  },
  {
    h: 'What I collect',
    body: [
      'When you fill in the quote form or the client brief, I receive what you type in: your name, email address, phone number if you give it, your business name and the details of your project.',
      'If you email me, I receive your email address and whatever you include in the message.',
      'I don\u2019t use analytics, advertising or tracking cookies on this site, and I don\u2019t build profiles of visitors.',
    ],
  },
  {
    h: 'Why I use it',
    body: [
      'Only to reply to you, prepare a quote and, if we work together, deliver and invoice the project. The legal bases are taking steps at your request before entering a contract, performing that contract, and my legitimate interest in answering business enquiries.',
      'I never sell your information or use it for marketing lists.',
    ],
  },
  {
    h: 'Services that handle it for me',
    body: [
      'Formspree receives form submissions and forwards them to my inbox. Formspree is based in the United States and relies on the EU Standard Contractual Clauses for transfers.',
      'Cloudflare hosts the site and handles email to my coylabsdevelopment.com address. Like any web host, it processes your IP address and basic request details to deliver pages and protect the site.',
      'Google Fonts supplies the site\u2019s typeface, so your browser requests it from Google, which sees your IP address.',
    ],
  },
  {
    h: 'How long I keep it',
    body: [
      'Enquiries that don\u2019t lead to a project are deleted within 2 years. If we work together, I keep project and invoicing records for 6 years, as Irish tax law requires.',
    ],
  },
  {
    h: 'Your rights',
    body: [
      'You can ask to see, correct or delete the information I hold about you, ask me to stop using it, or ask for a copy to take elsewhere. Email me and I\u2019ll reply within one month.',
      'If you\u2019re unhappy with how I\u2019ve handled your information, you can complain to the Data Protection Commission at dataprotection.ie.',
    ],
  },
]

export default function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy policy | Coylabs Development'
  }, [])

  return (
    <div className="min-h-screen bg-warm font-sans text-ink">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <a href="/" className="text-sm text-muted hover:text-ink transition-colors">← Back to Coylabs</a>
        <h1 className="font-bold mt-6" style={{ fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.1 }}>Privacy policy</h1>
        <p className="text-muted mt-2 text-sm">Last updated {UPDATED}</p>

        {sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="font-semibold text-lg">{s.h}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 24)} className="text-muted mt-3 leading-relaxed">{p}</p>
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="font-semibold text-lg">Contact</h2>
          <p className="text-muted mt-3 leading-relaxed">
            Questions about your information:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">{CONTACT_EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  )
}
