export interface ProjectSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

export interface ProjectFaq {
  q: string
  a: string
}

export interface ProjectCoAuthor {
  name: string
  url?: string
  role?: string
}

export interface ProjectDetail {
  slug: string
  // SEO
  metaTitle: string
  shareImage?: string
  metaDescription: string
  keywords: string
  // Hero
  h1: string
  tagline: string
  category: string
  year: string
  client: string
  industry: string
  role: string[]
  coAuthors?: ProjectCoAuthor[]
  // Body
  intro: string[]
  sections: ProjectSection[]
  results?: string[]
  faq: ProjectFaq[]
}

const en: Record<string, ProjectDetail> = {
  'legal-intake-bot': {
    slug: 'legal-intake-bot',
    shareImage: '/og/legal-intake-bot-en.jpg',
    year: '2026',
    metaTitle: 'Telegram intake bot for a legal practice',
    metaDescription: 'A Telegram bot that collects a client’s account of a dispute, asks follow-up questions and transfers the summary and documents to a dedicated case group.',
    keywords: 'legal intake bot, Telegram development, client intake automation, consumer disputes, document collection',
    h1: 'How a lawyer receives an enquiry with the documents attached',
    tagline: 'A client can start with a voice note. By the first call, the lawyer has the story, the amounts and the supporting files.',
    category: 'Telegram bot',
    client: 'Private legal practice',
    industry: 'Consumer disputes',
    role: ['Conversation design', 'Python development', 'Telegram integration', 'Case handoff'],
    intro: [
      '“I paid for a kitchen, but it was never installed. What can I do?” The lawyer still needs to know when the work was due, how much the client paid and whether the contractor replied to a complaint.',
      'I built a Telegram bot that collects these details and sends them to the lawyer with the supporting files. The gallery uses a fictional example and translated interface text.',
    ],
    sections: [
      {
        heading: 'Following up on the first message',
        paragraphs: [
          'The bot explains who will receive the enquiry and how the materials will be processed. Once the client agrees, they can type their story or send a voice note.',
          'The bot identifies the type of dispute and checks what the client has already covered. If it has the amount and date, it can move on to the complaint and the outcome the client wants. A flight delay calls for a different set of questions.',
        ],
      },
      {
        heading: 'What the lawyer sees',
        paragraphs: [
          'In the example, the client paid RUB 180,000 and wants a refund. The lawyer sees the payment, the installation deadline, the complaint history and a list of attachments alongside the original account.',
          'When there is enough information for an estimate, the bot shows a breakdown for the lawyer to review.',
        ],
      },
      {
        heading: 'Opening a case group',
        paragraphs: [
          'When the lawyer selects “Take case”, a connected Telegram account creates a dedicated group. The intake summary and files move into the group, where a second bot helps the team manage the case.',
          'If a file transfer fails, the lawyer can see which documents were affected and retry.',
        ],
      },
    ],
    results: [
      'The lawyer gets the request, contact details and document list in one message.',
      'The contract and receipt move into the case group without the client resending them.',
    ],
    faq: [
      {
        q: 'Can clients tell the whole story by voice?',
        a: 'Yes. The bot transcribes the recording and asks for any missing details.',
      },
      {
        q: 'What if the client cannot remember a date?',
        a: 'The client can skip the question. The lawyer can check the date against the contract.',
      },
      {
        q: 'Who decides whether to take a case?',
        a: 'The lawyer reviews the enquiry and decides whether to open a case group.',
      },
    ],
  },
  'legal-case-assistant': {
    slug: 'legal-case-assistant',
    shareImage: '/og/legal-case-assistant-en.jpg',
    year: '2026',
    metaTitle: 'A Telegram AI assistant for court cases',
    metaDescription: 'A Telegram assistant that turns hearing notes into a plan for review, tracks assignments and deadlines, and drafts editable Word documents for a legal team.',
    keywords: 'legal AI assistant, Telegram bot, hearing transcription, task reminders, document drafting, case management',
    h1: 'Turning hearing notes into tasks for a legal team',
    tagline: 'A lawyer dictates a hearing update in Telegram, checks dates and assignments, then approves the plan.',
    category: 'Telegram AI assistant',
    client: 'Private legal practice',
    industry: 'Litigation',
    role: ['Application architecture', 'Python development', 'Speech recognition and OCR', 'Language model integration', 'Server deployment'],
    intro: [
      'After a hearing, the lawyer has a recording on their phone. The team needs to know when to return to court, who will check the figures and which documents to prepare.',
      'I built an assistant that works alongside the case files and messages in Telegram. The gallery follows the fictional kitchen installation dispute from the intake bot. The interface text is translated for this case study.',
    ],
    sections: [
      {
        heading: 'Reviewing the hearing summary',
        paragraphs: [
          'A lawyer can send the entire recording or a short voice note. In this example, the court moved the hearing to 21 January. Anna needs to check the figures before then.',
          'The lawyer replies to the proposed plan to move Anna’s deadline to 14 January at 16:00. The hearing date stays the same. Only after confirmation does the bot update the case summary and assign the task.',
        ],
      },
      {
        heading: 'Working with the documents',
        paragraphs: [
          'Each topic has its own messages and case files. The assistant reads PDFs, recognises text in photos and flags dates for the lawyer to verify.',
          'The team can provide a document template. The assistant returns an editable Word draft and sends a separate message about missing information.',
        ],
      },
      {
        heading: 'Keeping the group readable',
        paragraphs: [
          'A reaction acknowledges an ordinary upload. Documents that call for action trigger a short notice. The team can request a case summary and expand it in place.',
          'Lawyers can also assign work directly by text or voice. The bot reminds the assignee, reports completion in the group and mentions the person who assigned the task if it becomes overdue.',
        ],
      },
    ],
    results: [
      'The lawyer reviews dates and assignments in a single message.',
      'Each task has an owner and a deadline. The team can mark it complete in the case group.',
      'The lawyer receives an editable Word draft to review.',
    ],
    faq: [
      {
        q: 'Does the bot need the full hearing recording?',
        a: 'A short voice note is enough. The bot also accepts audio and video recordings.',
      },
      {
        q: 'What if the assistant gets a date wrong?',
        a: 'The author can reply with a correction and review the revised plan. Cancelling leaves the transcript in the topic.',
      },
      {
        q: 'When does the bot send reminders?',
        a: 'It checks for the 24-hour and one-hour reminders and observes quiet hours. A task becomes overdue after the specified minute ends.',
      },
    ],
  },
  'lomtik-wallet': {
    slug: 'lomtik-wallet',
    metaTitle: 'Lomtik Wallet: a payment wallet in a Telegram Mini App | Case study',
    metaDescription:
      'A wallet inside Telegram: top-ups with Telegram Stars and USDT, SBP QR code payments, virtual Visa and Mastercard cards with Apple Pay. A React Mini App, two aiogram bots, a FastAPI and PostgreSQL backend.',
    keywords: 'telegram mini app wallet, telegram payment bot, telegram mini app development, sbp payments in telegram, virtual cards in telegram, telegram stars payments, fastapi aiogram',
    h1: 'A payment wallet in Telegram',
    tagline: 'Top-ups with Stars and crypto, SBP payments and virtual cards in one mini app',
    category: 'Telegram Mini App + 2 bots',
    year: '2026',
    client: 'Lomtik Wallet',
    industry: 'Fintech, payments',
    role: ['Architecture', 'Python / FastAPI backend', 'React Mini App', 'aiogram bots', 'Payment provider integration', 'VPS deployment'],
    intro: [
      'Lomtik Wallet opens right inside Telegram as a mini app. A user tops up a ruble balance with Telegram Stars or a USDT transfer and pays from it by SBP QR code in shops and on websites. The same balance funds virtual cards for paying foreign services and buying through Apple Pay and Google Pay.',
      'The project has three parts: the Mini App where the whole wallet lives, the @lomtikwallet_bot bot that opens the app and sends notifications, and a service bot the owner uses to run the service without a separate admin panel.',
    ],
    sections: [
      {
        heading: 'What the wallet does',
        paragraphs: [
          'From the first /start the user taps "Open wallet" and sees the balance right away: no sign-up or password, login goes through the Telegram account.',
        ],
        list: [
          'Top-ups with Telegram Stars and USDT (TRC-20), with the rate and markup calculated before payment',
          'SBP QR code payments: camera scanner, link or screenshot from the gallery',
          'Virtual Visa and Mastercard cards: issue, top up, withdraw, freeze, card details on request',
          'Apple Pay and Google Pay codes arrive as a bot message',
          'Fee-free transfers between users by @username',
          'History with categories and a monthly spending chart',
          'Star refunds under Telegram rules and a /paysupport command',
        ],
      },
      {
        heading: 'Service bot',
        paragraphs: [
          'Instead of a web admin panel, the owner runs the service from Telegram. The bot menu has income reports for today, yesterday, 7 and 30 days, reconciliation of user balances against the provider balance, markup and limit settings, user search by @username with operation history and manual decisions on disputed payments. A card can also be gifted to a user from here.',
          'The bot alerts admins on its own if the provider stops responding, the card account runs low or the USDT rate disappears, and writes again once everything is back.',
        ],
      },
      {
        heading: 'Reliability',
        paragraphs: [
          'Payment operations are protected from double charges with idempotency keys. Statuses arrive through provider webhooks, and a background worker re-checks them by polling if a webhook gets lost. If the external rate is unavailable, the app blocks only the operations that need it and tells the user why. The backend is covered by 305 tests, the frontend by 89.',
        ],
      },
    ],
    faq: [
      { q: 'What stack does the project use?', a: 'The backend is Python and FastAPI, the bots run on aiogram 3, the database is PostgreSQL with SQLAlchemy and Alembic migrations. The Mini App is React 19 and TypeScript built with Vite. Everything runs in Docker on a VPS behind Caddy with automatic HTTPS.' },
      { q: 'How do payments work?', a: 'SBP payments, USDT intake and card issuing go through the payment provider API. The user balance is kept in rubles in our own database, and every operation first reserves the amount and charges it only after the provider confirms.' },
      { q: 'Does the user need to sign up?', a: 'No. The Mini App receives signed Telegram data, the server verifies the signature and identifies the user by Telegram ID.' },
    ],
  },
  '19ib': {
    slug: '19ib',
    metaTitle: '19 Independent Battle: full-stack rap battle tournament platform',
    metaDescription:
      'Full-stack platform for 19 Independent Battle, the largest annual rap battle on Hip-Hop.ru. Track submission, anonymous judging, bracket generation, ratings, anti-cheat likes, custom audio player with CDN streaming. React 18, Bun + Fastify, PostgreSQL, Docker, GitHub Actions.',
    keywords: 'rap battle platform, hip-hop competition website, music battle app, react fastify platform, anonymous judging system, open prize pool, russian rap battle, docker github actions deploy',
    h1: '19 Independent Battle: full-stack platform for the largest Russian-language rap battle',
    tagline: 'Track submission, anonymous judging, bracket generation, CDN audio streaming. Full tournament lifecycle on one platform.',
    category: 'Web platform · Music · Competition',
    year: '2026',
    client: '19 Independent Battle / Hip-Hop.ru',
    industry: 'Music / Entertainment',
    role: ['Architecture', 'Frontend', 'Backend', 'DevOps', 'CI/CD'],
    intro: [
      '19 Independent Battle is the most iconic annual rap battle in the Russian-language hip-hop scene, run on Hip-Hop.ru. The platform handles the full lifecycle of a tournament season: round creation, track submission, anonymous judging, bracket generation, leaderboards, likes and a growing open prize pool.',
    ],
    sections: [
      {
        heading: 'Key features',
        paragraphs: [
          'Five user roles (artist, judge, moderator, admin, viewer) each see a different interface. Judges score blindly: no names, no avatars. The bracket is generated automatically once qualifying scores are in.',
        ],
        list: [
          'Multi-role system: artist / judge / moderator / admin / viewer',
          'Round types: solo qualifying rounds and head-to-head battles',
          'Anonymous judging: judges score without seeing participant identity',
          'Automatic bracket generation from qualifying results',
          'Custom audio player: track queue, prev/next, progressive HTTP range streaming',
          'Anti-cheat like system: verified email + rate-limit + reCAPTCHA v3',
          'Rich-text blog (TipTap), avatar cropping, Excel export',
          'Open prize pool growing through the season',
        ],
      },
      {
        heading: 'Frontend stack',
        paragraphs: [
          'React 18 + TypeScript + Vite 6. UI built on Radix UI primitives with a shadcn/ui approach and Tailwind CSS v4. Motion for animations, Recharts for stats, TipTap for the blog editor, DOMPurify for HTML sanitization, Sonner for toasts.',
        ],
      },
      {
        heading: 'Backend stack',
        paragraphs: [
          'Bun runtime + Fastify 5 + TypeScript. PostgreSQL with Drizzle ORM for type-safe migrations and queries. JWT auth (jose), VK ID OAuth, reCAPTCHA v3. File uploads via @fastify/multipart to S3-compatible storage (Timeweb). music-metadata for track duration. Email verification via Nodemailer/AWS SES. node-cron for scheduled tasks, Zod for validation.',
        ],
      },
      {
        heading: 'Infrastructure',
        paragraphs: [
          'Docker + Docker Compose (backend, frontend, PostgreSQL, Caddy). Caddy as reverse-proxy with automatic HTTPS via Let\'s Encrypt. GitHub Actions CI/CD: builds Docker images on runners, pushes to GHCR, deploys to VPS via SSH pull (no builds on the server). S3 + CDN (Timeweb) for audio delivery with edge caching. Ubuntu VPS with log rotation, container memory limits and healthchecks.',
        ],
      },
    ],
    faq: [
      { q: 'What is 19 Independent Battle?', a: 'An annual rap battle hosted on Hip-Hop.ru, one of the oldest Russian-language hip-hop communities. Participants submit original tracks, judges score them anonymously, and the winner takes the open prize pool.' },
      { q: 'Why anonymous judging?', a: 'Without names or avatars, judges evaluate the track itself rather than the reputation of the artist. This reduces bias and makes the competition fairer, especially for lesser-known participants.' },
      { q: 'How does audio streaming work?', a: 'Tracks are stored in S3-compatible storage and served via CDN with HTTP range requests. The custom player fetches only the portion currently needed, which cuts load time significantly on slow connections.' },
      { q: 'Can a similar competition platform be built?', a: 'Yes, the architecture fits sports, music, creative and academic competitions. Anonymous judging, bracket generation and role-based access are reusable patterns. Estimate from 200 000 ₽ depending on scope.' },
    ],
  },
  'botyan-tg-bot': {
    slug: 'botyan-tg-bot',
    metaTitle: 'botyan.dev bot: Telegram lead-gen bot on Python + aiogram',
    metaDescription:
      "Developer's own Telegram bot that sells services 24/7: services menu, dialog-style cost calculator, cases, FAQ, lead capture. Python, aiogram, SQLite, systemd.",
    keywords: 'telegram bot python, aiogram bot, lead generation bot, fsm bot calculator, sqlite telegram bot, systemd python bot, telegram bot for services',
    h1: 'botyan.dev bot: my own lead-generation Telegram bot',
    tagline: 'A bot that sells my services instead of me. Menu, calculator, cases, FAQ, lead capture',
    category: 'Telegram bot · Lead generation',
    year: '2026',
    client: 'Own project (Dmitry Botyan)',
    industry: 'Web development',
    role: ['Architecture', 'Backend', 'Bot logic', 'Server deployment'],
    intro: [
      'A bot for botyan.dev that works as a 24/7 lead-generation channel: greets visitors, walks them through services and prices, runs a step-by-step cost calculator and collects requests.',
    ],
    sections: [
      {
        heading: 'What it does',
        paragraphs: [
          'Five sections via a reply keyboard: services with tier breakdowns, FSM-based cost calculator, portfolio cases, 10-item FAQ and a contact form. Submitted requests are saved to SQLite and instantly forwarded to my Telegram with full context.',
        ],
        list: [
          'Inline service catalog with deep links to the website landings',
          '3-step calculator with attached estimate that travels with the lead',
          'Portfolio cases with live links',
          'Paginated FAQ with 10 typical questions',
          'Lead capture with instant Telegram notification',
          'Linter-clean code, deploys with one rsync command',
        ],
      },
      {
        heading: 'Stack',
        paragraphs: [
          'Python 3.12 + aiogram 3 for the bot framework, aiosqlite for async DB access, python-dotenv for config. Hosted on a TimeWeb VPS in Russia as a systemd service with auto-restart.',
        ],
      },
    ],
    faq: [
      { q: 'Why a bot if there is already a website?', a: 'A bot covers users who prefer Telegram over web forms, which in Russia is a large share. It also runs 24/7 and replies instantly, while web forms feel more committal.' },
      { q: 'What does a similar bot cost?', a: 'A bot like this with a database, FSM, menus and lead capture costs from 45 to 90 thousand rubles to build under contract. See the Telegram bots service page for tiers.' },
      { q: 'Where does the bot live?', a: 'On the same VPS as the website, isolated as its own systemd service. Restarts automatically on failure, logs everything via journalctl.' },
    ],
  },
  'opengrok-bot': {
    slug: 'opengrok-bot',
    metaTitle: 'OpenGrok: AI assistant in Telegram with Grok API integration',
    metaDescription:
      'Telegram bot with xAI Grok integration: live web search in answers, image analysis, voice message recognition, auto-named conversation threads. Python + aiogram.',
    keywords: 'grok api telegram bot, xai grok bot, ai assistant telegram, telegram bot with web search, voice telegram bot, image analysis bot, ai integration',
    h1: 'OpenGrok: AI assistant in Telegram on Grok API',
    tagline: 'Bot with xAI Grok integration: web search, voice messages, image analysis, auto-named threads',
    category: 'AI assistant · API integration',
    year: '2025',
    client: 'Own product',
    industry: 'AI / Productivity',
    role: ['Architecture', 'Backend', 'AI integration', 'Voice pipeline'],
    coAuthors: [
      { name: 'Artem Todor', url: 'https://art0tod.com', role: 'Co-author' },
    ],
    intro: [
      'A Telegram bot that wraps the xAI Grok API into a convenient daily assistant. Answers questions with automatic web search, accepts text, voice messages and images, and organises conversations into auto-named threads.',
    ],
    sections: [
      {
        heading: 'What it does',
        paragraphs: [
          'OpenGrok turns Telegram into a working AI workspace: ask a question and get an answer backed by live web search with source links; send a voice message and it transcribes and answers; send a photo for analysis; each new conversation becomes a separate thread that the bot renames based on the topic.',
        ],
        list: [
          'Answers with automatic web search and citations',
          'Deep research on complex topics',
          'Image generation and editing',
          'Voice message recognition (speech-to-text)',
          'Image analysis from uploaded photos',
          'Threads with auto-generated titles',
        ],
      },
      {
        heading: 'Stack',
        paragraphs: [
          'Python + aiogram for the Telegram side, xAI Grok API for the AI brain with built-in web search, speech-to-text for voice. Multi-thread architecture so each conversation has its own context and name.',
        ],
      },
    ],
    faq: [
      { q: 'Why Grok and not ChatGPT?', a: 'Grok has built-in real-time web search out of the box, fewer integrations needed. For users who want fresh answers (news, weather, prices), this matters.' },
      { q: 'How do auto-named threads work?', a: 'After the first message in a new thread, the bot asks Grok to generate a short topic name based on the user query, then renames the thread via the Telegram API. Makes navigation in chat list much cleaner.' },
      { q: 'Can a similar AI integration be built into my website or bot?', a: 'Yes, this is a common service. AI assistant on a site or in a bot costs from 30 to 120 thousand rubles depending on scenario. See the AI integrations article in the blog.' },
    ],
  },
  'zotova-portfolio': {
    slug: 'zotova-portfolio',
    metaTitle: 'Anastasiia Zotova portfolio: React + Vite case study',
    metaDescription:
      'Personal portfolio for a brand manager. Custom React app with scrapbook aesthetic, smooth animations and zero-template feel. Built on React, Vite, TypeScript.',
    keywords: 'react portfolio, vite portfolio, custom portfolio site, scrapbook portfolio, brand manager website, personal site react',
    h1: 'Personal portfolio for a brand manager',
    tagline: 'Custom React + Vite portfolio with scrapbook aesthetic',
    category: 'Personal portfolio',
    year: '2025',
    client: 'Anastasiia Zotova',
    industry: 'Brand management',
    role: ['UI/UX design', 'Frontend development', 'Animations', 'Deploy'],
    intro: [
      'Anastasiia is a brand manager who needed a portfolio that visually screamed her personality, not another minimalist template. The task was a site that looks bespoke, loads fast and lets her update content herself.',
    ],
    sections: [
      {
        heading: 'What was needed',
        paragraphs: [
          'A portfolio that stands out from typical Behance-clone templates. Visual style with a scrapbook feel: textures, tilted photos, hand-drawn elements. Animations on scroll that surprise but do not slow the site down.',
        ],
      },
      {
        heading: 'What was built',
        paragraphs: [
          'A custom single-page React app with smooth scroll, parallax effects and lazy-loaded media. Each section feels assembled by hand. The CSS animations are tuned not to break performance on mobile.',
        ],
        list: [
          'Custom design tailored to her brand',
          'Smooth scroll animations and parallax',
          'Lazy loading of heavy images',
          'Mobile-first responsive layout',
          'Deployed on Vercel for zero-config CI',
        ],
      },
    ],
    faq: [
      { q: 'How long did the project take?', a: 'About 3 weeks from kickoff to deploy, including iterations on the visual style.' },
      { q: 'Why React and not Tilda for a portfolio?', a: 'Tilda would have given a generic feel and limited custom animations. The brief asked for a bespoke look that justified a code-based build.' },
    ],
  },
  'dreamyvoice': {
    slug: 'dreamyvoice',
    metaTitle: 'DreamyVoice: Next.js platform for an anime dubbing team',
    metaDescription:
      'A platform for an anime dubbing team: title catalog, release pages with player, favorites, random pick, editor admin. Built on Next.js, Prisma, PostgreSQL.',
    keywords: 'next.js platform, anime catalog site, custom cms next.js, anime dubbing platform, react streaming site',
    h1: 'Platform for an anime dubbing team',
    tagline: 'Next.js catalog with admin panel, player and favorites',
    category: 'Web platform',
    year: '2025',
    client: 'DreamyVoice',
    industry: 'Entertainment',
    role: ['Architecture', 'Frontend', 'Backend', 'Admin panel', 'Deploy'],
    intro: [
      'DreamyVoice is an anime dubbing team that needed a real platform, not a blog. Editors had to add titles and episodes themselves, viewers had to find releases fast and watch right on the site.',
    ],
    sections: [
      {
        heading: 'The brief',
        paragraphs: [
          'Build a catalog of titles where users browse, filter, mark favorites and play episodes inline. The team needed an admin where editors with no tech background could publish updates daily.',
        ],
      },
      {
        heading: 'What was built',
        paragraphs: [
          'Next.js app with server-side rendering for fast initial loads and good indexing. PostgreSQL for the catalog, Prisma for type-safe data access. Editor admin with role-based access so different team members only see what they need.',
        ],
        list: [
          'Title catalog with filters and search',
          'Release pages with built-in player',
          'Favorites and random title pick',
          'Custom admin panel for editors',
          'Role-based access control',
          'Image optimization and lazy loading',
        ],
      },
    ],
    faq: [
      { q: 'Why Next.js and not WordPress?', a: 'WordPress would have struggled with custom data models and the inline player UX. Next.js gave full control over the data layer and a faster, more app-like experience.' },
      { q: 'How is the admin protected?', a: 'Role-based authentication: only invited editors can sign in, with separate permission scopes for editors and admins.' },
    ],
  },
  'ramki-magazine': {
    slug: 'ramki-magazine',
    metaTitle: 'RAMKI Magazine: custom WordPress theme for business journal',
    metaDescription:
      'Business online magazine on WordPress with custom theme and Elementor: issue archive, multi-section ecosystem, newsletter signup. Editor-friendly CMS.',
    keywords: 'wordpress magazine theme, elementor custom theme, online journal wordpress, business magazine site, custom wordpress development',
    h1: 'Business online magazine on WordPress',
    tagline: 'Custom theme, Elementor builder, issue archive and newsletter',
    category: 'Online magazine',
    year: '2025',
    client: 'RAMKI Magazine',
    industry: 'Media',
    role: ['Custom WordPress theme', 'Elementor integration', 'CMS architecture'],
    intro: [
      'A business online magazine that needed editorial speed without sacrificing brand identity. The editors had to publish daily and assemble feature pages without a developer.',
    ],
    sections: [
      {
        heading: 'The goal',
        paragraphs: [
          'A magazine that looks bespoke but lives on a CMS the editors already know. Visual rhythm consistent across categories, fast loading, clean reading experience.',
        ],
      },
      {
        heading: 'What was built',
        paragraphs: [
          'Custom WordPress theme tailored to the brand, integrated with Elementor so editors can compose feature pages without code. Issue archive, multi-section ecosystem, newsletter signup with audience segmentation.',
        ],
        list: [
          'Custom theme matching the brand',
          'Elementor integration for non-tech editors',
          'Issue archive with rich filters',
          'Newsletter signup with segmentation',
          'Performance optimization for media-heavy pages',
        ],
      },
    ],
    faq: [
      { q: 'Why WordPress and not a custom CMS?', a: 'WordPress with Elementor lets editors publish daily without depending on a developer. For a media product, editorial speed beats theoretical performance gains of a custom stack.' },
      { q: 'How fast does it load with media?', a: 'Image optimization, lazy loading and selective caching keep load times competitive even with rich feature pages.' },
    ],
  },
  'ramki-bot': {
    slug: 'ramki-bot',
    metaTitle: 'RAMKI Magazine Telegram Bot: RAMKI 500 Project and Media Resources',
    metaDescription:
      'Telegram bot for the RAMKI federal business magazine. Application flow for the RAMKI 500 project uniting 500 entrepreneurs, magazine media resources and subscriber materials.',
    keywords: 'ramki magazine bot, telegram bot for magazine, ramki 500 project, business magazine bot, aiogram telegram bot, python telegram bot',
    h1: 'Telegram bot for RAMKI business magazine',
    tagline: 'Application flow for RAMKI 500, media resources and subscriber gifts in one bot',
    category: 'Telegram bot',
    year: '2025',
    client: 'RAMKI Magazine',
    industry: 'Business media',
    role: ['Bot architecture', 'Python / aiogram development', 'Content flow design', 'VPS deployment'],
    intro: [
      'RAMKI is a federal business magazine covering entrepreneurs, executives and innovators. The bot serves as the primary entry point for the magazine\'s digital funnel: it routes readers to the RAMKI 500 project, the media catalog and subscriber rewards.',
    ],
    sections: [
      {
        heading: 'What the bot does',
        paragraphs: [
          'From the very first /start the user sees a clean menu with three paths: a secret gift for new subscribers, information about the RAMKI 500 project and access to media resources. Each path is a conversation flow, not a wall of text.',
        ],
        list: [
          'Onboarding flow with a subscriber gift on /start',
          'RAMKI 500 application flow: project info, author list, participation request',
          'Media resources section: links to issues, social channels, editorial contacts',
          'PostgreSQL storage for subscriber data and application tracking',
          'Admin notifications for new applications',
        ],
      },
      {
        heading: 'RAMKI 500 project',
        paragraphs: [
          'RAMKI 500 is a large-scale publication bringing together 500 leading entrepreneurs, experts, top managers and public figures across five themed journals of 100 people each. Total print run: 5 000 copies. Cumulative target audience: 15 million. The bot handles the entire application and pre-screening flow for participation.',
        ],
      },
    ],
    faq: [
      { q: 'What stack does the bot use?', a: 'Python with the aiogram framework, PostgreSQL for data storage, Redis for session state. Deployed on a VPS as a systemd service with automatic restarts.' },
      { q: 'How are applications processed?', a: 'When a user submits an application through the bot, the data is saved to PostgreSQL and the editorial team receives an instant notification in a separate admin Telegram group.' },
    ],
  },
}

const ru: Record<string, ProjectDetail> = {
  'legal-intake-bot': {
    slug: 'legal-intake-bot',
    shareImage: '/og/legal-intake-bot.jpg',
    year: '2026',
    metaTitle: 'Telegram-бот для приёма заявок юристу',
    metaDescription: 'Как я связал первичный опрос клиента в Telegram с работой юриста. Бот уточняет детали спора, собирает документы и передаёт заявку в группу по делу.',
    keywords: 'Telegram-бот для юриста, приём заявок, автоматизация юридической практики, опрос клиента, защита прав потребителей',
    h1: 'Как юрист получает заявку вместе с документами',
    tagline: 'Клиент может начать с голосового сообщения. К первой беседе у юриста уже есть история спора, суммы и файлы.',
    category: 'Telegram-бот',
    client: 'Частная юридическая практика',
    industry: 'Защита прав потребителей',
    role: ['Проектирование диалога', 'Разработка на Python', 'Интеграция с Telegram', 'Передача заявок в рабочие группы'],
    intro: [
      '«Кухню оплатил, а её так и не установили. Что делать?» Из первого сообщения понятна проблема. Для разговора с клиентом юристу ещё нужны дата из договора, сумма оплаты и ответ исполнителя на претензию.',
      'Я разработал бота, который собирает эти сведения в переписке и передаёт их юристу вместе с файлами. На иллюстрациях показан вымышленный пример.',
    ],
    sections: [
      {
        heading: 'Что бот уточняет у клиента',
        paragraphs: [
          'Сначала бот объясняет, кто получит заявку и как будут обрабатываться материалы. После согласия клиент описывает ситуацию текстом или голосом.',
          'Бот выделяет факты из рассказа и подбирает вопросы по типу спора. Если клиент уже назвал сумму и дату, можно сразу уточнить, направлял ли он претензию и чего хочет добиться. Для спора с подрядчиком и для задержки рейса вопросы разные.',
        ],
      },
      {
        heading: 'Что видит юрист',
        paragraphs: [
          'В нашем примере клиент заплатил 180 000 рублей и хочет вернуть деньги. Юрист видит сумму оплаты, срок установки, сведения о претензии и список приложений. Рядом с краткой сводкой остаётся исходный рассказ клиента.',
          'Если сведений достаточно для расчёта, бот показывает его отдельными строками. Оценку проверяет юрист.',
        ],
      },
      {
        heading: 'Как заявка становится делом',
        paragraphs: [
          'Когда юрист нажимает «Взять в работу», подключённый аккаунт Telegram создаёт отдельную группу. В ней появляются карточка, документы и второй бот, который помогает вести дело.',
          'Если часть файлов перенести не удалось, юрист видит их названия и может повторить передачу.',
        ],
      },
    ],
    results: [
      'В одном сообщении юрист видит запрос клиента, контакты и перечень документов.',
      'Договор и чек переходят в рабочую группу. Клиенту не приходится присылать их повторно.',
    ],
    faq: [
      {
        q: 'Можно ли надиктовать всю историю голосом?',
        a: 'Да. Бот расшифрует запись и уточнит сведения, которых не хватает для заявки.',
      },
      {
        q: 'Что произойдёт, если клиент не помнит дату?',
        a: 'Вопрос можно пропустить. Точную дату юрист сможет сверить с договором.',
      },
      {
        q: 'Кто решает, брать ли дело?',
        a: 'Решение принимает юрист после просмотра заявки. Группа создаётся по его команде.',
      },
    ],
  },
  'legal-case-assistant': {
    slug: 'legal-case-assistant',
    shareImage: '/og/legal-case-assistant.jpg',
    year: '2026',
    metaTitle: 'ИИ-ассистент в Telegram для ведения судебных дел',
    metaDescription: 'Как команда юристов ведёт дело в Telegram. Ассистент разбирает записи заседаний, предлагает поручения, готовит черновики в Word и напоминает о сроках.',
    keywords: 'ИИ-ассистент юриста, Telegram-бот, расшифровка судебных заседаний, контроль сроков, подготовка документов, задачи в Telegram',
    h1: 'Как превратить запись заседания в задачи для команды',
    tagline: 'Юрист диктует итоги в рабочую группу, проверяет дату и исполнителей, затем подтверждает план.',
    category: 'ИИ-ассистент в Telegram',
    client: 'Частная юридическая практика',
    industry: 'Судебная работа',
    role: ['Архитектура приложения', 'Разработка на Python', 'Распознавание речи и документов', 'Интеграция языковых моделей', 'Развёртывание на сервере'],
    intro: [
      'После заседания у юриста на телефоне остаётся запись разговора. Команде нужно знать, когда вернуться в суд, кто проверит расчёт и какие документы подготовить.',
      'Я разработал ассистента, который работает в Telegram рядом с перепиской и файлами дела. В галерее продолжается вымышленная история клиента, который обратился через бота для приёма заявок.',
    ],
    sections: [
      {
        heading: 'Как команда проверяет итоги',
        paragraphs: [
          'В группу можно отправить запись целиком или коротко надиктовать результат. В нашем примере суд перенёс слушание на 21 января, а до него Анне нужно сверить расчёт.',
          'Ассистент предлагает план. Юрист отвечает на сообщение с просьбой перенести задачу на 14 января к 16:00. Дата заседания остаётся прежней. Только после подтверждения бот обновляет карточку дела и назначает задачу.',
        ],
      },
      {
        heading: 'Что происходит с документами',
        paragraphs: [
          'У каждой темы своя переписка и свои материалы. Бот читает PDF, распознаёт текст на фотографиях, находит даты и показывает их юристу для проверки.',
          'Команда может использовать собственный образец документа. Ассистент готовит черновик в Word, а замечания о недостающих сведениях присылает отдельно.',
        ],
      },
      {
        heading: 'Как сохранить порядок в группе',
        paragraphs: [
          'После загрузки обычного файла достаточно реакции бота. Если документ требует действий, появляется короткое уведомление. Команда открывает карточку дела по запросу и раскрывает подробности в том же сообщении.',
          'Поручение можно дать и без заседания, текстом или голосом. Бот напоминает исполнителю о сроке, сообщает о выполнении в группе и отмечает автора задачи при просрочке.',
        ],
      },
    ],
    results: [
      'Дату слушания и поручения команда сверяет по одному сообщению.',
      'Для каждой задачи видны исполнитель и срок. Отметить выполнение можно в той же группе.',
      'Юрист получает редактируемый файл Word для проверки.',
    ],
    faq: [
      {
        q: 'Нужна ли полная запись заседания?',
        a: 'Достаточно голосового сообщения с итогами. Можно также отправить аудио или видео заседания.',
      },
      {
        q: 'Что делать, если бот неверно распознал дату?',
        a: 'Автор отвечает на предложенный план с уточнением и проверяет новую версию. Можно отменить план. Расшифровка останется в теме.',
      },
      {
        q: 'Как работают напоминания?',
        a: 'Бот напоминает о задаче за сутки и за час с учётом часов тишины. Если задача осталась открытой после указанной минуты, бот сообщает о просрочке.',
      },
    ],
  },
  'lomtik-wallet': {
    slug: 'lomtik-wallet',
    metaTitle: 'Lomtik Wallet: платёжный кошелёк в Telegram Mini App | Кейс',
    metaDescription:
      'Кошелёк внутри Telegram: пополнение звёздами и USDT, оплата по QR-коду СБП, виртуальные карты Visa и Mastercard с Apple Pay. Mini App на React, два бота на aiogram, бэкенд на FastAPI и PostgreSQL.',
    keywords: 'telegram mini app кошелёк, платёжный бот telegram, разработка telegram mini app, оплата по сбп в telegram, виртуальные карты в telegram, telegram stars оплата, fastapi aiogram',
    h1: 'Платёжный кошелёк в Telegram',
    tagline: 'Пополнение звёздами и криптовалютой, оплата по СБП и виртуальные карты в одном мини-приложении',
    category: 'Telegram Mini App + 2 бота',
    year: '2026',
    client: 'Lomtik Wallet',
    industry: 'Финтех, платежи',
    role: ['Архитектура', 'Бэкенд на Python / FastAPI', 'Mini App на React', 'Боты на aiogram', 'Интеграция с платёжным провайдером', 'Деплой на VPS'],
    intro: [
      'Lomtik Wallet открывается прямо в Telegram как мини-приложение. Пользователь пополняет баланс в рублях звёздами Telegram или переводом USDT и платит с него по QR-коду СБП в магазинах и на сайтах. С того же баланса выпускаются виртуальные карты для оплаты зарубежных сервисов и покупок через Apple Pay и Google Pay.',
      'Проект состоит из трёх частей: Mini App, где живёт весь кошелёк, бот @lomtikwallet_bot, который открывает приложение и присылает уведомления, и служебный бот, через который владелец ведёт сервис без отдельной админки.',
    ],
    sections: [
      {
        heading: 'Что умеет кошелёк',
        paragraphs: [
          'С первого /start пользователь нажимает «Открыть кошелёк» и сразу видит баланс: регистрация и пароль не нужны, вход через аккаунт Telegram.',
        ],
        list: [
          'Пополнение звёздами Telegram и в USDT (TRC-20) с курсом и наценкой, рассчитанными до оплаты',
          'Оплата по QR-коду СБП: сканер камеры, ссылка или скриншот из галереи',
          'Виртуальные карты Visa и Mastercard: выпуск, пополнение, вывод, заморозка, реквизиты по запросу',
          'Коды для Apple Pay и Google Pay приходят сообщением в бот',
          'Переводы между пользователями по @username без комиссии',
          'История с категориями и диаграммой расходов по месяцам',
          'Возврат звёзд по правилам Telegram и команда /paysupport',
        ],
      },
      {
        heading: 'Служебный бот',
        paragraphs: [
          'Вместо веб-админки владелец управляет сервисом из Telegram. В меню бота отчёт о доходе за сегодня, вчера, 7 и 30 дней, сверка балансов пользователей с остатком у провайдера, настройка наценок и лимитов, поиск пользователя по @username с историей операций и ручными решениями по спорным оплатам. Отсюда же можно подарить пользователю карту.',
          'Бот сам пишет админам, если провайдер не отвечает, кончаются деньги на счёте карт или пропал курс USDT, и пишет ещё раз, когда всё восстановилось.',
        ],
      },
      {
        heading: 'Надёжность',
        paragraphs: [
          'Платёжные операции защищены от двойного списания ключами идемпотентности. Статусы приходят вебхуками от провайдера, а фоновый воркер перепроверяет их опросом, если вебхук потерялся. Если внешний курс недоступен, приложение блокирует только операции, которым нужен курс, и объясняет это пользователю. Бэкенд покрыт 305 тестами, фронтенд 89.',
        ],
      },
    ],
    faq: [
      { q: 'Какой стек использует проект?', a: 'Бэкенд на Python и FastAPI, боты на aiogram 3, база PostgreSQL с SQLAlchemy и миграциями Alembic. Mini App на React 19 и TypeScript, собран Vite. Всё работает в Docker на VPS за Caddy с автоматическим HTTPS.' },
      { q: 'Как устроены платежи?', a: 'Оплаты по СБП, приём USDT и выпуск карт идут через API платёжного провайдера. Баланс пользователя ведётся в рублях в своей базе, каждая операция сначала резервирует сумму и списывает её только после подтверждения провайдера.' },
      { q: 'Нужна ли пользователю регистрация?', a: 'Нет. Mini App получает подписанные данные Telegram, сервер проверяет подпись и узнаёт пользователя по Telegram ID.' },
    ],
  },
  '19ib': {
    slug: '19ib',
    metaTitle: '19 Независимый Баттл: полнофункциональная платформа для рэп-турнира | Кейс',
    metaDescription:
      'Платформа для 19 Независимого Баттла, крупнейшего рэп-баттла на Hip-Hop.ru. Подача треков, анонимное судейство, баттл-сетка, рейтинги, античит-лайки, кастомный аудиоплеер с CDN-стримингом. React 18, Bun + Fastify, PostgreSQL, Docker, GitHub Actions.',
    keywords:
      'платформа рэп-баттл, сайт музыкального конкурса, хип-хоп баттл, react fastify платформа, анонимное судейство, открытый призовой фонд, 19 независимый баттл, hip-hop.ru, docker github actions деплой',
    h1: '19 Независимый Баттл: платформа для крупнейшего рэп-турнира в русском хип-хопе',
    tagline:
      'Подача треков, анонимное судейство, баттл-сетка и CDN-стриминг аудио. Полный жизненный цикл турнира на одной платформе.',
    category: 'Веб-платформа · Музыка · Соревнование',
    year: '2026',
    client: '19 Независимый Баттл / Hip-Hop.ru',
    industry: 'Музыка / Развлечения',
    role: ['Архитектура', 'Frontend', 'Backend', 'DevOps', 'CI/CD'],
    intro: [
      '19 Независимый Баттл, самое известное ежегодное событие в русскоязычном хип-хопе на Hip-Hop.ru. Платформа закрывает полный жизненный цикл турнирного сезона: создание раундов, приём треков, анонимное судейство, автоматическая баттл-сетка, лидерборды, лайки и открытый призовой фонд.',
    ],
    sections: [
      {
        heading: 'Ключевые фичи',
        paragraphs: [
          'Пять ролей (артист, судья, модератор, админ, зритель): у каждого свой интерфейс. Судьи оценивают треки вслепую: без имён и аватаров, только звук. Баттл-сетка формируется автоматически по результатам отбора.',
        ],
        list: [
          'Многоролевая система: артист / судья / модератор / админ / зритель',
          'Типы раундов: сольный отбор и прямые баттлы',
          'Анонимное судейство: судьи не видят личность участника',
          'Автоматическое формирование баттл-сетки по итогам отбора',
          'Кастомный аудиоплеер: очередь треков, prev/next, прогрессивный HTTP range стриминг',
          'Античит-система лайков: верифицированный email + rate-limit + reCAPTCHA v3',
          'Rich-text блог (TipTap), кроп аватаров, экспорт в Excel',
          'Открытый призовой фонд, растущий в течение сезона',
        ],
      },
      {
        heading: 'Фронтенд',
        paragraphs: [
          'React 18 + TypeScript + Vite 6. UI на Radix UI с подходом shadcn/ui и Tailwind CSS v4. Motion для анимаций, Recharts для графиков и статистики, TipTap как rich-text редактор блога, DOMPurify для санитизации HTML, Sonner для тостов.',
        ],
      },
      {
        heading: 'Бэкенд',
        paragraphs: [
          'Bun как рантайм + Fastify 5 + TypeScript. PostgreSQL с Drizzle ORM для типобезопасных миграций и запросов. JWT-аутентификация (jose), VK ID OAuth, reCAPTCHA v3. Загрузка файлов через @fastify/multipart в S3-совместимое хранилище Timeweb. music-metadata для определения длительности треков. Email-верификация через Nodemailer/AWS SES, node-cron, Zod для валидации.',
        ],
      },
      {
        heading: 'Инфраструктура',
        paragraphs: [
          'Docker + Docker Compose (backend, frontend, PostgreSQL, Caddy). Caddy как reverse-proxy с автоматическим HTTPS через Let\'s Encrypt. GitHub Actions CI/CD: сборка Docker-образов на раннерах, пуш в GHCR, деплой на VPS через SSH только как pull (сборки на сервере нет). S3 + CDN (Timeweb) для раздачи аудио с edge-кэшированием. Ubuntu VPS с ротацией логов, лимитами памяти контейнеров и healthchecks.',
        ],
      },
    ],
    faq: [
      {
        q: 'Что такое 19 Независимый Баттл?',
        a: 'Ежегодный рэп-баттл на Hip-Hop.ru, одном из старейших русскоязычных хип-хоп сообществ. Участники сдают оригинальные треки, судьи оценивают анонимно, победитель забирает открытый призовой фонд.',
      },
      {
        q: 'Зачем анонимное судейство?',
        a: 'Без имён и аватаров судья оценивает трек сам по себе, а не репутацию артиста. Это снижает предвзятость и делает конкурс честнее, особенно для малоизвестных участников.',
      },
      {
        q: 'Как работает стриминг аудио?',
        a: 'Треки хранятся в S3-совместимом хранилище и отдаются через CDN с HTTP range requests. Кастомный плеер подгружает только нужный фрагмент, что существенно сокращает время начала воспроизведения при медленном соединении.',
      },
      {
        q: 'Можно ли сделать похожую платформу для конкурса?',
        a: 'Да, архитектура подходит для спортивных, музыкальных, творческих и учебных соревнований. Анонимное судейство, автосетка и ролевой доступ: переиспользуемые паттерны. Оценка от 200 000 рублей в зависимости от объёма.',
      },
    ],
  },
  'botyan-tg-bot': {
    slug: 'botyan-tg-bot',
    metaTitle: 'botyan.dev bot: Telegram-бот для лидогенерации на Python + aiogram',
    metaDescription:
      'Собственный Telegram-бот разработчика, который продаёт услуги 24/7: меню услуг, калькулятор в формате диалога, кейсы, FAQ, приём заявок. Python, aiogram, SQLite, systemd.',
    keywords:
      'telegram бот python, aiogram бот, бот для лидогенерации, fsm калькулятор бот, sqlite телеграм бот, systemd python бот, телеграм бот для услуг, бот для заявок',
    h1: 'botyan.dev bot: мой собственный бот для лидогенерации',
    tagline:
      'Бот, который продаёт мои услуги вместо меня. Меню, калькулятор стоимости, кейсы, FAQ, приём заявок прямо в Telegram',
    category: 'Telegram-бот · Лидогенерация',
    year: '2026',
    client: 'Свой проект (Дмитрий Ботян)',
    industry: 'Веб-разработка',
    role: ['Архитектура', 'Backend', 'Логика бота', 'Развёртывание на сервере'],
    intro: [
      'Бот, который работает каналом приёма заявок 24/7 для botyan.dev. Встречает посетителей, проводит по услугам и ценам, помогает рассчитать стоимость в формате пошагового диалога и принимает заявки с уведомлением мне в личку.',
      'Когда задумывал бот, основная цель была закрыть слабое место: «продаёт ботов, а сделанных ботов в портфолио нет». Заодно это полезный инструмент: люди, которым неудобно заполнять веб-формы, пишут в Telegram и сразу получают живую механику с калькулятором.',
    ],
    sections: [
      {
        heading: 'Что закрывает',
        paragraphs: [
          'Пять разделов через reply-клавиатуру: каталог услуг с разбивкой по тарифам, калькулятор стоимости на FSM, кейсы из портфолио, 10 ответов на частые вопросы и форма заявки. Полученные заявки сохраняются в SQLite и мгновенно прилетают мне в личный Telegram с полным контекстом: имя, username, ID пользователя, сообщение, а если до этого был расчёт в калькуляторе - то и параметры с вилкой цены.',
        ],
        list: [
          'Каталог услуг с дип-линками на лендинги услуг на сайте',
          'Калькулятор из 3 шагов с прицеплением расчёта к заявке',
          'Кейсы портфолио с прямыми ссылками на демо',
          'FAQ из 10 типовых вопросов с пагинацией',
          'Приём заявок с мгновенным уведомлением в Telegram',
          'Чистый код, деплой одной командой rsync',
        ],
      },
      {
        heading: 'Стек и архитектура',
        paragraphs: [
          'Python 3.12 + aiogram 3 как фреймворк для бота, aiosqlite для асинхронной работы с базой, python-dotenv для конфига. Хранение заявок и расчётов в SQLite - достаточно лёгко для одиночного бота, мигрировать на Postgres можно позже за полчаса.',
          'Развёрнут на российском VPS как systemd-сервис с автоматическим перезапуском при падении. Логи через journalctl. Обновление кода - одной командой rsync с локального ноутбука, после которой systemd сам перезапускает сервис.',
        ],
      },
      {
        heading: 'Чему полезно научиться на этом проекте',
        paragraphs: [
          'Если хотите похожий бот для своего бизнеса, я разрабатываю их под ключ. Простой бот с приёмом заявок - от 15 тысяч рублей, бот с базой и админкой - от 45 тысяч. Подробности на странице услуги «Разработка Telegram-ботов».',
        ],
      },
    ],
    faq: [
      {
        q: 'Зачем бот, если уже есть сайт?',
        a: 'Бот закрывает аудиторию, которой удобнее общаться в Telegram, а не заполнять веб-форму. В России это значительная доля посетителей. Плюс бот доступен 24/7 и отвечает мгновенно, а веб-форма ощущается более обязывающей.',
      },
      {
        q: 'Сколько стоит подобный бот?',
        a: 'Бот такого уровня с базой данных, FSM-калькулятором, каталогом и приёмом заявок обходится в 45-90 тысяч рублей под ключ с договором. Подробнее на странице услуги.',
      },
      {
        q: 'Где живёт бот?',
        a: 'На том же VPS, что и сайт, изолированным systemd-сервисом. Автоматически перезапускается при падении, все логи через journalctl. Дешёво в обслуживании, надёжно.',
      },
      {
        q: 'Можно ли посмотреть код?',
        a: 'Бот написан под мои задачи, поэтому полностью открыть код пока не планирую. Но логику и архитектуру обсуждаю на бесплатном созвоне, если думаете заказать похожий.',
      },
    ],
  },
  'opengrok-bot': {
    slug: 'opengrok-bot',
    metaTitle: 'OpenGrok: AI-ассистент в Telegram с интеграцией Grok API',
    metaDescription:
      'Telegram-бот с интеграцией xAI Grok: ответы с автоматическим поиском в интернете, анализ изображений, распознавание голосовых, автогенерация названий тем. Python + aiogram.',
    keywords:
      'grok api telegram бот, xai grok бот, ai ассистент telegram, телеграм бот с поиском в интернете, голосовой бот telegram, бот с распознаванием голоса, ии бот для бизнеса, интеграция grok',
    h1: 'OpenGrok: AI-ассистент в Telegram на Grok API',
    tagline:
      'Бот с интеграцией xAI Grok: автопоиск в интернете, голосовые сообщения, анализ фото, автоматические названия тем разговоров',
    category: 'AI-ассистент · Интеграция API',
    year: '2025',
    client: 'Свой продукт',
    industry: 'AI / Продуктивность',
    role: ['Архитектура', 'Backend', 'AI-интеграция', 'Голосовой пайплайн'],
    coAuthors: [
      { name: 'Артём Тодор', url: 'https://art0tod.com', role: 'Со-автор' },
    ],
    intro: [
      'Telegram-бот, который оборачивает xAI Grok API в удобного ежедневного ассистента. Отвечает на вопросы с автоматическим поиском в интернете, принимает текст, голосовые сообщения и фотографии, организует разговоры в темы с автоматическими названиями.',
      'Идея в том, чтобы превратить Telegram в полноценное рабочее пространство для AI: вместо открытия отдельного приложения вы пишете боту, как привычному собеседнику, и получаете развёрнутые ответы с источниками или результатами обработки фото и голоса.',
    ],
    sections: [
      {
        heading: 'Что умеет',
        paragraphs: [
          'OpenGrok закрывает несколько сценариев работы с AI в одном боте. Спросили текстом - получили ответ с автоматическим поиском в интернете и ссылками на источники. Отправили голосовое - бот распознал речь и ответил по делу. Скинули фото - он его проанализировал. Каждый новый разговор оформляется в отдельную тему, название которой бот придумывает сам на основе первого вопроса.',
        ],
        list: [
          'Ответы на вопросы с автоматическим поиском в интернете',
          'Глубокие исследования по сложным темам',
          'Генерация и редактирование изображений',
          'Анализ загруженных фотографий',
          'Распознавание голосовых сообщений (speech-to-text)',
          'Темы разговоров с автоматическими названиями',
        ],
      },
      {
        heading: 'Стек и архитектура',
        paragraphs: [
          'Python + aiogram для Telegram-стороны, xAI Grok API как AI-мозг со встроенным веб-поиском, speech-to-text для голосовых. Многопоточная архитектура с темами Telegram, чтобы каждый разговор имел свой контекст и название.',
          'Автоматическое именование тем работает так: после первого сообщения в новой теме бот просит Grok сгенерировать короткий заголовок по запросу пользователя, потом переименовывает тему через Telegram Bot API. Из-за этого список чатов остаётся читаемым и навигация удобной.',
        ],
      },
      {
        heading: 'Где применимо',
        paragraphs: [
          'Похожую логику с AI-ассистентом я делаю на заказ: для сайтов, ботов поддержки, корпоративных порталов. Подключение Grok, ChatGPT или Claude к вашему продукту - от 30 до 120 тысяч рублей в зависимости от сценария. Подробнее в статье про AI-интеграции в блоге.',
        ],
      },
    ],
    faq: [
      {
        q: 'Почему Grok, а не ChatGPT или Claude?',
        a: 'У Grok из коробки встроен поиск в интернете в реальном времени. Для пользователей, которым важны свежие ответы (новости, погода, цены, актуальные события), это критично. ChatGPT и Claude тоже умеют поиск, но через дополнительные интеграции.',
      },
      {
        q: 'Как работают автоматические названия тем?',
        a: 'После первого сообщения в новой теме бот просит Grok сгенерировать короткое название по запросу пользователя, затем переименовывает тему через Telegram Bot API. В итоге список чатов в Telegram выглядит структурно, навигация удобная.',
      },
      {
        q: 'Можно ли подключить похожую AI-логику к моему сайту или боту?',
        a: 'Да, это одна из услуг. AI-ассистент на сайте или в боте стоит от 30 до 120 тысяч рублей в зависимости от сценария: чат-консультант, умный поиск, генерация контента, обработка заявок. Подробнее в статье про AI-интеграции в блоге.',
      },
      {
        q: 'Безопасно ли отправлять боту фото и голос?',
        a: 'Данные обрабатываются через защищённые API, не хранятся дольше необходимого. Чувствительную информацию (документы, паспорта, медкарты) отправлять не стоит - это общее правило для любых AI-сервисов.',
      },
    ],
  },
  'zotova-portfolio': {
    slug: 'zotova-portfolio',
    metaTitle: 'Портфолио бренд-менеджера: кейс на React + Vite',
    metaDescription:
      'Персональное портфолио для бренд-менеджера. Уникальный React-сайт с эстетикой скрапбукинга, плавными анимациями и без шаблонного вида. React, Vite, TypeScript.',
    keywords: 'персональный сайт на react, портфолио react, портфолио vite, разработка портфолио, сайт визитка react, портфолио без шаблона',
    h1: 'Персональное портфолио для бренд-менеджера',
    tagline: 'Заказное React-приложение со скрапбукинг-эстетикой',
    category: 'Личный сайт',
    year: '2025',
    client: 'Анастасия Зотова',
    industry: 'Бренд-менеджмент',
    role: ['UI/UX дизайн', 'Frontend-разработка', 'Анимации', 'Деплой'],
    intro: [
      'Анастасия бренд-менеджер, ей нужно было портфолио, которое визуально передаёт характер, а не очередной минималистичный шаблон. Задача: уникальный сайт, быстро грузится, удобно обновлять контент.',
      'У бренд-менеджера портфолио это рабочий инструмент: его смотрят потенциальные работодатели и клиенты. Шаблон с биржи фриланса проигрывает по доверию. Поэтому сразу решили делать на коде, с продуманной визуальной идентикой.',
    ],
    sections: [
      {
        heading: 'Что нужно было сделать',
        paragraphs: [
          'Сайт, который выделяется среди типичных Behance-клонов. Визуальный стиль со скрапбукинг-эффектом: текстуры, наклонённые фото, рукописные элементы. Анимации при скролле, которые удивляют, но не тормозят сайт.',
          'Дополнительно: вёрстка под мобильные без потери ощущения «крафта» и быстрый деплой, чтобы можно было показывать новые проекты сразу после их завершения.',
        ],
      },
      {
        heading: 'Что было реализовано',
        paragraphs: [
          'Кастомное одностраничное React-приложение со smooth-скроллом, параллакс-эффектами и ленивой загрузкой медиа. Каждая секция собрана вручную и выглядит как разворот журнала. CSS-анимации выверены так, чтобы не убивать производительность на мобильных.',
        ],
        list: [
          'Уникальный дизайн под её бренд',
          'Плавные анимации при скролле и параллакс',
          'Ленивая загрузка тяжёлых изображений',
          'Mobile-first адаптивная вёрстка',
          'Деплой на Vercel с автоматическим CI',
        ],
      },
      {
        heading: 'Стек и почему такой',
        paragraphs: [
          'React + Vite + TypeScript. Vite для быстрой сборки и горячей перезагрузки в разработке. TypeScript защищает от опечаток и облегчает рефакторинг. Vercel для деплоя: коммит в GitHub автоматически разворачивает обновление за минуту.',
        ],
      },
    ],
    faq: [
      { q: 'Сколько времени заняла разработка?', a: 'Около 3 недель от старта до деплоя, включая итерации по визуальному стилю.' },
      { q: 'Почему React, а не Tilda для портфолио?', a: 'Tilda дала бы шаблонный вид и ограничила в анимациях. Бриф требовал кастомного ощущения, оправдывающего разработку на коде.' },
      { q: 'Сколько стоит такой сайт?', a: 'Аналогичное портфолио на React в 2026 году обходится в 60-120 тысяч рублей в зависимости от сложности анимаций и контента.' },
    ],
  },
  'dreamyvoice': {
    slug: 'dreamyvoice',
    metaTitle: 'DreamyVoice: платформа для команды озвучки на Next.js | Кейс',
    metaDescription:
      'Платформа для команды аниме-озвучки: каталог тайтлов, страницы релизов с плеером, избранное, рандом, админка для редакторов. Next.js, Prisma, PostgreSQL.',
    keywords: 'разработка платформы next.js, каталог сайт next.js, аниме сайт разработка, плеер на сайте, кастомная админка next.js, prisma postgresql разработка',
    h1: 'Платформа для команды аниме-озвучки',
    tagline: 'Next.js-каталог с админкой, плеером и избранным',
    category: 'Веб-платформа',
    year: '2025',
    client: 'DreamyVoice',
    industry: 'Развлечения',
    role: ['Архитектура', 'Frontend', 'Backend', 'Админ-панель', 'Деплой'],
    intro: [
      'DreamyVoice это команда аниме-озвучки, которой нужна была настоящая платформа, а не блог. Редакторы должны были сами добавлять тайтлы и эпизоды, зрители быстро находить релизы и смотреть прямо на сайте.',
      'Главное отличие от блога: контента много, он структурирован, и у каждого тайтла есть свой набор эпизодов и метаданных. Простой WordPress тут не справился бы без боли с кастомными типами и плеером.',
    ],
    sections: [
      {
        heading: 'Что нужно было сделать',
        paragraphs: [
          'Каталог тайтлов с фильтрами, поиском и сортировкой. Страницы релизов со встроенным плеером. Возможность отметить тайтл в избранное и кнопка случайного тайтла для тех, кто не знает что посмотреть.',
          'Для редакторов нужна была удобная админка, в которой человек без программистских знаний может публиковать обновления каждый день. С ролями и правами доступа, чтобы разные участники команды видели только своё.',
        ],
      },
      {
        heading: 'Что было реализовано',
        paragraphs: [
          'Next.js приложение с серверным рендерингом для быстрой первой загрузки и хорошей индексации. PostgreSQL для каталога, Prisma как типобезопасный слой работы с базой. Кастомная админ-панель с ролевым доступом.',
        ],
        list: [
          'Каталог тайтлов с фильтрами и поиском',
          'Страницы релизов со встроенным плеером',
          'Избранное и случайный тайтл одним кликом',
          'Кастомная админ-панель для редакторов',
          'Ролевая модель доступа',
          'Оптимизация изображений и ленивая загрузка',
        ],
      },
      {
        heading: 'Стек и почему такой',
        paragraphs: [
          'Next.js + TypeScript + Prisma + PostgreSQL. Next.js даёт серверный рендеринг для SEO и быстрый клиентский опыт. Prisma облегчает работу с базой и защищает от ошибок в запросах. PostgreSQL для надёжного хранения сложной связанной структуры тайтлов и эпизодов.',
        ],
      },
    ],
    faq: [
      { q: 'Почему Next.js, а не WordPress?', a: 'WordPress не справился бы с кастомными типами данных и встроенным плеером без боли и тяжёлых плагинов. Next.js дал полный контроль над данными и более быстрый, app-подобный опыт.' },
      { q: 'Как защищена админка?', a: 'Ролевая аутентификация: войти могут только приглашённые редакторы, с разделением прав на редакторов и админов.' },
      { q: 'Сколько стоит подобная платформа?', a: 'Похожая платформа на Next.js со своей админкой в 2026 году обходится от 200 до 400 тысяч рублей в зависимости от объёма функций.' },
    ],
  },
  'ramki-magazine': {
    slug: 'ramki-magazine',
    metaTitle: 'Журнал РАМКИ: кастомная тема WordPress для бизнес-журнала | Кейс',
    metaDescription:
      'Деловой онлайн-журнал на WordPress с кастомной темой и Elementor: архив выпусков, мультисекционная экосистема, подписка на рассылку. Удобная CMS для редакторов.',
    keywords: 'кастомная тема wordpress, разработка темы wordpress, онлайн журнал wordpress, бизнес журнал сайт, elementor разработка темы',
    h1: 'Деловой онлайн-журнал на WordPress',
    tagline: 'Кастомная тема, Elementor, архив выпусков и рассылка',
    category: 'Онлайн-журнал',
    year: '2025',
    client: 'Журнал РАМКИ',
    industry: 'Медиа',
    role: ['Кастомная тема WordPress', 'Интеграция Elementor', 'Архитектура CMS'],
    intro: [
      'Деловой онлайн-журнал, которому нужна была редакционная скорость без потери фирменного стиля. Редакторы должны были публиковать ежедневно и собирать featured-страницы без участия разработчика.',
      'Главный конфликт медиа-продуктов: гибкость дизайна против скорости публикации. Кастомная тема плюс Elementor решает это компромиссом: каркас контролирует разработчик, верстку лонгридов и спецпроектов делают редакторы.',
    ],
    sections: [
      {
        heading: 'Что нужно было сделать',
        paragraphs: [
          'Журнал, который выглядит на заказ, но живёт на CMS, которую редакторы уже знают. Визуальный ритм единый по всем рубрикам, быстрая загрузка, чистый опыт чтения без отвлекающих элементов.',
          'Дополнительно: архив выпусков с фильтрами по году и тематике, форма подписки на рассылку с сегментацией аудитории.',
        ],
      },
      {
        heading: 'Что было реализовано',
        paragraphs: [
          'Кастомная тема WordPress, написанная под бренд журнала, интегрированная с Elementor для возможности сборки featured-страниц без кода. Архив выпусков с богатой фильтрацией, мультисекционная экосистема, подписка с сегментацией.',
        ],
        list: [
          'Кастомная тема под бренд журнала',
          'Интеграция Elementor для нетехнических редакторов',
          'Архив выпусков с фильтрами',
          'Подписка на рассылку с сегментацией',
          'Оптимизация скорости для медиа-страниц',
        ],
      },
    ],
    faq: [
      { q: 'Почему WordPress, а не своя CMS?', a: 'WordPress с Elementor позволяет редакторам публиковать ежедневно без зависимости от разработчика. Для медиа-продукта редакционная скорость важнее теоретического выигрыша в производительности от своей CMS.' },
      { q: 'Насколько быстро грузится с медиа?', a: 'Оптимизация изображений, ленивая загрузка и точечное кэширование держат время загрузки на конкурентном уровне даже для лонгридов.' },
      { q: 'Сколько стоит сайт-журнал?', a: 'Журнал на WordPress с кастомной темой и Elementor обходится в 100-200 тысяч рублей в зависимости от объёма функционала и сложности дизайна.' },
    ],
  },
  'ramki-bot': {
    slug: 'ramki-bot',
    metaTitle: 'Telegram-бот журнала «РАМКИ»: проект «РАМКИ 500» и медиаресурсы | Кейс',
    metaDescription:
      'Telegram-бот для федерального бизнес-журнала «РАМКИ». Заявки на участие в проекте «РАМКИ 500», медиаресурсы журнала и материалы для подписчиков.',
    keywords: 'бот журнала рамки, telegram бот для журнала, рамки 500 проект, бот бизнес-журнала, aiogram telegram бот, python telegram бот',
    h1: 'Telegram-бот бизнес-журнала «РАМКИ»',
    tagline: 'Заявки на «РАМКИ 500», медиаресурсы и подарки подписчикам в одном боте',
    category: 'Telegram-бот',
    year: '2025',
    client: 'Журнал «РАМКИ»',
    industry: 'Деловые медиа',
    role: ['Архитектура бота', 'Разработка на Python / aiogram', 'Проектирование контент-потоков', 'Деплой на VPS'],
    intro: [
      'РАМКИ - федеральный бизнес-журнал о предпринимателях, руководителях и новаторах. Бот работает как основная точка входа в цифровую воронку журнала: маршрутизирует читателей на проект «РАМКИ 500», медиакаталог и подарки для подписчиков.',
    ],
    sections: [
      {
        heading: 'Что умеет бот',
        paragraphs: [
          'С первого /start пользователь видит чистое меню из трёх путей: секретный подарок для новых подписчиков, информация о проекте «РАМКИ 500» и доступ к медиаресурсам. Каждый путь - это диалоговый сценарий, а не стена текста.',
        ],
        list: [
          'Онбординговый поток с подарком подписчику при /start',
          'Поток заявки на «РАМКИ 500»: информация о проекте, список авторов, форма участия',
          'Раздел медиаресурсов: ссылки на выпуски, соцсети, редакционные контакты',
          'PostgreSQL для хранения данных подписчиков и отслеживания заявок',
          'Уведомления для администраторов о новых заявках',
        ],
      },
      {
        heading: 'Проект «РАМКИ 500»',
        paragraphs: [
          '«РАМКИ 500» - масштабный проект, объединяющий 500 сильнейших предпринимателей, экспертов, топ-менеджеров и выдающихся людей в пяти тематических журналах по 100 человек. Совокупный тираж: 5 000 экземпляров. Суммарная целевая аудитория: 15 млн. Бот закрывает весь поток заявок и предварительного отбора участников.',
        ],
      },
    ],
    faq: [
      { q: 'Какой стек использует бот?', a: 'Python с фреймворком aiogram, PostgreSQL для хранения данных, Redis для состояния сессий. Задеплоен на VPS как systemd-сервис с автоматическим перезапуском.' },
      { q: 'Как обрабатываются заявки?', a: 'Когда пользователь отправляет заявку через бота, данные сохраняются в PostgreSQL и редакция сразу получает уведомление в отдельную admin-группу в Telegram.' },
    ],
  },
}

export const projectsDetails = { ru, en }

export function getProjectDetail(lang: 'ru' | 'en', slug: string): ProjectDetail | undefined {
  return projectsDetails[lang][slug]
}

export function getProjectSlugs(): string[] {
  return Object.keys(projectsDetails.ru)
}
