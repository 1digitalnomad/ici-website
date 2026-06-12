export default function Slide07Contact() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-primary flex flex-col">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 30% 60%, #242428 0%, #1A1A1E 65%)" }}
      />

      <div className="absolute top-0 right-0 w-[1px] h-full bg-accent opacity-20" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-accent opacity-20" />

      <div className="relative z-10 flex flex-col justify-between h-full px-[8vw] py-[8vh]">
        <div className="flex items-center gap-[1.5vw]">
          <span className="font-display font-bold tracking-[0.35em] text-accent" style={{ fontSize: "1.8vw" }}>ICI</span>
          <div className="h-[1px] w-[4vw] bg-accent opacity-50" />
        </div>

        <div className="flex flex-col">
          <div
            className="font-body font-medium tracking-[0.25em] uppercase text-muted mb-[4vh]"
            style={{ fontSize: "1.5vw" }}
          >
            Begin a Conversation
          </div>
          <div className="h-[2px] w-[7vw] bg-accent mb-[4.5vh]" />
          <div
            className="font-display font-bold leading-none tracking-tight text-bg"
            style={{ fontSize: "6vw" }}
          >
            Work With ICI.
          </div>
          <div
            className="mt-[4.5vh] font-body font-normal text-mist leading-relaxed"
            style={{ fontSize: "2.1vw", maxWidth: "52vw", textWrap: "pretty" }}
          >
            ICI engages with organizations on a selective basis. Procurement inquiries are accepted via the practice website.
          </div>
          <div className="mt-[4vh] flex items-center gap-[2vw]">
            <div className="h-[1px] w-[5vw] bg-accent" />
            <a
              href="https://ici.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-bg underline underline-offset-4 decoration-accent"
              style={{ fontSize: "2vw" }}
            >
              ici.com/contact
            </a>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div
            className="font-body text-muted opacity-60"
            style={{ fontSize: "1.5vw" }}
          >
            Institutional Conflict Intelligence
          </div>
          <div
            className="font-body text-muted opacity-40"
            style={{ fontSize: "1.5vw" }}
          >
            © 2026
          </div>
        </div>
      </div>
    </div>
  );
}
