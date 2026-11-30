import { afterEach, expect, it, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.resetModules()
})

it.each([
  ['ru', 'tokenomika.ru', 'Мы получили ваше сообщение', 'Ваше сообщение', 'hi@токеномика.рф'],
  ['en', '8blocks.io', 'We received your message', 'Your message', 'hello@8blocks.io'],
  ['en', '8blocks.ae', 'We received your message', 'Your message', 'hello@8blocks.ae'],
])('%s / %s: only the team receives the submitted message', async (lang, host, heading, fieldLabel, contact) => {
  vi.stubEnv('NEXT_PUBLIC_LANG', lang)
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', `https://${host}`)
  vi.stubEnv('EMAIL_TEST_RECIPIENT', '')
  vi.stubEnv('ADMIN_NOTIFY_EMAIL', 'team@example.test')
  vi.stubEnv('UNISENDER_GO_API_KEY', 'test')
  vi.stubEnv('RESEND_API_KEY', 'test')
  const mails: { to: string; subject: string; html: string }[] = []
  vi.stubGlobal('fetch', vi.fn(async (_url: string, init: RequestInit) => {
    const body = JSON.parse(String(init.body))
    mails.push(lang === 'ru'
      ? { to: body.message.recipients[0].email, subject: body.message.subject, html: body.message.body.html }
      : { to: body.to[0], subject: body.subject, html: body.html })
    return Response.json({ status: 'success' })
  }))
  const { sendContactUser, sendContactAdmin } = await import('../email')
  const lead = { name: 'Test', email: 'visitor@example.test', message: 'Submitted message sentinel' }
  await sendContactUser(lead.email)
  await sendContactAdmin(lead)
  expect(mails).toHaveLength(2)
  const [client, admin] = mails
  expect(client.to).toBe(lead.email)
  expect(client.subject).toContain(heading)
  expect(client.html).toContain(heading)
  expect(client.html).toContain(`mailto:${contact}`)
  expect(client.html).not.toContain(`>${fieldLabel}<`)
  expect(client.html).not.toContain(lead.message)
  expect(admin.to).toBe('team@example.test')
  expect(admin.html).toContain(lead.message)
})
