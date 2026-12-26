import type { APIRoute } from 'astro';
import { SITE, stories, faqs } from '../data/site';

export const GET: APIRoute = () => {
  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a program and operations partner for fintech and financial services teams, founded by ${SITE.founder}. Engagements are fractional roles, defined projects or a few months of hands-on help, usually 10 to 20 hours a week, remote-first, with on-site time for Boston-based companies. Based between Boston and Lake Tahoe.

## What we help with
- Program and project leadership: owning big initiatives from idea to launch, including AI initiatives
- Operations and process design: mapping how work really runs and rebuilding it with clear owners, systems and guardrails
- Client experience: onboarding and service that make every client feel like the only client
- AI adoption with guardrails for regulated businesses
- Facilitated workshops for leadership teams

## About ${SITE.founder}
- Former Senior Vice President, Program Design Manager, Bank of America
- 14 years in financial services: Edward Jones (financial advisor), Merrill Lynch (Senior Registered Client Associate), Bank of America (The Academy for Wealth Management; Global Commercial Banking)
- PMP; project management certificate, UC Berkeley Extension
- Awards: Brandon Hall Group Gold (2023), Stevie Award Gold for Best Use of Performance Support (2023), Brandon Hall Group Silver (2025)

## Case stories
${stories.map((s) => `- [${s.title}](${SITE.url}/work/${s.slug}): ${s.summary}`).join('\n')}

## Pages
- [Home](${SITE.url}/)
- [About ${SITE.founder}](${SITE.url}/about)

## FAQ
${faqs.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Contact
- Book a 30-minute call: ${SITE.booking}
- Email: ${SITE.email}
- LinkedIn: ${SITE.linkedin}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
