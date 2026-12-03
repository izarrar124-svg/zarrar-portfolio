"use client";

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";

type Tool = {
  name: string;
  blurb: string;
  src: string;
  x: string;
  xSm: string;
  top: string;
  /** behind card = 0, in front of edges = 20 */
  z: 0 | 20;
  size: number;
  tilt: number;
  delay: string;
  /** drag sensitivity multiplier (smaller = farther / subtler) */
  dragUnit: number;
  desktopOnly?: boolean;
};

const tools: Tool[] = [
  {
    name: "Next.js",
    blurb: "App Router delivery",
    src: "/tools/nextjs.svg",
    x: "8%",
    xSm: "8%",
    top: "6%",
    z: 20,
    size: 52,
    tilt: -8,
    delay: "0s",
    dragUnit: 25,
  },
  {
    name: "React",
    blurb: "interfaces that stay fast",
    src: "/tools/react.svg",
    x: "92%",
    xSm: "92%",
    top: "10%",
    z: 0,
    size: 44,
    tilt: 6,
    delay: "0.4s",
    dragUnit: 16,
  },
  {
    name: "TypeScript",
    blurb: "typed end to end",
    src: "/tools/typescript.svg",
    x: "96%",
    xSm: "94%",
    top: "42%",
    z: 20,
    size: 48,
    tilt: -4,
    delay: "0.8s",
    dragUnit: 22,
  },
  {
    name: "Python",
    blurb: "APIs and automation",
    src: "/tools/python.svg",
    x: "4%",
    xSm: "6%",
    top: "48%",
    z: 0,
    size: 42,
    tilt: 7,
    delay: "1.1s",
    dragUnit: 18,
  },
  {
    name: "AWS",
    blurb: "cloud ops daily",
    src: "/tools/aws.svg",
    x: "7%",
    xSm: "8%",
    top: "78%",
    z: 20,
    size: 50,
    tilt: -6,
    delay: "0.2s",
    dragUnit: 20,
  },
  {
    name: "PostgreSQL",
    blurb: "data that holds",
    src: "/tools/postgres.svg",
    x: "93%",
    xSm: "92%",
    top: "76%",
    z: 0,
    size: 40,
    tilt: 5,
    delay: "1.4s",
    dragUnit: 14,
  },
  {
    name: "Docker",
    blurb: "ship the same everywhere",
    src: "/tools/docker.svg",
    x: "18%",
    xSm: "8%",
    top: "28%",
    z: 0,
    size: 36,
    tilt: -3,
    delay: "0.6s",
    dragUnit: 10,
    desktopOnly: true,
  },
  {
    name: "Vercel",
    blurb: "preview every PR",
    src: "/tools/vercel.svg",
    x: "82%",
    xSm: "92%",
    top: "26%",
    z: 0,
    size: 36,
    tilt: 4,
    delay: "1s",
    dragUnit: 10,
    desktopOnly: true,
  },
  {
    name: "Git",
    blurb: "small PRs, clean history",
    src: "/tools/git.svg",
    x: "20%",
    xSm: "8%",
    top: "62%",
    z: 0,
    size: 38,
    tilt: -5,
    delay: "1.6s",
    dragUnit: 12,
    desktopOnly: true,
  },
];

const stageStyle: CSSProperties = {
  position: "relative",
  isolation: "isolate",
  padding: "2.75rem 2rem",
};

const cardStyle: CSSProperties = {
  position: "relative",
  zIndex: 10,
  isolation: "isolate",
};

function FloatingTool({ tool }: { tool: Tool }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0, px: 0, py: 0 });

  function onPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    dragOrigin.current = {
      x: event.clientX,
      y: event.clientY,
      px: offset.x,
      py: offset.y,
    };
  }

  function onPointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!dragging) return;
    const dx = (event.clientX - dragOrigin.current.x) / tool.dragUnit;
    const dy = (event.clientY - dragOrigin.current.y) / tool.dragUnit;
    setOffset({
      x: dragOrigin.current.px + dx,
      y: dragOrigin.current.py + dy,
    });
  }

  function onPointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!dragging) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    setDragging(false);
    setOffset({ x: 0, y: 0 });
  }

  return (
    <div
      ref={rootRef}
      className={`floating-tool${tool.desktopOnly ? " floating-tool-lg" : ""}`}
      style={
        {
          "--x": tool.x,
          "--x-sm": tool.xSm,
          top: tool.top,
          zIndex: tool.z,
          transform: `translate(calc(-50% + ${offset.x * tool.dragUnit}px), calc(-50% + ${offset.y * tool.dragUnit}px))`,
          transition: dragging
            ? "none"
            : "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        } as CSSProperties
      }
    >
      <div
        className="floating-tool-bob"
        style={
          {
            "--tilt": `${tool.tilt}deg`,
            animationDelay: tool.delay,
          } as CSSProperties
        }
      >
        <button
          type="button"
          aria-label={`${tool.name}: ${tool.blurb}`}
          title={`${tool.name} · ${tool.blurb}`}
          className="floating-tool-btn"
          style={{ width: tool.size, height: tool.size }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={() => {
            window.location.href = "/#technologies";
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tool.src} alt="" draggable={false} />
          <span className="floating-tool-tip">
            {tool.name}
            <span> · {tool.blurb}</span>
          </span>
        </button>
      </div>
    </div>
  );
}

export function FloatingHeaderTools() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="floating-tools" aria-label="Technology tools">
      {tools.map((tool) => (
        <FloatingTool key={tool.name} tool={tool} />
      ))}
    </div>
  );
}

export const briefingStageStyle = stageStyle;
export const briefingCardStyle = cardStyle;
