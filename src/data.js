// Content for the portfolio. Editing copy here keeps App.jsx purely structural.

export const projects = [
  {
    num: '01',
    year: '2025',
    title: 'Sooq',
    href: '#',
    note: 'A regional marketplace drowning in cart drop-off. Rebuilt checkout around a single-screen flow with Stripe + local gateways — conversion up, refunds down.',
    stack: ['Next.js', 'TypeScript', 'Node', 'Postgres', 'Stripe'],
  },
  {
    num: '02',
    year: '2024',
    title: 'Ledgerly',
    href: '#',
    note: 'Freelancers were tracking invoices in spreadsheets. Built a mobile-first books app that reconciles payments automatically and nudges before a bill goes late.',
    stack: ['React Native', 'Expo', 'Express', 'MongoDB'],
  },
  {
    num: '03',
    year: '2024',
    title: 'Fieldnote',
    href: '#',
    note: 'Field teams needed to log inspections offline in low-signal sites. Offline-first sync layer that resolves conflicts cleanly the moment a connection returns.',
    stack: ['React', 'TypeScript', 'Node', 'Postgres', 'PWA'],
  },
  {
    num: '04',
    year: '2023',
    title: 'Halcyon',
    href: '#',
    note: 'A booking platform with a payments flow nobody trusted. Rebuilt the gateway integration, added clear receipts and retries — support tickets dropped by half.',
    stack: ['Next.js', 'Node', 'Postgres', 'Payment gateways'],
  },
]

export const skills = [
  'React',
  'Next.js',
  'React Native',
  'TypeScript',
  'Node',
  'Express',
  'PostgreSQL',
  'MongoDB',
  'Stripe',
  'Payment gateways',
  'REST & GraphQL',
  'Tailwind',
]
