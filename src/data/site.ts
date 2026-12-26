export const SITE = {
  name: 'Sonder North Co.',
  url: 'https://www.sondernorth.com',
  founder: 'Amanda St. Laurent',
  email: 'hello@sondernorth.com',
  linkedin: 'https://www.linkedin.com/in/amandastlaurent',
  booking: 'https://calendly.com/amanda-sondernorth/30min',
  tagline: 'Clarity first. Then speed.',
  description:
    'Sonder North Co. is a program and operations partner for fintech and financial services teams. Founder Amanda St. Laurent, a former Bank of America SVP, helps teams launch big initiatives, fix messy processes and improve client experience, including safe AI adoption.',
};

export const credentials = [
  'Senior Vice President, Bank of America',
  '14 years in financial services',
  'PMP',
  'Brandon Hall Group Gold, 2023',
  'Stevie Award Gold, 2023',
  'Brandon Hall Group Silver, 2025',
  '6 national program launches',
  '10,000+ associates impacted',
];

export type Stat = { big: string; small: string };
export type Story = {
  slug: string;
  title: string;
  meta: string;
  dates: string;
  role: string;
  org: string;
  blurb: string;
  summary: string;
  stats: Stat[];
};

export const stories: Story[] = [
  {
    slug: 'white-glove-onboarding-then-digital',
    title: 'White-glove from day one, then digital',
    meta: 'Merrill Lynch · Client experience',
    org: 'Merrill Lynch',
    dates: '2013 to 2019',
    role: 'Senior Registered Client Associate',
    blurb:
      'I built the client onboarding standard for a $6 billion wealth management team serving more than 400 ultra-high-net-worth clients: birthdays, review reminders, service plans and interest tags, so every new client felt welcomed right away. Then I moved our clients off 25 years of paper, ten households a week.',
    summary:
      'How Amanda St. Laurent built a white-glove client onboarding standard for a $6 billion Merrill Lynch wealth management team, then moved 98% of clients from paper to digital in 16 weeks.',
    stats: [
      { big: '98%', small: 'of clients moved to digital in 16 weeks' },
      { big: 'Weeks → days', small: 'account transfers, from 2–3 weeks by mail to 3–4 days' },
      { big: '100%', small: 'client satisfaction score, year over year' },
    ],
  },
  {
    slug: 'rebuilding-the-client-associate-role',
    title: 'Rebuilding a role 10,000 associates work in',
    meta: 'Bank of America · Operations and process design',
    org: 'Bank of America, The Academy for Wealth Management',
    dates: '2019 to 2021',
    role: 'Program Design Consultant',
    blurb:
      'There had never been standard onboarding for the Client Associate role. I led five workstreams to redefine it, map every core workflow and retire outdated tools, then launched a program that now onboards about 3,000 associates a year. Then we listened, and rebuilt it around what associates told us.',
    summary:
      'How Amanda St. Laurent redesigned the national Client Associate role at Bank of America and launched an award-winning onboarding program that now trains about 3,000 associates a year.',
    stats: [
      { big: '~20%', small: 'fewer calls to the internal help desk' },
      { big: '+20%', small: 'program satisfaction after the refresh' },
      { big: '2 Gold', small: 'Brandon Hall and Stevie awards, 2023' },
    ],
  },
  {
    slug: 'one-way-to-launch-one-way-to-change',
    title: 'One way to launch, one way to change',
    meta: 'Bank of America · Program leadership',
    org: 'Bank of America, The Academy for Wealth Management',
    dates: '2022 to 2023',
    role: 'Senior Vice President, Program Design Manager',
    blurb:
      "Four national programs had each been built their own way, and leaders couldn't see how anything got from idea to launch. I created one launch process for every program and a governance board that tracked every change: what, why, who asked, and when.",
    summary:
      'How Amanda St. Laurent gave four national Bank of America programs one launch process and one governance board, so launches got faster and every change had a clear record.',
    stats: [
      { big: '4 → 1', small: 'national programs, one launch process' },
      { big: '1 board', small: 'triaging every change request' },
      { big: 'Less rework', small: 'and scope creep kept in check' },
    ],
  },
];

export const faqs: [string, string][] = [
  [
    'What kinds of companies do you work with?',
    'Fintech and financial services teams, from growing fintechs to established firms launching something new. My experience spans wealth management, global commercial banking and business banking, and the platforms that serve them.',
  ],
  [
    'What does an engagement look like?',
    'It depends on what you need. Some clients bring me in to own a program or launch. Others want a fractional operations lead for a few months. We scope it together on the first call.',
  ],
  [
    'How much of your time do you need?',
    "Most engagements run 10 to 20 hours a week. That's enough to own real work and keep it moving without the cost of a full-time hire.",
  ],
  [
    'Do you work remotely?',
    "Yes, remote-first. For Boston-based companies, I'm happy to be on-site a few days a week. Anywhere else, I travel for the moments that matter, like kickoffs and workshops.",
  ],
  [
    'Do you have fintech experience?',
    "I spent 14 years in financial services, 12 of them at Bank of America and Merrill Lynch, working on the platforms, processes and client experiences fintech is built to improve. I've been the advisor, the associate and the program lead, which means I know what your clients and your teams need from the inside.",
  ],
  [
    'Can you help us use AI?',
    "Yes. I help teams pick the right starting points, build AI into real workflows, and set up the guardrails a regulated business needs. I also run my own business on AI agents I built, so I know what works day to day and what's just hype.",
  ],
  [
    'Do you run workshops?',
    "Yes, and they're some of my favorite work. I design and facilitate working sessions that get leaders unstuck on a big decision, a new initiative or a process that isn't working, using design thinking to move from ideas to a plan the team actually owns.",
  ],
  [
    'How do we get started?',
    "Book a 30-minute call. Tell me what your team keeps circling back to, and we'll figure out together whether I'm the right fit.",
  ],
];

// Add real client quotes here once Amanda has permission. The section stays hidden while this is empty.
export const quotes: { text: string; name: string }[] = [];
