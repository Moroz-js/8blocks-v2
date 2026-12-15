import { lang } from '@/shared/i18n'
import * as en from './en/breadcrumbs'
import * as ru from './ru/breadcrumbs'

export const breadcrumbsContent = lang === 'ru' ? ru.breadcrumbsContent : en.breadcrumbsContent
