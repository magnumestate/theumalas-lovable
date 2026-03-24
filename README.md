# The Umalas Signature — Next.js Landing Page

Полная пересборка лендинга theumalas.com на Next.js 14 + Tailwind CSS для импорта в Lovable.

## Стек

- **Next.js 14** (App Router)
- **React 18** + TypeScript 5
- **Tailwind CSS 3** с кастомной палитрой The Umalas
- **Swiper 11** для слайдеров
- **Мультиязычность** EN/RU через React Context

## Что включено

- **28 секций** лендинга — полный набор из оригинального сайта
- **2 модальных окна** — Presentation Dialog + Consultation Dialog
- **Переключатель языков** EN/RU в хедере
- **Scroll-анимации** — fade-in, slide-up, stagger для секций
- **Swiper-слайдер** — секция Slideshow с автоплеем
- **Полный контент** EN и RU из Strapi (захардкожен в JSON)
- **268 изображений** — ссылки на Strapi-сервер (http://51.75.141.213:1337)

## Структура

```
src/
├── app/
│   ├── globals.css              # Tailwind + анимации + Swiper-стили
│   ├── layout.tsx               # Root layout + LanguageProvider
│   └── page.tsx                 # Главная — собирает все секции + диалоги
├── components/
│   ├── dialogs/
│   │   ├── PresentationDialog.tsx
│   │   └── ConsultationDialog.tsx
│   ├── sections/                # 26 компонентов секций
│   │   ├── Header.tsx           # + LanguageSwitcher + dialog trigger
│   │   ├── PromoSection.tsx     # Hero с CTA → Presentation Dialog
│   │   ├── ProjectSection.tsx   # Прогресс + галерея
│   │   ├── BookingSection.tsx   # Форма бронирования
│   │   ├── FashionSection.tsx   # Fullscreen image + text overlay
│   │   ├── TechSection.tsx      # Advantages grid
│   │   ├── FirstProjectSection.tsx  # Stats + info
│   │   ├── CapacitySection.tsx  # BG image + capacity info
│   │   ├── PresentationSection.tsx  # Form + image
│   │   ├── ComplexSection.tsx   # 12-item infrastructure grid
│   │   ├── SlideshowSection.tsx # Swiper автослайдер
│   │   ├── ApartmentsSection.tsx # Apartment cards с info
│   │   ├── VillasSection.tsx    # Villas с BG image
│   │   ├── InteriorsSection.tsx # Image grid с hover
│   │   ├── SignSection.tsx      # Sign-up form
│   │   ├── FeatureSection.tsx   # Smart home features
│   │   ├── OfferSection.tsx     # Investment offer blocks
│   │   ├── ConsultationSection.tsx # Form + consultant photo
│   │   ├── TermsSection.tsx     # Investor terms
│   │   ├── AnnualSection.tsx    # Annual stats cards
│   │   ├── SystemSection.tsx    # Management system grid
│   │   ├── LocationSection.tsx  # Map + location images
│   │   ├── SurroundingSection.tsx # Surroundings gallery + advantages
│   │   ├── PurchaseSection.tsx  # Purchase terms
│   │   ├── DocumentsSection.tsx # Document cards grid
│   │   ├── QuestionSection.tsx  # Contact form
│   │   └── Footer.tsx           # Nav + contacts + copyright
│   └── ui/
│       ├── Modal.tsx            # Reusable modal with ESC/overlay close
│       └── LanguageSwitcher.tsx # EN/RU toggle
├── data/
│   ├── page-en.json             # Full EN content from Strapi
│   └── page-ru.json             # Full RU content from Strapi
└── lib/
    ├── LanguageContext.tsx       # i18n context provider
    ├── strapi.ts                # Image URL helpers
    ├── useScrollAnimation.ts    # IntersectionObserver hook
    └── utils.ts                 # cn() Tailwind merge
```

## Импорт в Lovable

1. Создать GitHub-репозиторий: `magnumestate/theumalas-nextjs`
2. Запушить содержимое этой папки
3. В Lovable: **Import → From GitHub** → выбрать репо
4. Lovable распознает Next.js + Tailwind и откроет редактор

## Локальная разработка

```bash
npm install
npm run dev
# http://localhost:3000
```

## Доводка в Lovable (промпты для маркетолога)

Примеры промптов для маркетолога в Lovable:

- "Make the promo section full-screen with parallax scrolling on the background image"
- "Add smooth scroll animation to all section headings"
- "Change the gold color (#e4cda4) to a warmer tone"
- "Add WhatsApp floating button in bottom-right corner"
- "Connect all forms to webhook URL: https://..."
- "Make the slideshow section autoplay every 3 seconds with fade transition"
- "Add a cookie consent banner"
- "Optimize all images for mobile"

## Подключение форм к вебхукам

В каждом компоненте с формой есть `handleSubmit` или TODO-комментарий.
Для подключения — замените `console.log(...)` на:

```typescript
await fetch('YOUR_WEBHOOK_URL', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, phone, email }),
});
```

