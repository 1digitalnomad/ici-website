export default function Slide02Practice() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg flex flex-col px-[8vw] py-[7vh]">
      <div className="absolute top-0 left-0 w-[0.4vw] h-full bg-accent opacity-60" />

      <div className="relative z-10 flex items-center gap-[1.5vw] mb-[4vh]">
        <span
          className="font-body font-medium tracking-[0.25em] uppercase text-accent"
          style={{ fontSize: "1.5vw" }}
        >
          Overview
        </span>
        <div className="flex-1 h-[1px] bg-accent opacity-30" />
      </div>

      <div className="relative z-10 flex flex-1 gap-[5vw]">
        <div className="w-[38%] flex flex-col justify-between">
          <div>
            <h2
              className="font-display font-bold leading-tight tracking-tight text-primary"
              style={{ fontSize: "4.5vw", textWrap: "balance" }}
            >
              Conflict Architecture
            </h2>
            <div className="mt-[3vh] h-[3px] w-[5vw] bg-accent" />
          </div>
          <div
            className="font-body text-muted"
            style={{ fontSize: "1.8vw" }}
          >
            Independent strategic systems practice
          </div>
        </div>

        <div className="w-[1px] bg-mist self-stretch opacity-60" />

        <div className="flex-1 flex flex-col justify-center gap-[3.5vh]">
          <p
            className="font-body text-primary leading-relaxed"
            style={{ fontSize: "2.1vw", textWrap: "pretty" }}
          >
            ICI evaluates, designs, and deploys informal dispute frameworks for organizations where unaddressed tension becomes formal liability.
          </p>

          <div className="flex flex-col gap-[2.2vh]">
            <div className="flex items-start gap-[1.5vw]">
              <div className="w-[0.35vw] bg-accent shrink-0 mt-[0.4vh]" style={{ height: "2.4vh" }} />
              <span className="font-body text-primary" style={{ fontSize: "2vw" }}>
                Charter-based governance frameworks
              </span>
            </div>
            <div className="flex items-start gap-[1.5vw]">
              <div className="w-[0.35vw] bg-accent shrink-0 mt-[0.4vh]" style={{ height: "2.4vh" }} />
              <span className="font-body text-primary" style={{ fontSize: "2vw" }}>
                Informal resolution systems that protect all parties
              </span>
            </div>
            <div className="flex items-start gap-[1.5vw]">
              <div className="w-[0.35vw] bg-accent shrink-0 mt-[0.4vh]" style={{ height: "2.4vh" }} />
              <span className="font-body text-primary" style={{ fontSize: "2vw" }}>
                Pattern monitoring for institutional leadership
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
