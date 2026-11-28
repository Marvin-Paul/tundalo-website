import { BoxIcon, BranchIcon, ChartIcon, MailIcon, OfflineIcon, PaletteIcon, ReceiptIcon } from './Icons';
import { Reveal } from './Reveal';
import { appThemes } from '@/data/site';

const features = [
  {
    icon: ReceiptIcon,
    title: 'Quick sales entries',
    body: 'Pick a customer, add line items, apply tax and a due date, then preview the sale before sending.',
  },
  {
    icon: ChartIcon,
    title: 'Sales you can see',
    body: 'The dashboard shows collected amounts, outstanding balances and unpaid sales. Filter sales by status to find what needs attention.',
  },
  {
    icon: BoxIcon,
    title: 'Stock that stays honest',
    body: 'Products, categories, variants, prices and low-stock items — all in the Store.',
  },
  {
    icon: BranchIcon,
    title: 'Businesses & branches',
    body: 'Manage more than one business and its branches, with quota usage shown before you add records.',
  },
  {
    icon: MailIcon,
    title: 'Receipts by email or WhatsApp',
    body: 'A PDF receipt is attached in your email app or shared to WhatsApp. Your business email is copied on email receipts and mentioned in the receipt body.',
  },
];

export function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">Everything in one app</span>
          <h2 id="features-title" className="section-title">
            The essentials, done properly.
          </h2>
          <p className="section-lead">
            The same tools on your Android phone and your Windows PC: no account to keep online, no complicated setup.
            Just what a shop owner reaches for every day.
          </p>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 50}>
                <article className="card card-hover flex h-full flex-col p-4 sm:p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-[0.95rem] font-semibold tracking-tight text-[var(--ink)]">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-soft)]">{feature.body}</p>
                </article>
              </Reveal>
            );
          })}

          <Reveal className="sm:col-span-2" delay={250}>
            <article className="card card-hover flex h-full flex-col p-4 sm:p-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <PaletteIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[0.95rem] font-semibold tracking-tight text-[var(--ink)]">Five beautiful themes</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                Indigo, Ocean, Forest, Sunset and Midnight. Change theme in Settings and it applies instantly.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {appThemes.map((theme) => (
                  <span
                    key={theme.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-[0.7rem] font-bold"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: `linear-gradient(135deg, ${theme.brand.join(', ')})` }}
                    />
                    {theme.name}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={300}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-[#003d39] p-4 text-slate-100 shadow-soft sm:p-5">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-60 blur-2xl"
                aria-hidden="true"
                style={{ background: 'radial-gradient(circle, rgba(0,208,160,.55), transparent 70%)' }}
              />
              <div className="relative">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-[#00d8a0]">
                  <OfflineIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-[0.95rem] font-semibold tracking-tight">Offline-first</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  Your records stay on your Android phone or Windows PC, ready when you are. No connection needed at the counter.
                </p>
                <p className="mt-3 inline-flex rounded-full border border-white/15 px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-[#00c0a0]">
                  Data stays on this device
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
