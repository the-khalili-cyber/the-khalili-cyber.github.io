const nodes = [
  {
    className: "node-inputs",
    eyebrow: "FRAGMENTED INPUTS",
    label: "Manual handoffs",
    note: "Data / tools / people",
  },
  {
    className: "node-boundary",
    eyebrow: "CONTROLLED BOUNDARY",
    label: "Rules + context",
    note: "Identity / validation / audit",
  },
  {
    className: "node-integrations",
    eyebrow: "DEPENDENCIES",
    label: "Connected systems",
    note: "APIs / payments / cloud",
  },
  {
    className: "node-outcome",
    eyebrow: "OPERATING OUTCOME",
    label: "Clear, reliable action",
    note: "Traceable / recoverable",
  },
] as const;

export function HeroDossier() {
  return (
    <figure
      className="dossier"
      aria-labelledby="dossier-caption"
      aria-describedby="dossier-description"
    >
      <div className="dossier-topline">
        <span>ARCHITECTURE NOTE / 001</span>
        <span>TRUST BOUNDARY STUDY</span>
      </div>

      <div className="dossier-canvas">
        <span className="registration registration-a" aria-hidden="true" />
        <span className="registration registration-b" aria-hidden="true" />
        <span className="path path-a" aria-hidden="true" />
        <span className="path path-b" aria-hidden="true" />
        <span className="path path-c" aria-hidden="true" />
        <span className="boundary-outline" aria-hidden="true" />

        {nodes.map((node) => (
          <button
            className={`dossier-node ${node.className}`}
            type="button"
            key={node.label}
            aria-label={`${node.eyebrow}: ${node.label}. Focus to trace this system path.`}
          >
            <span>{node.eyebrow}</span>
            <strong>{node.label}</strong>
            <small>{node.note}</small>
          </button>
        ))}

        <div className="audit-note">
          <span>CONTROL EVIDENCE</span>
          <strong>Audit trail</strong>
          <small>Who / what / when</small>
        </div>
      </div>

      <figcaption id="dossier-caption">
        <span>FIELD NOTE</span>
        Reliable systems make ownership, failure paths, and evidence visible.
      </figcaption>
      <p id="dossier-description" className="sr-only">
        A diagram showing fragmented operational inputs passing through a
        controlled boundary with rules, integrations, and an audit trail to
        produce a reliable operational outcome.
      </p>
    </figure>
  );
}
