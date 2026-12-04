import Image from "next/image";

/** Home hero backdrop: dev footage under a navy wash, copper glows and a faint grid. */
export function ForgeBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Poster: shows instantly, and is the only visual for reduced-motion users */}
      <Image
        src="/hero-dev-poster.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_50%] opacity-50"
      />

      <video
        className="absolute inset-0 h-full w-full object-cover object-[70%_50%] opacity-50 motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero-dev-poster.jpg"
      >
        <source src="/hero-dev.webm" type="video/webm" />
        <source src="/hero-dev.mp4" type="video/mp4" />
      </video>

      {/* Navy wash: solid where the copy sits, opening up toward the footage */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,18,32,0.97)_0%,rgba(11,18,32,0.9)_35%,rgba(11,18,32,0.55)_65%,rgba(11,18,32,0.35)_100%)]" />
      <div className="absolute inset-0 bg-linear-to-t from-forge-navy via-transparent to-forge-navy/40" />

      {/* Faint grid, fading out from the copy */}
      <div
        className="absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(ellipse_70%_60%_at_25%_45%,black,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Copper glows */}
      <div className="glow-drift absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-heat/30 blur-3xl" />
      <div className="glow-drift absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-amber-500/15 blur-3xl [animation-delay:-7s]" />

      <div className="heat-bar absolute inset-x-0 bottom-0 h-1" />
    </div>
  );
}
