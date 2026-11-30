import { channelNumber, hashFor, useChannels } from '@/core/channels';
import { LanguageSwitch } from '@/core/i18n';
import type { ReactNode } from 'react';
import { PROFILE } from '@/shared/data/profile';
import { GithubIcon, LinkedinIcon, MailIcon } from '@/shared/ui/icons';
import type { NavContent } from '../data/nav.content';
import { ALUMINIUM, CARVED, GRAIN, ROSEWOOD } from './remoteFinish';
import { Knob } from './RemoteParts';

/** Small round metal button with a logo, for the links to the outside. */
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
      <span className="grid size-8 place-items-center rounded-full bg-[radial-gradient(circle_at_40%_30%,#f4f5f6,#b8bec5_55%,#7d848c)] text-[#2b140c] shadow-[inset_0_-2px_3px_rgb(0_0_0/0.3),0_2px_3px_rgb(0_0_0/0.55)]">
        {children}
      </span>
    </a>
  );
}

/**
 * Desktop menu: the wooden remote again, taller and with more on it. From the top: the IR window and
 * the ".dev" mark, the channel display, one key per channel (the one on air lights up), channel
 * down and up, small keys to GitHub, LinkedIn and email, and the language switch.
 */
export function DesktopRemote({ t }: { t: NavContent }) {
  const { ids, current, step } = useChannels();
  const number = channelNumber(current, ids);

  return (
    <nav
      aria-label={t.label}
      className="fixed top-0 bottom-0 left-0 z-40 hidden w-60 items-center justify-center overflow-y-auto py-6 lg:flex"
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
              .dev
            </a>
          </div>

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
                  <span
                    className={`grid h-6 w-9 shrink-0 place-items-center rounded-md bg-[#24100a] font-mono text-[11px] text-[#d9b9a3] ${CARVED} transition group-hover:bg-[#2f160d] group-aria-[current]:bg-[#0f2410] group-aria-[current]:text-phosphor group-aria-[current]:shadow-[inset_0_1px_3px_rgb(0_0_0/0.9),0_0_10px_rgb(51_231_39/0.45)]`}
                  >
                    {channelNumber(id, ids)}
                  </span>{' '}
                  <span className="truncate group-aria-[current]:crt-glow">{t.channels[id]}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* channel down / up */}
          <div className="relative flex items-center justify-between rounded-full bg-[#24100a]/70 px-2 py-1.5 shadow-[inset_0_1px_3px_rgb(0_0_0/0.8)]">
            <Knob label={t.previous} sign="−" onPress={() => step(-1)} />
            <span aria-hidden="true" className="font-mono text-[11px] tracking-[0.3em] text-[#d9b9a3]/70">
              CH
            </span>
            <Knob label={t.next} sign="+" onPress={() => step(1)} />
          </div>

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

          <LanguageSwitch className="relative self-center" />
        </div>
      </div>
    </nav>
  );
}
