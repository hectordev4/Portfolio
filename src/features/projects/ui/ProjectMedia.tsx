import lavrelDesktop from '../assets/lavrel-desktop.webp';
import lavrelPhone from '../assets/lavrel-phone.webp';

type Props = { name: string; alt: { desktop: string; phone: string } };

/** Lavrel on a desktop browser and on a phone: real captures of the live app. */
export function ProjectMedia({ name, alt }: Props) {
  return (
    <figure className="relative mx-auto w-full max-w-2xl pb-[12%]">
      <div className="overflow-hidden rounded-xl border border-slate-line bg-[#1c1c1c] shadow-2xl">
        <div className="flex h-6 items-center gap-1.5 border-b border-white/10 px-3" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-3 truncate font-mono text-[10px] text-white/40">lavrel.vercel.app/home</span>
        </div>
        <img
          src={lavrelDesktop}
          alt={alt.desktop}
          width={1440}
          height={788}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <div className="absolute right-[3%] bottom-0 w-[30%] overflow-hidden rounded-[1.1rem] border-[5px] border-[#0e0e0e] bg-[#1c1c1c] shadow-[0_20px_40px_-10px_rgb(0_0_0/0.85)] ring-1 ring-slate-line">
        <img
          src={lavrelPhone}
          alt={alt.phone}
          width={448}
          height={657}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="sr-only">{name}</figcaption>
    </figure>
  );
}
