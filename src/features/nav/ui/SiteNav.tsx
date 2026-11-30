import { LanguageSwitch, useLocalized } from '@/core/i18n';
import { useActiveSection, useScrolledPast } from '@/shared/hooks/useActiveSection';
import { PROFILE } from '@/shared/data/profile';
import { BriefcaseIcon, CodeIcon, FolderIcon, MailIcon } from '@/shared/ui/icons';
import { navContent, type NavItem } from '../data/nav.content';

const ICONS: Record<NavItem['id'], typeof FolderIcon> = {
  projects: FolderIcon,
  experience: BriefcaseIcon,
  skills: CodeIcon,
  contact: MailIcon,
};

/**
 * Appears once the hero is scrolled away: a tab bar at the bottom on phones (thumb reach),
 * a bar at the top from 1024 px. The current section is marked with aria-current.
 */
export function SiteNav() {
  const t = useLocalized(navContent);
  const visible = useScrolledPast('top');
  const active = useActiveSection(t.items.map((i) => i.id));
  const hidden = visible ? '' : 'pointer-events-none opacity-0';

  return (
    <>
      <nav
        aria-label={t.label}
        className={`fixed inset-x-0 top-0 z-40 hidden border-b border-slate-line/70 bg-night/85 backdrop-blur-md transition-opacity duration-300 lg:block ${hidden}`}
        inert={!visible}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-8">
          <a href="#top" className="crt-glow font-mono text-sm text-phosphor">
            {PROFILE.handle}
          </a>
          <ul className="flex items-center gap-1">
            {t.items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  className="rounded-full px-4 py-2 text-sm text-ink-muted transition hover:text-ink aria-[current]:bg-phosphor/10 aria-[current]:text-phosphor"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitch />
        </div>
      </nav>

      <nav
        aria-label={t.label}
        className={`fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-slate-line bg-night/90 pb-[env(safe-area-inset-bottom)] shadow-[0_10px_40px_-10px_rgb(0_0_0/0.9)] backdrop-blur-md transition-opacity duration-300 lg:hidden ${hidden}`}
        inert={!visible}
      >
        <ul className="grid grid-cols-4">
          {t.items.map((item) => {
            const Icon = ICONS[item.id];
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] text-ink-muted transition aria-[current]:text-phosphor"
                >
                  <Icon size={20} />
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
