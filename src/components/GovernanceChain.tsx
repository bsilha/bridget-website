import { useRef, useState, type KeyboardEvent } from 'react';
import type { Chain } from '../data/site';

type Props = { chains: Chain[] };

/**
 * The hero's signature element: one real project traced from rule to decision.
 * Tabs follow the WAI-ARIA tabs pattern (arrow keys move between tabs).
 * The chain draws itself once on page load (CSS in global.css, skipped for reduced motion);
 * switching tabs only cross-fades the content.
 */
export default function GovernanceChain({ chains }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const chain = chains[activeIndex];

  const select = (i: number) => {
    setActiveIndex(i);
    setHasSwitched(true);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = i;
    if (e.key === 'ArrowRight') next = (i + 1) % chains.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + chains.length) % chains.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = chains.length - 1;
    else return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white">How I work, traced end to end</h2>
          <p className="mt-2 text-on-dark">{chain.summary}</p>
        </div>
        <div role="tablist" aria-label="Choose a project" className="inline-flex shrink-0 rounded-md bg-white/10 p-1">
          {chains.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={i === activeIndex}
              aria-controls={`panel-${c.id}`}
              tabIndex={i === activeIndex ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`rounded px-4 py-2 text-sm font-semibold transition-colors ${
                i === activeIndex ? 'bg-white text-ink' : 'text-on-dark hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`panel-${chain.id}`}
        aria-labelledby={`tab-${chain.id}`}
        tabIndex={0}
        className="mt-12 focus-visible:outline-offset-8"
      >
        <ol key={chain.id} className={`chain relative grid gap-8 md:grid-cols-4 md:gap-6 ${hasSwitched ? 'chain-swap' : 'chain-intro'}`}>
          {/* Connecting line: vertical on phones, horizontal from md up. */}
          <span aria-hidden="true" className="chain-line absolute top-2 bottom-2 left-[7px] w-0.5 bg-mark md:top-[7px] md:right-[calc(25%-1.125rem-8px)] md:bottom-auto md:left-0 md:h-0.5 md:w-auto" />
          {chain.steps.map((s, i) => (
            <li key={s.step} className="chain-step relative pl-8 md:pl-0" style={{ ['--i' as string]: i }}>
              <span aria-hidden="true" className="absolute top-0 left-0 h-4 w-4 rounded-full border-[3px] border-mark bg-ink md:static md:block" />
              <p className="md:mt-5">
                <span className="sr-only">Step {i + 1}: </span>
                <span className="chain-label inline-block rounded-sm px-1.5 py-0.5 font-display text-lg leading-none font-bold text-ink">
                  {s.step}
                </span>
              </p>
              <p className="mt-3 max-w-[32ch] leading-snug text-white">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
