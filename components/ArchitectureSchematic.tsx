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
  radius = 3.4,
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
        y={sub ? y + h / 2 - 4 : y + h / 2 + 4.5}
        textAnchor="middle"
        className="sch-label"
        fill={highlight ? "var(--ink)" : "var(--ink-secondary)"}
      >
        {label}
      </text>
      {sub ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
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
  const p1 = "M 136 68 C 185 68, 185 136, 234 136";
  const p2 = "M 136 136 L 234 136";
  const p3 = "M 136 204 C 185 204, 185 136, 234 136";
  const p4 = "M 394 120 C 429 120, 429 82, 464 82";
  const p5 = "M 394 152 C 429 152, 429 190, 464 190";

  return (
    <svg
      viewBox="0 0 640 272"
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

      <NodeBox x={20} y={46} w={116} h={44} label="Sales" sub="Live WS" accentVar={accentVar} />
      <NodeBox x={20} y={114} w={116} h={44} label="Admin" sub="Live WS" accentVar={accentVar} />
      <NodeBox x={20} y={182} w={116} h={44} label="Ops" sub="Live WS" accentVar={accentVar} />

      <NodeBox
        x={234}
        y={92}
        w={160}
        h={88}
        label="FastAPI Core"
        sub="Postgres · Azure"
        highlight
        accentVar={accentVar}
      />

      <NodeBox x={464} y={56} w={156} h={52} label="AutoCount" sub="Cloud → On-prem" accentVar={accentVar} />
      <NodeBox x={464} y={164} w={156} h={52} label="Curlec" sub="Webhooks" accentVar={accentVar} />
    </svg>
  );
}

function IcsSchematic({ accentVar }: { accentVar: string }) {
  const p1 = "M 136 136 L 196 136";
  const p2 = "M 360 112 C 394 112, 394 60, 428 60";
  const p3 = "M 360 136 L 428 136";
  const p4 = "M 360 160 C 394 160, 394 212, 428 212";

  return (
    <svg
      viewBox="0 0 640 272"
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

      <NodeBox x={20} y={106} w={116} h={60} label="Entra ID" sub="SSO Gate" accentVar={accentVar} />
      <NodeBox
        x={196}
        y={92}
        w={164}
        h={88}
        label="RBAC Core"
        sub="Bicep · Cloud Run"
        highlight
        accentVar={accentVar}
      />

      <NodeBox x={428} y={34} w={192} h={52} label="MCP AI Chat" sub="Scoped SOP retrieval" accentVar={accentVar} />
      <NodeBox x={428} y={110} w={192} h={52} label="Audit + Backup" sub="NPRA / MOH · Supabase" accentVar={accentVar} />
      <NodeBox x={428} y={186} w={192} h={52} label="Visitor PWA" sub="QR / Barcode offline" accentVar={accentVar} />
    </svg>
  );
}

function IqiSchematic({ accentVar }: { accentVar: string }) {
  const p1 = "M 152 64 C 188 64, 188 108, 224 108";
  const p2 = "M 152 140 C 188 140, 188 108, 224 108";
  const p3 = "M 384 108 L 452 108";
  const p4 = "M 384 210 L 452 210";

  return (
    <svg
      viewBox="0 0 640 272"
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

      <NodeBox x={20} y={40} w={132} h={48} label="Image In" sub="Field photos" accentVar={accentVar} />
      <NodeBox x={20} y={116} w={132} h={48} label="Voice In" sub="Audio capture" accentVar={accentVar} />

      <NodeBox
        x={224}
        y={72}
        w={160}
        h={72}
        label="AWS Lambda"
        sub="LLM extraction"
        highlight
        accentVar={accentVar}
      />
      <NodeBox x={452} y={82} w={168} h={52} label="Structured DB" sub="Filament · IVM" accentVar={accentVar} />

      <g>
        <rect
          x={20}
          y={184}
          width={364}
          height={52}
          rx={10}
          fill="var(--sch-node-bg)"
          stroke="var(--sch-node-border)"
        />
        <text x={36} y={205} className="sch-label" fill="var(--ink-secondary)">
          Corcel / WP Query Efficiency
        </text>
        <rect x={36} y={216} width={250} height={6} rx={3} fill="var(--sch-wire)" />
        <motion.rect
          x={36}
          y={216}
          height={6}
          rx={3}
          fill={accentVar}
          initial={{ width: 108 }}
          whileInView={{ width: 210 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <text x={368} y={222} textAnchor="end" className="sch-sub" fill={accentVar}>
          +50%
        </text>
      </g>
      <NodeBox x={452} y={184} w={168} h={52} label="Stripe Events" sub="Isolated ledger" accentVar={accentVar} />
    </svg>
  );
}

function MyegSchematic({ accentVar }: { accentVar: string }) {
  const rails = [
    { y: 36, name: "RHB / Maybank" },
    { y: 90, name: "CardBiz / Atome" },
    { y: 144, name: "Ksher / CCS" },
    { y: 198, name: "MyDC Crypto" },
  ];

  const fanPaths = rails.map(
    (r) => `M 172 ${r.y + 19} C 208 ${r.y + 19}, 208 136, 244 136`,
  );
  const outA = "M 400 118 C 434 118, 434 82, 468 82";
  const outB = "M 400 154 C 434 154, 434 190, 468 190";

  return (
    <svg
      viewBox="0 0 640 272"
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
        <NodeBox key={r.name} x={20} y={r.y} w={152} h={38} label={r.name} accentVar={accentVar} />
      ))}

      <NodeBox
        x={244}
        y={92}
        w={156}
        h={88}
        label="Adapter Hub"
        sub="Idempotent API"
        highlight
        accentVar={accentVar}
      />

      <NodeBox x={468} y={56} w={152} h={52} label="Settlement" sub="Audit & retries" accentVar={accentVar} />
      <NodeBox x={468} y={164} w={152} h={52} label="MoH Live" sub="SafeTravel · WS" accentVar={accentVar} />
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
