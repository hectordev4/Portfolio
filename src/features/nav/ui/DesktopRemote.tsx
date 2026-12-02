import { channelNumber, hashFor, useChannels } from '@/core/channels';
import { LanguageSwitch } from '@/core/i18n';
import type { ReactNode } from 'react';
import { PROFILE } from '@/shared/data/profile';
import { GithubIcon, LinkedinIcon, MailIcon } from '@/shared/ui/icons';
import type { NavContent } from '../data/nav.content';
import { ALUMINIUM, CARVED, CHARCOAL, GRAIN, ROSEWOOD } from './remoteFinish';

/** Small round black button with a white logo, for the links to the outside. */
function SocialKey({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`grid size-10 place-items-center rounded-full bg-[#1c0d07] ${CARVED} transition hover:-translate-y-px active:translate-y-0`}
    >
      <span className={`grid size-8 place-items-center rounded-full ${CHARCOAL}`}>{children}</span>
    </a>
  );
}

/**
 * Desktop menu: the wooden remote again, taller and with more on it. From the top: the IR window and
 * the ".hectordev4" mark, the analog language switch, the channel display, one charcoal push switch per
 * channel (the one on air stays pressed and lights up green), and small black keys to GitHub,
 * LinkedIn and email. No CH− / CH+ here: every channel has its own switch.
 */
export function DesktopRemote({ t }: { t: NavContent }) {
  const { ids, current } = useChannels();
  const number = channelNumber(current, ids);

  return (
    <nav
      aria-label={t.label}
      className="fixed top-0 bottom-28 left-0 z-40 hidden w-60 items-center justify-center overflow-y-auto py-6 lg:flex"
    >
      <div className={`rounded-[30px] ${ALUMINIUM} p-[2px] shadow-[0_24px_50px_-18px_rgb(0_0_0/0.95)]`}>
        <div
          data-testid="desktop-remote"
          className={`relative flex w-48 flex-col items-stretch gap-4 overflow-hidden rounded-[28px] ${ROSEWOOD} px-4 pt-4 pb-5`}
        >
          <div aria-hidden="true" className={GRAIN} />

          {/* IR window and maker's mark */}
          <div className="relative flex items-center justify-between">
            <span
              aria-hidden="true"
              className="h-2 w-10 rounded-full bg-[linear-gradient(180deg,#3a0d12,#120406)] shadow-[inset_0_1px_2px_rgb(0_0_0/0.9),0_1px_0_rgb(255_235_215/0.12)]"
            />
            <a
              href={hashFor('home')}
              className="font-mono text-sm text-[#170a05] [text-shadow:0_1px_0_rgb(255_235_215/0.16)] hover:text-phosphor hover:[text-shadow:0_0_6px_var(--color-phosphor)]"
            >
              .hectordev4
            </a>
          </div>

          <LanguageSwitch variant="analog" className="relative self-center" />

          {/* display */}
          <p
            aria-hidden="true"
            className="relative truncate rounded-md bg-[#0d1a0f] px-3 py-2 text-center font-mono text-xs text-phosphor shadow-[inset_0_1px_4px_rgb(0_0_0/0.95)]"
          >
            <span className="crt-glow">
              CH {number} · {t.channels[current]}
            </span>
          </p>

          {/* one key per channel */}
          <ul className="relative flex flex-col gap-1.5">
            {ids.map((id) => (
              <li key={id}>
                <a
                  href={hashFor(id)}
                  aria-current={current === id ? 'page' : undefined}
                  className="group flex items-center gap-2.5 rounded-lg py-0.5 pr-1 text-[13px] text-[#e9d6c8]/75 transition hover:text-[#f4e6da] aria-[current]:text-phosphor"
                >
                  <span className={`shrink-0 rounded-md bg-[#1c0d07] p-[2px] ${CARVED}`}>
                    <span
                      className={`grid h-6 w-9 place-items-center rounded-[5px] font-mono text-[11px] ${CHARCOAL} transition duration-200 ease-in-out group-hover:-translate-y-px group-active:translate-y-px group-aria-[current]:translate-y-px group-aria-[current]:bg-[radial-gradient(circle_at_40%_30%,#1f4a1c,#0f2a0e_60%,#081806)] group-aria-[current]:text-phosphor group-aria-[current]:shadow-[inset_0_1px_3px_rgb(0_0_0/0.7),0_0_12px_rgb(51_231_39/0.5)] group-aria-[current]:[text-shadow:0_0_6px_var(--color-phosphor)]`}
                    >
                      {channelNumber(id, ids)}
                    </span>
                  </span>{' '}
                  <span className="truncate group-aria-[current]:crt-glow">{t.channels[id]}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* links out */}
          <div className="relative flex justify-center gap-3">
            <SocialKey href={PROFILE.github} label={t.github}>
              <GithubIcon size={16} />
            </SocialKey>
            <SocialKey href={PROFILE.linkedin} label={t.linkedin}>
              <LinkedinIcon size={14} />
            </SocialKey>
            <SocialKey href={`mailto:${PROFILE.email}`} label={t.mail}>
              <MailIcon size={15} />
            </SocialKey>
          </div>
        </div>
      </div>
    </nav>
  );
}
