export default function Slide06Sectors() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg flex flex-col px-[8vw] py-[7vh]">
      <div className="flex items-center gap-[1.5vw] mb-[3vh]">
        <span
          className="font-body font-medium tracking-[0.25em] uppercase text-accent"
          style={{ fontSize: "1.5vw" }}
        >
          Focus Areas
        </span>
        <div className="flex-1 h-[1px] bg-accent opacity-30" />
      </div>

      <div className="flex flex-1 gap-[6vw]">
        <div className="w-[36%] flex flex-col justify-between">
          <div>
            <h2
              className="font-display font-bold leading-tight tracking-tight text-primary"
              style={{ fontSize: "4.5vw", textWrap: "balance" }}
            >
              Sectors We Advise
            </h2>
            <div className="mt-[3vh] h-[3px] w-[5vw] bg-accent" />
            <p
              className="mt-[3vh] font-body text-muted leading-relaxed"
              style={{ fontSize: "2vw", textWrap: "pretty" }}
            >
              ICI operates across sectors where confidentiality, institutional trust, and reputational continuity are essential.
            </p>
          </div>
          <div
            className="font-body text-muted opacity-60"
            style={{ fontSize: "1.5vw" }}
          >
            ici.com
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-[2.5vw] py-[2.2vh] border-b border-mist">
            <span
              className="font-display font-bold text-accent shrink-0"
              style={{ fontSize: "2.2vw", width: "3.5vw" }}
            >
              01
            </span>
            <div>
              <div
                className="font-display font-semibold leading-tight text-primary"
                style={{ fontSize: "2.4vw" }}
              >
                Colleges & Universities
              </div>
              <div
                className="font-body text-muted mt-[0.5vh]"
                style={{ fontSize: "1.7vw" }}
              >
                Faculty governance and formal grievance mitigation
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[2.5vw] py-[2.2vh] border-b border-mist">
            <span
              className="font-display font-bold text-accent shrink-0"
              style={{ fontSize: "2.2vw", width: "3.5vw" }}
            >
              02
            </span>
            <div>
              <div
                className="font-display font-semibold leading-tight text-primary"
                style={{ fontSize: "2.4vw" }}
              >
                Government Agencies
              </div>
              <div
                className="font-body text-muted mt-[0.5vh]"
                style={{ fontSize: "1.7vw" }}
              >
                Trust-sensitive informal structures within administrative constraints
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[2.5vw] py-[2.2vh] border-b border-mist">
            <span
              className="font-display font-bold text-accent shrink-0"
              style={{ fontSize: "2.2vw", width: "3.5vw" }}
            >
              03
            </span>
            <div>
              <div
                className="font-display font-semibold leading-tight text-primary"
                style={{ fontSize: "2.4vw" }}
              >
                Mission-Driven & NGOs
              </div>
              <div
                className="font-body text-muted mt-[0.5vh]"
                style={{ fontSize: "1.7vw" }}
              >
                Stakeholder alignment with low-overhead resources
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[2.5vw] py-[2.2vh] border-b border-mist">
            <span
              className="font-display font-bold text-accent shrink-0"
              style={{ fontSize: "2.2vw", width: "3.5vw" }}
            >
              04
            </span>
            <div>
              <div
                className="font-display font-semibold leading-tight text-primary"
                style={{ fontSize: "2.4vw" }}
              >
                High-Stakes Event Hosts
              </div>
              <div
                className="font-body text-muted mt-[0.5vh]"
                style={{ fontSize: "1.7vw" }}
              >
                Rapid-deployment, temporary conflict architecture
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[2.5vw] py-[2.2vh]">
            <span
              className="font-display font-bold text-accent shrink-0"
              style={{ fontSize: "2.2vw", width: "3.5vw" }}
            >
              05
            </span>
            <div>
              <div
                className="font-display font-semibold leading-tight text-primary"
                style={{ fontSize: "2.4vw" }}
              >
                Advisory & Search Partners
              </div>
              <div
                className="font-body text-muted mt-[0.5vh]"
                style={{ fontSize: "1.7vw" }}
              >
                Technical consulting for executive placements and legal risk
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
