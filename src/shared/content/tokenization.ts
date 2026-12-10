import { lang } from '@/shared/i18n'
import * as en from './en/tokenization'
import * as ru from './ru/tokenization'

export type {
  Action,
  InfraLogoId,
  PracticeCaseId,
  PracticeContent,
  SourceLink,
  Sourced,
  StepsContent,
  StructureCell,
  StructuresContent,
  TokenizationContent,
  TokenizationCountryContent,
  TokenizationCountryId,
} from './en/tokenization'

export const TOKENIZATION_COUNTRIES = ['germany', 'switzerland', 'spain', 'liechtenstein'] as const

export const tokenization = lang === 'ru' ? ru.tokenization : en.tokenization
export const tokenizationPractice = lang === 'ru' ? ru.practice : en.practice
export const tokenizationStructures = lang === 'ru' ? ru.structures : en.structures
