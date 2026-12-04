import Image from "next/image";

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
        className="object-cover object-[70%_50%]"
      />

      <video
        className="absolute inset-0 h-full w-full object-cover object-[70%_50%] motion-reduce:hidden"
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

      {/* Lift only where copy sits so text stays readable over the footage */}
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.86)_30%,rgba(255,255,255,0.4)_55%,rgba(255,255,255,0.1)_75%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35)_0%,transparent_22%,transparent_62%,rgba(255,255,255,0.92)_100%)]" />

      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-paper via-paper/70 to-transparent" />
      <div className="heat-bar absolute inset-x-0 top-0 h-px" />
    </div>
  );
}
