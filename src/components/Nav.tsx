import { useEffect, useState } from 'react';
import { Menu, X, CalendarDays, FileText } from 'lucide-react';

type NavItem = { label: string; id: string };

type Props = {
  items: NavItem[];
  resumeUrl: string;
  calendarUrl: string;
};

export default function Nav({ items, resumeUrl, calendarUrl }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  // Highlight the section currently on screen.
  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass = (id: string) =>
    `relative py-1 text-sm font-medium transition-colors hover:text-brand-700 ${
      active === id ? 'text-brand-700' : 'text-slate-700'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-xl font-black tracking-tight text-ink">
          BRIDGET <span className="text-brand-700">SILHA</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={linkClass(item.id)}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
                {active === item.id && (
                  <span aria-hidden="true" className="absolute -bottom-1 left-0 h-0.5 w-full bg-accent-500" />
                )}
              </a>
            </li>
          ))}
          <li>
            <a href={resumeUrl} className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-brand-700">
              <FileText size={16} aria-hidden="true" /> Résumé
            </a>
          </li>
          <li>
            <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className="btn-primary px-4! py-2! text-sm">
              <CalendarDays size={16} aria-hidden="true" /> Let&rsquo;s talk
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="rounded p-2 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <ul className="space-y-1 px-6 py-4">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-2 ${linkClass(item.id)}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={resumeUrl} className="block py-2 text-sm font-medium text-slate-700">
                Résumé (PDF)
              </a>
            </li>
            <li className="pt-2">
              <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-sm">
                Let&rsquo;s talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
