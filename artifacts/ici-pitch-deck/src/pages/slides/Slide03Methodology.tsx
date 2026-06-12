export default function Slide03Methodology() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg flex flex-col px-[8vw] py-[7vh]">
      <div className="flex items-center gap-[1.5vw] mb-[3vh]">
        <span
          className="font-body font-medium tracking-[0.25em] uppercase text-accent"
          style={{ fontSize: "1.5vw" }}
        >
          Signature Methodology
        </span>
        <div className="flex-1 h-[1px] bg-accent opacity-30" />
      </div>

      <h2
        className="font-display font-bold leading-tight tracking-tight text-primary mb-[5vh]"
        style={{ fontSize: "4vw" }}
      >
        Four-Phase Methodology
      </h2>

      <div className="flex flex-1 gap-[3vw]">
        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-none text-accent mb-[2.5vh]"
            style={{ fontSize: "5vw" }}
          >
            01
          </div>
          <div
            className="font-display font-semibold leading-tight text-primary mb-[2vh]"
            style={{ fontSize: "2.2vw" }}
          >
            Governance Foundation
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Custom charter blueprints, operational terms of use, and non-notice rules.
          </div>
        </div>

        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-none text-accent mb-[2.5vh]"
            style={{ fontSize: "5vw" }}
          >
            02
          </div>
          <div
            className="font-display font-semibold leading-tight text-primary mb-[2vh]"
            style={{ fontSize: "2.2vw" }}
          >
            Experiential Calibration
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Live coaching pilots to test categories, build trust, and validate frameworks.
          </div>
        </div>

        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-none text-accent mb-[2.5vh]"
            style={{ fontSize: "5vw" }}
          >
            03
          </div>
          <div
            className="font-display font-semibold leading-tight text-primary mb-[2vh]"
            style={{ fontSize: "2.2vw" }}
          >
            Low-Footprint Tracking
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Zero-trace categorical mapping that insulates the organization from discovery.
          </div>
        </div>

        <div className="flex-1 flex flex-col border-t-[2px] border-mist pt-[3vh]">
          <div
            className="font-display font-bold leading-none text-accent mb-[2.5vh]"
            style={{ fontSize: "5vw" }}
          >
            04
          </div>
          <div
            className="font-display font-semibold leading-tight text-primary mb-[2vh]"
            style={{ fontSize: "2.2vw" }}
          >
            Strategic Health Reporting
          </div>
          <div
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Informal inputs transformed into macro pattern updates for leadership.
          </div>
        </div>
      </div>
    </div>
  );
}
