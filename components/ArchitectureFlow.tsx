"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { useState } from "react";

type FlowProps = {
  projectId: string;
  accent: "cyan" | "emerald" | "amber";
  variant?: "chapter" | "drawer";
};

type FlowNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  highlight?: boolean;
  delay: number;
  glowColor: string;
};

type FlowEdge = {
  id: string;
  from: string;
  to: string;
  d: string;
  color: string;
  delay: number;
};

type FlowSpec = {
  ariaLabel: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  meter?: {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    value: string;
    fillFrom: number;
    fillTo: number;
    trackW: number;
  };
};

// Master cycle synced across source → in-beams → hub → out-beams → target ignitions
// Active travel per beam ≈ 28% of 3.8s = ~1.06s
const FAN_DURATION = "3.8s";

function getFlowSpec(projectId: string, accentVar: string): FlowSpec {
  if (projectId === "cryocord-cams") {
    return {
      ariaLabel:
        "CAMS real-time WebSocket, FastAPI core, AutoCount sync, and Razorpay Curlec fan-out flow diagram",
      nodes: [
        { id: "sales", x: 20, y: 46, w: 118, h: 46, label: "Sales", sub: "Live WS", delay: 0, glowColor: accentVar },
        { id: "admin", x: 20, y: 113, w: 118, h: 46, label: "Admin", sub: "Live WS", delay: 0.08, glowColor: accentVar },
        { id: "ops", x: 20, y: 180, w: 118, h: 46, label: "Ops", sub: "Live WS", delay: 0.16, glowColor: accentVar },
        {
          id: "core",
          x: 230,
          y: 90,
          w: 168,
          h: 92,
          label: "FastAPI Core",
          sub: "Postgres · Azure",
          highlight: true,
          delay: 0.96,
          glowColor: accentVar,
        },
        { id: "autocount", x: 462, y: 54, w: 158, h: 54, label: "AutoCount", sub: "Cloud → On-prem", delay: 1.98, glowColor: "var(--emerald)" },
        { id: "curlec", x: 462, y: 164, w: 158, h: 54, label: "Curlec", sub: "Webhooks", delay: 2.08, glowColor: "var(--amber)" },
      ],
      edges: [
        { id: "e1", from: "sales", to: "core", d: "M 138 69 C 184 69, 184 136, 230 136", color: accentVar, delay: 0.06 },
        { id: "e2", from: "admin", to: "core", d: "M 138 136 L 230 136", color: accentVar, delay: 0.14 },
        { id: "e3", from: "ops", to: "core", d: "M 138 203 C 184 203, 184 136, 230 136", color: accentVar, delay: 0.22 },
        { id: "e4", from: "core", to: "autocount", d: "M 398 118 C 430 118, 430 81, 462 81", color: "var(--emerald)", delay: 1.08 },
        { id: "e5", from: "core", to: "curlec", d: "M 398 154 C 430 154, 430 191, 462 191", color: "var(--amber)", delay: 1.18 },
      ],
    };
  }

  if (projectId === "cryocord-ics") {
    return {
      ariaLabel:
        "ICS Entra ID SSO, RBAC core, MCP AI knowledge chat, audit trail, and visitor PWA fan-out flow diagram",
      nodes: [
        { id: "entra", x: 20, y: 106, w: 118, h: 60, label: "Entra ID", sub: "SSO Gate", delay: 0, glowColor: accentVar },
        {
          id: "rbac",
          x: 196,
          y: 90,
          w: 168,
          h: 92,
          label: "RBAC Core",
          sub: "Bicep · Cloud Run",
          highlight: true,
          delay: 0.96,
          glowColor: accentVar,
        },
        { id: "mcp", x: 426, y: 32, w: 194, h: 54, label: "MCP AI Chat", sub: "Scoped SOP retrieval", delay: 1.98, glowColor: "var(--cyan)" },
        { id: "audit", x: 426, y: 109, w: 194, h: 54, label: "Audit + Backup", sub: "NPRA / MOH · Supabase", delay: 2.08, glowColor: accentVar },
        { id: "pwa", x: 426, y: 186, w: 194, h: 54, label: "Visitor PWA", sub: "QR / Barcode offline", delay: 2.18, glowColor: "var(--amber)" },
      ],
      edges: [
        { id: "e1", from: "entra", to: "rbac", d: "M 138 136 L 196 136", color: accentVar, delay: 0.08 },
        { id: "e2", from: "rbac", to: "mcp", d: "M 364 112 C 395 112, 395 59, 426 59", color: "var(--cyan)", delay: 1.08 },
        { id: "e3", from: "rbac", to: "audit", d: "M 364 136 L 426 136", color: accentVar, delay: 1.18 },
        { id: "e4", from: "rbac", to: "pwa", d: "M 364 160 C 395 160, 395 213, 426 213", color: "var(--amber)", delay: 1.28 },
      ],
    };
  }

  if (projectId === "iqi-payments-ai") {
    return {
      ariaLabel:
        "IQI Global multimodal AI inventory extraction, Stripe settlement, and Corcel query efficiency fan-out flow diagram",
      nodes: [
        { id: "img", x: 20, y: 38, w: 136, h: 50, label: "Image In", sub: "Field photos", delay: 0, glowColor: accentVar },
        { id: "voice", x: 20, y: 112, w: 136, h: 50, label: "Voice In", sub: "Audio capture", delay: 0.1, glowColor: "var(--cyan)" },
        {
          id: "lambda",
          x: 222,
          y: 66,
          w: 164,
          h: 76,
          label: "AWS Lambda",
          sub: "LLM extraction",
          highlight: true,
          delay: 0.96,
          glowColor: accentVar,
        },
        { id: "db", x: 450, y: 77, w: 170, h: 54, label: "Structured DB", sub: "Filament · IVM", delay: 1.98, glowColor: "var(--emerald)" },
        { id: "stripe", x: 450, y: 184, w: 170, h: 54, label: "Stripe Events", sub: "Isolated ledger", delay: 2.08, glowColor: accentVar },
      ],
      edges: [
        { id: "e1", from: "img", to: "lambda", d: "M 156 63 C 189 63, 189 104, 222 104", color: accentVar, delay: 0.08 },
        { id: "e2", from: "voice", to: "lambda", d: "M 156 137 C 189 137, 189 104, 222 104", color: "var(--cyan)", delay: 0.16 },
        { id: "e3", from: "lambda", to: "db", d: "M 386 104 L 450 104", color: "var(--emerald)", delay: 1.08 },
        { id: "e4", from: "lambda", to: "stripe", d: "M 386 211 L 450 211", color: accentVar, delay: 1.18 },
      ],
      meter: {
        x: 20,
        y: 184,
        w: 366,
        h: 54,
        label: "Corcel / WP Query Efficiency",
        value: "+50%",
        fillFrom: 108,
        fillTo: 218,
        trackW: 256,
      },
    };
  }

  // MYEG Payment Gateway & MoH Systems
  const rails = [
    { id: "rhb", y: 34, name: "RHB / Maybank" },
    { id: "card", y: 89, name: "CardBiz / Atome" },
    { id: "ksher", y: 144, name: "Ksher / CCS" },
    { id: "mydc", y: 199, name: "MyDC Crypto" },
  ];

  return {
    ariaLabel:
      "MYEG multi-acquirer payment gateway adapter hub and Ministry of Health MySafeTravel Socket.IO fan-out flow diagram",
    nodes: [
      ...rails.map((r, i) => ({
        id: r.id,
        x: 20,
        y: r.y,
        w: 154,
        h: 40,
        label: r.name,
        delay: i * 0.08,
        glowColor: i % 2 === 0 ? accentVar : "var(--cyan)",
      })),
      {
        id: "hub",
        x: 242,
        y: 90,
        w: 160,
        h: 92,
        label: "Adapter Hub",
        sub: "Idempotent API",
        highlight: true,
        delay: 0.96,
        glowColor: accentVar,
      },
      { id: "settle", x: 468, y: 54, w: 152, h: 54, label: "Settlement", sub: "Audit & retries", delay: 1.98, glowColor: accentVar },
      { id: "moh", x: 468, y: 164, w: 152, h: 54, label: "MoH Live", sub: "SafeTravel · WS", delay: 2.08, glowColor: "var(--amber)" },
    ],
    edges: [
      ...rails.map((r, i) => ({
        id: `rail-${r.id}`,
        from: r.id,
        to: "hub",
        d: `M 174 ${r.y + 20} C 208 ${r.y + 20}, 208 136, 242 136`,
        color: i % 2 === 0 ? accentVar : "var(--cyan)",
        delay: 0.06 + i * 0.08,
      })),
      { id: "out-settle", from: "hub", to: "settle", d: "M 402 118 C 435 118, 435 81, 468 81", color: accentVar, delay: 1.08 },
      { id: "out-moh", from: "hub", to: "moh", d: "M 402 154 C 435 154, 435 191, 468 191", color: "var(--amber)", delay: 1.18 },
    ],
  };
}

export function ArchitectureFlow({
  projectId,
  accent,
  variant = "chapter",
}: FlowProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const accentVar =
    accent === "emerald"
      ? "var(--emerald)"
      : accent === "amber"
        ? "var(--amber)"
        : "var(--cyan)";

  const spec = getFlowSpec(projectId, accentVar);

  const connectedNodes = new Set<string>();
  const connectedEdges = new Set<string>();
  if (hoveredNode) {
    connectedNodes.add(hoveredNode);
    for (const edge of spec.edges) {
      if (edge.from === hoveredNode || edge.to === hoveredNode) {
        connectedEdges.add(edge.id);
        connectedNodes.add(edge.from);
        connectedNodes.add(edge.to);
      }
    }
  }

  return (
    <div
      className={`flow-stage flow-${variant}`}
      data-accent={accent}
      style={{ "--fan-d": FAN_DURATION } as CSSProperties}
      onPointerLeave={() => setHoveredNode(null)}
    >
      <svg
        viewBox="0 0 640 272"
        className="flow-svg"
        role="img"
        aria-label={spec.ariaLabel}
      >
        {/* Base curved Bézier rails (scroll-drawn once on entrance) */}
        <g fill="none">
          {spec.edges.map((edge, idx) => {
            const isActive = !hoveredNode || connectedEdges.has(edge.id);
            return (
              <motion.path
                key={edge.id}
                d={edge.d}
                stroke={hoveredNode && connectedEdges.has(edge.id) ? edge.color : "var(--flow-wire)"}
                strokeWidth={hoveredNode && connectedEdges.has(edge.id) ? 1.8 : 1.3}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: isActive ? 1 : 0.22 }}
                viewport={{ once: true, amount: 0.2 }}
                animate={{ opacity: isActive ? 1 : 0.22 }}
                transition={{
                  pathLength: { duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.22 },
                }}
              />
            );
          })}
        </g>

        {/* Supermotion UI-style synchronized light-beam streaks (soft aura + bright streak) */}
        <g fill="none" strokeLinecap="round">
          {spec.edges.map((edge) => {
            const isActive = !hoveredNode || connectedEdges.has(edge.id);
            const beamStyle = {
              "--fan-delay": `${edge.delay}s`,
              opacity: isActive ? 1 : 0.14,
              transition: "opacity 220ms ease",
            } as CSSProperties;
            return (
              <g key={`beam-${edge.id}`} style={beamStyle}>
                <path
                  d={edge.d}
                  pathLength={1}
                  stroke={edge.color}
                  strokeWidth={6}
                  className="fan-beam-aura"
                />
                <path
                  d={edge.d}
                  pathLength={1}
                  stroke={edge.color}
                  strokeWidth={2.4}
                  className="fan-beam"
                />
              </g>
            );
          })}
        </g>

        {/* Interactive nodes with synchronized Fan-Out arrival/departure ignition rings */}
        {spec.nodes.map((node, idx) => {
          const isLit = !hoveredNode || connectedNodes.has(node.id);
          const isFocused = hoveredNode === node.id;
          const cx = node.x + node.w / 2;
          const cy = node.y + node.h / 2;
          const nodeStyle = {
            "--fan-delay": `${node.delay}s`,
            transformOrigin: `${cx}px ${cy}px`,
            cursor: "pointer",
          } as CSSProperties;

          return (
            <motion.g
              key={node.id}
              className="flow-node"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{
                opacity: isLit ? 1 : 0.36,
                scale: isFocused ? 1.04 : 1,
              }}
              transition={{
                opacity: { duration: 0.22 },
                scale: { type: "spring", stiffness: 420, damping: 28 },
                default: { duration: 0.42, delay: 0.08 + idx * 0.05, ease: [0.16, 1, 0.3, 1] },
              }}
              style={nodeStyle}
              onPointerEnter={() => setHoveredNode(node.id)}
            >
              {/* Expanding accent pulse ring synced to beam arrival/departure */}
              <rect
                x={node.x - 4}
                y={node.y - 4}
                width={node.w + 8}
                height={node.h + 8}
                rx={15}
                fill="none"
                stroke={node.glowColor}
                strokeWidth={1.6}
                className="fan-ring"
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />

              {/* Base frosted glass node */}
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx={12}
                fill={
                  node.highlight || isFocused
                    ? "var(--flow-node-active)"
                    : "var(--flow-node-bg)"
                }
                stroke={
                  node.highlight || isFocused
                    ? accentVar
                    : "var(--flow-node-border)"
                }
                strokeWidth={node.highlight || isFocused ? 1.5 : 1}
              />

              {/* Synchronized border ignition flash overlay */}
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx={12}
                fill="none"
                stroke={node.glowColor}
                strokeWidth={2}
                className="fan-flash"
              />

              <text
                x={cx}
                y={node.sub ? cy - 4 : cy + 4.5}
                textAnchor="middle"
                className="flow-label"
                fill={node.highlight || isFocused ? "var(--ink)" : "var(--ink-secondary)"}
              >
                {node.label}
              </text>
              {node.sub ? (
                <text
                  x={cx}
                  y={cy + 12}
                  textAnchor="middle"
                  className="flow-sub"
                  fill="var(--subtle)"
                >
                  {node.sub}
                </text>
              ) : null}
            </motion.g>
          );
        })}

        {/* Animated query-efficiency meter for IQI Global */}
        {spec.meter ? (
          <motion.g
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <rect
              x={spec.meter.x}
              y={spec.meter.y}
              width={spec.meter.w}
              height={spec.meter.h}
              rx={12}
              fill="var(--flow-node-bg)"
              stroke="var(--flow-node-border)"
            />
            <text
              x={spec.meter.x + 16}
              y={spec.meter.y + 22}
              className="flow-label"
              fill="var(--ink-secondary)"
            >
              {spec.meter.label}
            </text>
            <rect
              x={spec.meter.x + 16}
              y={spec.meter.y + 33}
              width={spec.meter.trackW}
              height={6}
              rx={3}
              fill="var(--flow-wire)"
            />
            <motion.rect
              x={spec.meter.x + 16}
              y={spec.meter.y + 33}
              height={6}
              rx={3}
              fill={accentVar}
              initial={{ width: spec.meter.fillFrom }}
              whileInView={{ width: spec.meter.fillTo }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            />
            <text
              x={spec.meter.x + spec.meter.w - 16}
              y={spec.meter.y + 40}
              textAnchor="end"
              className="flow-sub"
              fill={accentVar}
            >
              {spec.meter.value}
            </text>
          </motion.g>
        ) : null}
      </svg>
    </div>
  );
}
