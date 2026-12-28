import { lang } from '@/shared/i18n'
import * as en from './en/forAiAgents'
import * as ru from './ru/forAiAgents'

export type { ForAiAgentsContent } from './en/forAiAgents'

export const forAiAgents = lang === 'ru' ? ru.forAiAgents : en.forAiAgents
