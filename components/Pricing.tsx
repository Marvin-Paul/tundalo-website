import { plans, downloadPath } from '@/data/site';
import { BoxIcon, BranchIcon, CheckIcon, DownloadIcon, ReceiptIcon, UserIcon } from './Icons';
import { Reveal } from './Reveal';

const planIcons = [ReceiptIcon, BranchIcon, BoxIcon];
const limitIcons = [UserIcon, BranchIcon, BoxIcon];

export function Pricing() {
  return (
    <section id="pricing" className="section" aria-labelledby="pricing-title">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">Simple monthly rates</span>
          <h2 id="pricing-title" className="section-title">
            Pick the space your business needs.
          </h2>
          <p className="section-lead">
            Three clear plans with the limits shown up front. You can try each one in the app today.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] px-5 py-3.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--button-bg)] text-[var(--on-accent)]">
              <CheckIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold sm:text-base">Choose the plan that fits your business.</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                Starter and Business include 24/7 chat support in English and local languages. Enterprise includes
                priority support.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const PlanIcon = planIcons[index];
            const isLast = index === plans.length - 1;
            const wrapperClass = [
              plan.popular ? 'lg:-mt-2' : '',
              isLast
                ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.5rem)] lg:col-span-1 lg:max-w-none'
                : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <Reveal key={plan.name} delay={index * 80} className={wrapperClass}>
                <article
                  className={`card card-hover relative flex h-full flex-col ${
                    plan.popular ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 px-5 pb-4 pt-5">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold tracking-tight">{plan.name}</h3>
                        {plan.popular && (
                          <span
                            className="rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-[var(--on-accent)]"
                            style={{ backgroundColor: 'var(--button-bg)' }}
                          >
                            Most popular
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[var(--muted)]">{plan.tagline}</p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <PlanIcon className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="border-t border-[var(--line)] px-5 py-4">
                    <p className="text-[1.6rem] font-bold leading-none tracking-[-0.025em] text-[var(--accent)]">
                      {plan.price}
                      <span className="ml-1.5 text-xs font-medium text-[var(--muted)]">/ month</span>
                    </p>
                  </div>

                  <div className="border-t border-[var(--line)] px-5 py-4">
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">Limits</p>
                    <ul className="mt-2.5 space-y-2">
                      {plan.limits.map((limit, limitIndex) => {
                        const LimitIcon = limitIcons[limitIndex];
                        return (
                          <li
                            key={limit}
                            className="flex items-center gap-2.5 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-semibold text-[var(--ink)]"
                          >
                            <LimitIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                            {limit}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="border-t border-[var(--line)] px-5 py-4">
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">Included</p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-[0.72rem] font-semibold text-[var(--ink-soft)]"
                        >
                          <CheckIcon className="h-3 w-3 shrink-0 text-[var(--accent)]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto px-5 pb-5">
                    <a href={downloadPath} download className="btn btn-secondary w-full">
                      <DownloadIcon className="h-4 w-4" />
                      Get the app
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-[var(--muted)]">Quotas apply to new records on this device.</p>
      </div>
    </section>
  );
}
