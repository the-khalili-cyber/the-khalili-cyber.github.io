"use client";

import { motion } from "motion/react";

type SchematicProps = {
  projectId: string;
  accent: "cyan" | "emerald" | "amber";
  variant?: "chapter" | "drawer";
};

function Packet({
  d,
  color,
  duration = 2.6,
  delay = 0,
  radius = 3.2,
}: {
  d: string;
  color: string;
  duration?: number;
  delay?: number;
  radius?: number;
}) {
  return (
    <motion.circle
      r={radius}
      fill={color}
      initial={{ offsetDistance: "0%", opacity: 0 }}
      animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      style={{ offsetPath: `path("${d}")` }}
    />
  );
}

function NodeBox({
  x,
  y,
  w,
  h,
  label,
  sub,
  highlight = false,
  accentVar,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  highlight?: boolean;
  accentVar: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={highlight ? "var(--sch-node-active)" : "var(--sch-node-bg)"}
        stroke={highlight ? accentVar : "var(--sch-node-border)"}
        strokeWidth={highlight ? 1.4 : 1}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 4}
        textAnchor="middle"
        className="sch-label"
        fill={highlight ? "var(--ink)" : "var(--ink-secondary)"}
      >
        {label}
      </text>
      {sub ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 11}
          textAnchor="middle"
          className="sch-sub"
          fill="var(--subtle)"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function CamsSchematic({ accentVar }: { accentVar: string }) {
  const p1 = "M 110 74 C 155 74, 155 128, 198 128";
  const p2 = "M 110 128 L 198 128";
  const p3 = "M 110 182 C 155 182, 155 128, 198 128";
  const p4 = "M 326 112 C 368 112, 368 78, 404 78";
  const p5 = "M 326 144 C 368 144, 368 178, 404 178";

  return (
    <svg
      viewBox="0 0 540 256"
      className="schematic-svg"
      role="img"
      aria-label="CAMS real-time WebSocket, FastAPI core, AutoCount sync, and Razorpay Curlec architecture diagram"
    >
      <g className="sch-paths" fill="none" stroke="var(--sch-wire)" strokeWidth="1.25">
        <path d={p1} />
        <path d={p2} />
        <path d={p3} />
        <path d={p4} />
        <path d={p5} />
      </g>

      <g className="sch-packets">
        <Packet d={p1} color={accentVar} duration={2.4} delay={0} />
        <Packet d={p2} color={accentVar} duration={2.0} delay={0.6} />
        <Packet d={p3} color={accentVar} duration={2.4} delay={1.1} />
        <Packet d={p4} color="var(--emerald)" duration={2.2} delay={0.3} />
        <Packet d={p5} color="var(--amber)" duration={2.3} delay={0.9} />
      </g>

      <NodeBox x={20} y={54} w={90} h={40} label="Sales" sub="Live WS" accentVar={accentVar} />
      <NodeBox x={20} y={108} w={90} h={40} label="Admin" sub="Live WS" accentVar={accentVar} />
      <NodeBox x={20} y={162} w={90} h={40} label="Ops" sub="Live WS" accentVar={accentVar} />

      <NodeBox
        x={198}
        y={88}
        w={128}
        h={80}
        label="FastAPI Core"
        sub="Postgres · Azure"
        highlight
        accentVar={accentVar}
      />

      <NodeBox x={404} y={54} w={116} h={48} label="AutoCount" sub="Cloud → On-prem" accentVar={accentVar} />
      <NodeBox x={404} y={154} w={116} h={48} label="Curlec" sub="Webhooks" accentVar={accentVar} />
    </svg>
  );
}

function IcsSchematic({ accentVar }: { accentVar: string }) {
  const p1 = "M 118 128 L 164 128";
  const p2 = "M 278 106 C 322 106, 326 60, 368 60";
  const p3 = "M 278 128 L 368 128";
  const p4 = "M 278 150 C 322 150, 326 196, 368 196";

  return (
    <svg
      viewBox="0 0 540 256"
      className="schematic-svg"
      role="img"
      aria-label="ICS Entra ID SSO, RBAC policy gate, MCP AI knowledge chat, audit trail, and QR PWA architecture diagram"
    >
      <g className="sch-paths" fill="none" stroke="var(--sch-wire)" strokeWidth="1.25">
        <path d={p1} />
        <path d={p2} />
        <path d={p3} />
        <path d={p4} />
      </g>

      <g className="sch-packets">
        <Packet d={p1} color={accentVar} duration={1.9} delay={0} />
        <Packet d={p2} color="var(--cyan)" duration={2.5} delay={0.4} />
        <Packet d={p3} color={accentVar} duration={2.1} delay={0.9} />
        <Packet d={p4} color="var(--amber)" duration={2.6} delay={1.3} />
      </g>

      <NodeBox x={18} y={100} w={100} h={56} label="Entra ID" sub="SSO Gate" accentVar={accentVar} />
      <NodeBox
        x={164}
        y={86}
        w={114}
        h={84}
        label="RBAC Core"
        sub="Bicep · Cloud Run"
        highlight
        accentVar={accentVar}
      />

      <NodeBox x={368} y={36} w={152} h={48} label="MCP AI Chat" sub="Scoped SOP retrieval" accentVar={accentVar} />
      <NodeBox x={368} y={104} w={152} h={48} label="Audit + Backup" sub="NPRA / MOH · Supabase" accentVar={accentVar} />
      <NodeBox x={368} y={172} w={152} h={48} label="Visitor PWA" sub="QR / Barcode offline" accentVar={accentVar} />
    </svg>
  );
}

function IqiSchematic({ accentVar }: { accentVar: string }) {
  const p1 = "M 122 68 C 166 68, 166 106, 206 106";
  const p2 = "M 122 140 C 166 140, 166 106, 206 106";
  const p3 = "M 326 106 L 382 106";
  const p4 = "M 326 196 L 382 196";

  return (
    <svg
      viewBox="0 0 540 256"
      className="schematic-svg"
      role="img"
      aria-label="IQI Global multimodal AI inventory extraction, Stripe settlement, and Corcel query efficiency optimization diagram"
    >
      <g className="sch-paths" fill="none" stroke="var(--sch-wire)" strokeWidth="1.25">
        <path d={p1} />
        <path d={p2} />
        <path d={p3} />
        <path d={p4} />
      </g>

      <g className="sch-packets">
        <Packet d={p1} color={accentVar} duration={2.2} delay={0} />
        <Packet d={p2} color="var(--cyan)" duration={2.3} delay={0.7} />
        <Packet d={p3} color="var(--emerald)" duration={2.0} delay={1.2} />
        <Packet d={p4} color={accentVar} duration={2.2} delay={0.4} />
      </g>

      <NodeBox x={20} y={46} w={102} h={44} label="Image In" sub="Field photos" accentVar={accentVar} />
      <NodeBox x={20} y={118} w={102} h={44} label="Voice In" sub="Audio capture" accentVar={accentVar} />

      <NodeBox
        x={206}
        y={72}
        w={120}
        h={68}
        label="AWS Lambda"
        sub="LLM extraction"
        highlight
        accentVar={accentVar}
      />
      <NodeBox x={382} y={82} w={138} h={48} label="Structured DB" sub="Filament · IVM" accentVar={accentVar} />

      {/* Bottom isolated lane: Query efficiency meter + Stripe */}
      <g>
        <rect
          x={20}
          y={174}
          width={306}
          height={44}
          rx={10}
          fill="var(--sch-node-bg)"
          stroke="var(--sch-node-border)"
        />
        <text x={36} y={193} className="sch-label" fill="var(--ink-secondary)">
          Corcel / WP Query Efficiency
        </text>
        <rect x={36} y={201} width={210} height={5} rx={3} fill="var(--sch-wire)" />
        <motion.rect
          x={36}
          y={201}
          height={5}
          rx={3}
          fill={accentVar}
          initial={{ width: 92 }}
          whileInView={{ width: 178 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <text x={294} y={206} textAnchor="end" className="sch-sub" fill={accentVar}>
          +50%
        </text>
      </g>
      <NodeBox x={382} y={172} w={138} h={48} label="Stripe Events" sub="Isolated ledger" accentVar={accentVar} />
    </svg>
  );
}

function MyegSchematic({ accentVar }: { accentVar: string }) {
  const rails = [
    { y: 46, name: "RHB / Maybank" },
    { y: 98, name: "CardBiz / Atome" },
    { y: 150, name: "Ksher / CCS" },
    { y: 202, name: "MyDC Crypto" },
  ];

  const fanPaths = rails.map(
    (r) => `M 142 ${r.y + 18} C 188 ${r.y + 18}, 188 128, 224 128`,
  );
  const outA = "M 346 112 C 378 112, 378 78, 408 78";
  const outB = "M 346 144 C 378 144, 378 178, 408 178";

  return (
    <svg
      viewBox="0 0 540 256"
      className="schematic-svg"
      role="img"
      aria-label="MYEG multi-acquirer payment gateway adapter layer and Ministry of Health MySafeTravel Socket.IO architecture diagram"
    >
      <g className="sch-paths" fill="none" stroke="var(--sch-wire)" strokeWidth="1.25">
        {fanPaths.map((d) => (
          <path key={d} d={d} />
        ))}
        <path d={outA} />
        <path d={outB} />
      </g>

      <g className="sch-packets">
        {fanPaths.map((d, i) => (
          <Packet
            key={d}
            d={d}
            color={i % 2 === 0 ? accentVar : "var(--cyan)"}
            duration={2.3 + i * 0.15}
            delay={i * 0.35}
          />
        ))}
        <Packet d={outA} color={accentVar} duration={2.1} delay={0.3} />
        <Packet d={outB} color="var(--amber)" duration={2.4} delay={1.0} />
      </g>

      {rails.map((r) => (
        <NodeBox key={r.name} x={18} y={r.y} w={124} h={36} label={r.name} accentVar={accentVar} />
      ))}

      <NodeBox
        x={224}
        y={86}
        w={122}
        h={84}
        label="Adapter Hub"
        sub="Idempotent API"
        highlight
        accentVar={accentVar}
      />

      <NodeBox x={408} y={54} w={114} h={48} label="Settlement" sub="Audit & retries" accentVar={accentVar} />
      <NodeBox x={408} y={154} w={114} h={48} label="MoH Live" sub="SafeTravel · WS" accentVar={accentVar} />
    </svg>
  );
}

export function ArchitectureSchematic({
  projectId,
  accent,
  variant = "chapter",
}: SchematicProps) {
  const accentVar =
    accent === "emerald"
      ? "var(--emerald)"
      : accent === "amber"
        ? "var(--amber)"
        : "var(--cyan)";

  return (
    <div
      className={`schematic-frame schematic-${variant}`}
      data-accent={accent}
      aria-hidden="false"
    >
      <div className="schematic-grid-bg" aria-hidden="true" />
      {projectId === "cryocord-cams" ? (
        <CamsSchematic accentVar={accentVar} />
      ) : projectId === "cryocord-ics" ? (
        <IcsSchematic accentVar={accentVar} />
      ) : projectId === "iqi-payments-ai" ? (
        <IqiSchematic accentVar={accentVar} />
      ) : (
        <MyegSchematic accentVar={accentVar} />
      )}
    </div>
  );
}
