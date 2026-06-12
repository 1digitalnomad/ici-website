export default function Slide04ServicesI() {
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
          I of II
        </span>
      </div>

      <h2
        className="font-display font-bold leading-tight tracking-tight text-primary mb-[5vh]"
        style={{ fontSize: "4vw" }}
      >
        Foundational Programs
      </h2>

      <div className="flex flex-1 gap-[4vw]">
        <div className="flex-1 flex flex-col border-t-[2px] border-accent pt-[3vh]">
          <div
            className="font-display font-bold leading-tight text-primary mb-[2.5vh]"
            style={{ fontSize: "2.4vw" }}
          >
            Ombuds Program Development
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Feasibility assessments, charter drafting, and live pilot execution for new ombuds programs.
          </div>
        </div>

        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-tight text-primary mb-[2.5vh]"
            style={{ fontSize: "2.4vw" }}
          >
            Conflict Systems Assessment
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Qualitative diagnostics, trust-gap evaluations, and escalation-avoidance options memos.
          </div>
        </div>

        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-tight text-primary mb-[2.5vh]"
            style={{ fontSize: "2.4vw" }}
          >
            Search & Selection Support
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Strategic role mapping, competency frameworks, and onboarding for successor talent.
          </div>
        </div>
      </div>
    </div>
  );
}
