// Contact page — single source of truth
import type { ContactOffices } from '../en/contactPage'

export const contactMeta = {
  title: 'Контакты',
  description:
    'Свяжитесь с А8А9 токеномика.рф: обсудим токен-экономику, консалтинг или аудит. Ответим в течение одного рабочего дня.',
  ogTitle: 'Контакты | А8А9 токеномика.рф',
  ogDescription: 'Свяжитесь с нами — обсудим ваш проект.',
} as const

export const contactPageContent = {
  hero: {
    ariaLabel: 'Контакты',
    label: 'Контакты',
    headline: 'Обсудим ваш проект',
    description:
      'Пишите по вопросам стратегического консалтинга, токеномики и аудита. Ответим в течение одного рабочего дня.',
    person: {
      name: 'Оксана',
      role: 'COO, А8А9',
      tgHref: 'https://t.me/Eight_Blocks',
      tgLabel: 'Telegram',
      emailLabel: 'Почта:',
    },
    preferEmailLabel: 'Предпочитаете почту?',
  },
  offices: null as ContactOffices | null,
  contacts: {
    ariaLabel: 'Контактная информация',
    socialsLabel: 'Соцсети',
    addressLabel: 'Адрес',
    phoneLabel: 'Телефон',
  },
  calendly: {
    ariaLabel: 'Забронировать звонок',
    headline: 'Забронировать звонок',
    description:
      'Выберите удобное время, и мы обсудим задачу, контекст проекта и возможный формат работы.',
    services: [
      'Стратегический консалтинг',
      'Разработка токеномики',
      'Аудит текущей модели',
    ],
  },
} as const

export const contactFormContent = {
  nameLabel: 'Имя',
  namePlaceholder: 'Ваше имя',
  emailLabel: 'Email',
  emailPlaceholder: 'you@company.com',
  messageLabel: 'Сообщение',
  messagePlaceholder: 'Расскажите о проекте',
  submitLabel: 'Оставить заявку',
  sendingLabel: 'Отправка…',
  failedError: 'Не удалось отправить',
  successTitle: 'Сообщение отправлено',
  successBody: 'Мы ответим в течение одного рабочего дня.',
} as const
