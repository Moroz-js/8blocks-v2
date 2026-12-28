// Contact page — single source of truth

/** Office cards; `null` keeps the single address line under the form instead. */
export interface ContactOffices {
  title: string
  mapLabel: string
  items: { label: string; address: string; href: string; mapSrc: string }[]
}

export const contactMeta = {
  title: 'Contact',
  description:
    "Get in touch with 8Blocks: let's discuss token economics, consulting, or an audit. We'll respond within one business day.",
  ogTitle: 'Contact | 8Blocks',
  ogDescription: "Get in touch — let's discuss your project.",
} as const

export const contactPageContent = {
  hero: {
    ariaLabel: 'Contact',
    label: 'Contact',
    headline: "Let's discuss your project",
    description:
      'Reach out about strategic consulting, tokenomics, and audit. If convenient, book a call slot right away.',
    person: {
      name: 'Oxana',
      role: 'COO, 8Blocks',
      tgHref: 'https://t.me/Eight_Blocks',
      tgLabel: 'Telegram',
      emailLabel: 'Email:',
    },
    preferEmailLabel: 'Prefer email?',
  },
  offices: {
    title: 'Our offices',
    mapLabel: 'on the map',
    items: [
      {
        label: 'United Arab Emirates, Dubai',
        address: 'UT-12-CO-372, DMCC Business Centre, Level No 12, Uptown Tower',
        href: 'https://www.google.com/maps/search/?api=1&query=25.0606875%2C55.1415625',
        mapSrc: 'https://www.google.com/maps?q=8BLOCKS+FZCO&ll=25.0607775%2C55.1412167&hl=en&z=15&output=embed',
      },
      {
        label: 'Germany, Berlin',
        address: 'Neumannstrasse 135, 13189',
        href: 'https://www.google.com/maps/search/?api=1&query=Neumannstrasse+135%2C+13189+Berlin',
        mapSrc: 'https://www.google.com/maps?q=Neumannstrasse+135%2C+13189+Berlin&hl=en&z=15&output=embed',
      },
      {
        label: 'Switzerland, Zug',
        address: 'Baarerstrasse 43, 6300',
        href: 'https://www.google.com/maps/search/?api=1&query=Baarerstrasse+43%2C+6300+Zug',
        mapSrc: 'https://www.google.com/maps?q=Baarerstrasse+43%2C+6300+Zug&hl=en&z=15&output=embed',
      },
    ],
  } as ContactOffices | null,
  contacts: {
    ariaLabel: 'Contact details',
    socialsLabel: 'Socials',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
  },
  calendly: {
    ariaLabel: 'Book a call',
    headline: 'Book a call',
    description:
      'Choose a convenient time and we will discuss your task, project context, and possible engagement format.',
    services: [
      'Strategic consulting',
      'Tokenomics design',
      'Current model audit',
    ],
  },
} as const

export const contactFormContent = {
  nameLabel: 'Name',
  namePlaceholder: 'Your name',
  emailLabel: 'Email',
  emailPlaceholder: 'you@company.com',
  messageLabel: 'Message',
  messagePlaceholder: 'Tell us about your project',
  submitLabel: 'Submit request',
  sendingLabel: 'Sending…',
  failedError: 'Failed to send',
  successTitle: 'Message sent',
  successBody: "We'll respond within one business day.",
} as const
