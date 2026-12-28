import { lang } from '@/shared/i18n'
import * as en from './en/rwaMethodology'
import * as ru from './ru/rwaMethodology'

export type { RwaMethodologyContent } from './en/rwaMethodology'

export const rwaMethodology = lang === 'ru' ? ru.rwaMethodology : en.rwaMethodology
