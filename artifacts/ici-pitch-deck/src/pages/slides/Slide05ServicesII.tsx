export default function Slide05ServicesII() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg flex flex-col px-[8vw] py-[7vh]">
      <div className="flex items-center gap-[1.5vw] mb-[3vh]">
        <span
          className="font-body font-medium tracking-[0.25em] uppercase text-accent"
          style={{ fontSize: "1.5vw" }}
        >
          Service Tracks
        </span>
        <div className="flex-1 h-[1px] bg-accent opacity-30" />
        <span className="font-body text-muted" style={{ fontSize: "1.5vw" }}>
          II of II
        </span>
      </div>

      <h2
        className="font-display font-bold leading-tight tracking-tight text-primary mb-[5vh]"
        style={{ fontSize: "4vw" }}
      >
        Advisory & Sustaining Programs
      </h2>

      <div className="flex flex-1 gap-[4vw]">
        <div className="flex-1 flex flex-col border-t-[2px] border-accent pt-[3vh]">
          <div
            className="font-display font-bold leading-tight text-primary mb-[2.5vh]"
            style={{ fontSize: "2.4vw" }}
          >
            Leadership Advisory Support
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            High-level pattern interpretation, climate briefings, and tactical messaging for leadership.
          </div>
        </div>

        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-tight text-primary mb-[2.5vh]"
            style={{ fontSize: "2.4vw" }}
          >
            Training & Systemic Dialogue
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Conflict competence toolkits, custom vignettes, and culture repair blueprints.
          </div>
        </div>

        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-tight text-primary mb-[2.5vh]"
            style={{ fontSize: "2.4vw" }}
          >
            Interim & Fractional Support
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Part-time systems coaching and programmatic gap management between permanent appointments.
          </div>
        </div>
      </div>
    </div>
  );
}
