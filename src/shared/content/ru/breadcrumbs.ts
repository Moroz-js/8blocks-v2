// Хлебные крошки: подписи страниц, которых нет в навигации (остальные берутся из siteNav).

export const breadcrumbsContent = {
  label: 'Хлебные крошки',
  home: 'Главная',
  pages: {
    '/contact': 'Контакты',
    '/services': 'Услуги',
    '/product/calculator/result': 'Результат расчёта',
    '/product/tokenization-readiness/result': 'Результат проверки',
    '/product/digital-assets/owners-guide': 'Гид для владельцев',
  } as Record<string, string>,
}
