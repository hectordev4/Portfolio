import lavrelIcon from '../assets/lavrel-icon.svg';

/**
 * Phone and desktop frames for the project. Until screenshots are added it shows the
 * app's logo on both screens.
 */
export function ProjectMedia({
  name,
  screenshots,
}: {
  name: string;
  screenshots?: { phone: string; desktop: string };
}) {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl" aria-hidden={!screenshots}>
      <div className="absolute inset-x-0 top-0 bottom-[12%] overflow-hidden rounded-xl border border-slate-line bg-[#1c1c1c] shadow-2xl">
        <div className="flex h-6 items-center gap-1.5 border-b border-white/10 px-3">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
        </div>
        {screenshots ? (
          <img
            src={screenshots.desktop}
            alt={`${name} on desktop`}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="grid h-[calc(100%-1.5rem)] place-items-center bg-[radial-gradient(circle_at_30%_20%,#2a2a2a,#151515)]">
            <img src={lavrelIcon} alt="" className="size-24 opacity-90 sm:size-28" />
          </div>
        )}
      </div>
      <div className="absolute right-[4%] bottom-0 w-[28%] overflow-hidden rounded-[1.25rem] border-4 border-[#0e0e0e] bg-[#1c1c1c] shadow-[0_20px_40px_-10px_rgb(0_0_0/0.8)] ring-1 ring-slate-line">
        <div className="aspect-[9/19]">
          {screenshots ? (
            <img
              src={screenshots.phone}
              alt={`${name} on a phone`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="grid h-full place-items-center bg-[#151515]">
              <img src={lavrelIcon} alt="" className="w-1/2" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
