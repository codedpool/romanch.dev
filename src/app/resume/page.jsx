import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Resume · Romanch Roshan Singh',
  description: 'Pick the resume that fits the role: SDE, FDE or DevRel.',
};

const roles = [
  {
    key: 'sde',
    tag: '01',
    title: 'Software Development Engineer',
    short: 'SDE',
    blurb: 'General-purpose resume: full-stack, backend systems, real-time infrastructure and clean, scalable APIs.',
    url: process.env.NEXT_PUBLIC_RESUME_SDE_URL,
  },
  {
    key: 'fde',
    tag: '02',
    title: 'Forward Deployed Engineer',
    short: 'FDE',
    blurb: 'Customer-facing engineering: shipping AI integrations and solving real problems directly with users.',
    url: process.env.NEXT_PUBLIC_RESUME_FDE_URL,
  },
  {
    key: 'devrel',
    tag: '03',
    title: 'Developer Relations',
    short: 'DevRel',
    blurb: 'Writing, demos and community: making developer tools easy to understand, adopt and love.',
    url: process.env.NEXT_PUBLIC_RESUME_DEVREL_URL,
  },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="container mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back home
        </Link>

        <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.25em] text-gray-500">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          Resume · {roles.length} Versions
        </p>
        <h1 className="mb-4 font-serif text-4xl font-light leading-tight md:text-6xl">Pick your role.</h1>
        <p className="mb-12 max-w-xl text-lg text-gray-400">
          Same person, tailored emphasis. Choose the resume that matches the role you&apos;re hiring for.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {roles.map((r) => {
            const available = Boolean(r.url);
            const Card = available ? 'a' : 'div';
            const props = available
              ? { href: r.url, target: '_blank', rel: 'noopener noreferrer' }
              : { 'aria-disabled': true };
            return (
              <Card
                key={r.key}
                {...props}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-colors ${
                  available ? 'hover:border-white/30 hover:bg-white/[0.04]' : 'cursor-not-allowed opacity-50'
                }`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.15), transparent 70%)' }}
                />
                <div className="relative">
                  <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-gray-500">{r.tag}</p>
                  <p className="mb-2 text-3xl text-amber-300" style={{ fontFamily: 'var(--font-kaushan), cursive' }}>
                    {r.short}
                  </p>
                  <h2 className="mb-3 font-serif text-xl font-light">{r.title}</h2>
                  <p className="text-sm leading-relaxed text-gray-400">{r.blurb}</p>
                </div>
                <span className="relative mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-gray-300 group-hover:text-white">
                  {available ? 'View resume' : 'Coming soon'}
                  {available && (
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  )}
                </span>
              </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}
