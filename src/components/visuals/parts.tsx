import type { ReactNode } from "react";

/** Neutrals are fixed; the accent follows the tone the drawing sits on. */
export const ink = {
  window: "#ffffff",
  soft: "#eef1f5",
  line: "#d9dee6",
  mid: "#a9b1bd",
  text: "#12151a",
  sub: "#5b6470",
  blue: "var(--tone)",
  pale: "#e9edf5",
  dark: "#20242b",
  darker: "#0b0d10",
};

type TextProps = {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
};

export function Text({ x, y, children, size = 15, fill = ink.text, weight = 500, anchor = "start" }: TextProps) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor}>
      {children}
    </text>
  );
}

type BoxProps = { x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string };

export function Box({ x, y, w, h, r = 8, fill = ink.soft, stroke }: BoxProps) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} />;
}

/** A stand-in for text that would only be noise in an illustration. */
export function Line({
  x,
  y,
  w,
  fill = ink.line,
  h = 8,
}: {
  x: number;
  y: number;
  w: number;
  fill?: string;
  h?: number;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;
}

/** Application window with a title bar. Content is drawn in the same coordinate space. */
export function Window({
  title,
  dark,
  children,
  x = 40,
  y = 36,
  w = 560,
  h = 384,
}: {
  title: string;
  dark?: boolean;
  children?: ReactNode;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}) {
  return (
    <g>
      <Box
        x={x}
        y={y}
        w={w}
        h={h + 24}
        r={14}
        fill={dark ? ink.darker : ink.window}
        stroke={dark ? "#343a44" : undefined}
      />
      <Text x={x + 22} y={y + 31} weight={650} size={16} fill={dark ? "#ffffff" : ink.text}>
        {title}
      </Text>
      <path d={`M${x} ${y + 48}H${x + w}`} stroke={dark ? "#2a2f37" : ink.line} />
      {children}
    </g>
  );
}
