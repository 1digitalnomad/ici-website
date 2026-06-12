export default function Slide01Title() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-primary flex flex-col">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 75% 40%, #242428 0%, #1A1A1E 65%)" }}
      />

      <div className="absolute top-0 right-0 w-[1px] h-full bg-accent opacity-20" />

      <div className="relative z-10 flex flex-col justify-between h-full px-[8vw] py-[8vh]">
        <div className="flex items-center gap-[1.5vw]">
          <span className="font-display font-bold tracking-[0.35em] text-accent" style={{ fontSize: "1.8vw" }}>ICI</span>
          <div className="h-[1px] w-[4vw] bg-accent opacity-50" />
          <span className="font-body font-medium tracking-[0.2em] uppercase text-muted" style={{ fontSize: "1.3vw" }}>
            Institutional Conflict Intelligence
          </span>
        </div>

        <div className="flex flex-col">
          <div className="h-[2px] w-[7vw] bg-accent mb-[4vh]" />
          <div
            className="font-display font-bold leading-none tracking-tight text-bg"
            style={{ fontSize: "7vw" }}
          >
            Conflict
          </div>
          <div
            className="font-display font-bold leading-none tracking-tight text-bg"
            style={{ fontSize: "7vw" }}
          >
            Architecture.
          </div>
          <div className="mt-[4vh] h-[1px] w-[12vw] bg-mist opacity-30" />
          <div
            className="mt-[3.5vh] font-body font-normal text-mist leading-relaxed"
            style={{ fontSize: "2.1vw", maxWidth: "48vw", textWrap: "balance" }}
          >
            Conflict architecture for institutions that cannot afford to fail.
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="font-body text-muted" style={{ fontSize: "1.5vw" }}>Strategic Systems Practice</div>
            <div className="font-body text-muted opacity-60" style={{ fontSize: "1.5vw" }}>ici.com</div>
          </div>
          <div className="font-body text-muted opacity-40" style={{ fontSize: "1.5vw" }}>© 2026</div>
        </div>
      </div>
    </div>
  );
}
