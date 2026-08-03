import { ReactNode, CSSProperties } from "react";

export function Stack({
  gap = 16,
  children,
  style,
  className,
}: {
  gap?: number;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div className={`stack ${className ?? ""}`} style={{ gap, ...style }}>
      {children}
    </div>
  );
}

export function Row({
  gap = 8,
  children,
  wrap,
  align,
  style,
}: {
  gap?: number;
  children: ReactNode;
  wrap?: boolean;
  align?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className="row"
      style={{ gap, flexWrap: wrap ? "wrap" : undefined, alignItems: align, ...style }}
    >
      {children}
    </div>
  );
}

export function Grid({
  columns,
  gap = 16,
  children,
  className,
}: {
  columns: number | string;
  gap?: number;
  children: ReactNode;
  className?: string;
}) {
  const cols =
    typeof columns === "number"
      ? `repeat(${columns}, 1fr)`
      : columns;
  return (
    <div
      className={`grid ${className ?? ""}`}
      style={{ gridTemplateColumns: cols, gap }}
    >
      {children}
    </div>
  );
}

export function H1({ children }: { children: ReactNode }) {
  return <h1>{children}</h1>;
}

export function H2({ children }: { children: ReactNode }) {
  return <h2>{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3>{children}</h3>;
}

export function Text({
  children,
  size,
  tone,
  weight,
}: {
  children: ReactNode;
  size?: "small";
  tone?: "secondary" | "tertiary";
  weight?: "semibold";
}) {
  const classes = [
    size === "small" ? "text-small" : "",
    tone === "secondary" ? "text-secondary" : "",
    tone === "tertiary" ? "text-tertiary" : "",
    weight === "semibold" ? "text-semibold" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return <span className={classes || undefined}>{children}</span>;
}

export function Link({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Divider() {
  return <hr className="divider" />;
}

export function Pill({
  children,
  active,
  size,
  onClick,
}: {
  children: ReactNode;
  active?: boolean;
  size?: "sm";
  onClick?: () => void;
}) {
  const classes = [
    "pill",
    size === "sm" ? "pill-sm" : "",
    active ? "pill-active" : "",
    onClick ? "pill-clickable" : "",
  ]
    .filter(Boolean)
    .join(" ");
  if (onClick) {
    return (
      <button type="button" className={classes} onClick={onClick}>
        {children}
      </button>
    );
  }
  return <span className={classes}>{children}</span>;
}

export function Card({
  children,
  size,
}: {
  children: ReactNode;
  size?: "lg";
}) {
  return <div className={`card ${size === "lg" ? "card-lg" : ""}`}>{children}</div>;
}

export function CardHeader({
  children,
  trailing,
}: {
  children: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div className="card-header">
      <span>{children}</span>
      {trailing}
    </div>
  );
}

export function CardBody({ children }: { children: ReactNode }) {
  return <div className="card-body">{children}</div>;
}

export function Callout({
  tone = "neutral",
  title,
  children,
}: {
  tone?: "info" | "warning" | "success" | "neutral";
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className={`callout callout-${tone}`}>
      {title && <div className="callout-title">{title}</div>}
      <div>{children}</div>
    </div>
  );
}

export function Stat({
  value,
  label,
  tone,
}: {
  value: string;
  label: string;
  tone?: "info" | "success";
}) {
  return (
    <div className="stat">
      <div
        className={`stat-value ${tone === "info" ? "stat-value-info" : ""} ${tone === "success" ? "stat-value-success" : ""}`}
      >
        {value}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

type RowTone = "success" | "neutral";

export function Table({
  headers,
  rows,
  columnAlign,
  rowTone,
  striped,
  stickyHeader,
}: {
  headers: string[];
  rows: (string | ReactNode)[][];
  columnAlign?: ("left" | "center" | "right")[];
  rowTone?: RowTone[];
  striped?: boolean;
  stickyHeader?: boolean;
}) {
  return (
    <div className="table-wrap">
      <table className={striped ? "table-striped" : ""}>
        <thead style={stickyHeader ? { position: "sticky", top: 0, zIndex: 1 } : undefined}>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                style={{
                  textAlign: columnAlign?.[i] ?? "left",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={rowTone?.[ri] === "success" ? "row-success" : ""}
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  style={{
                    textAlign: columnAlign?.[ci] ?? "left",
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CollapsibleSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details className="collapsible" open={defaultOpen}>
      <summary className="collapsible-header">{title}</summary>
      <div className="collapsible-body">{children}</div>
    </details>
  );
}

export function FactBadge({
  children,
  active = false,
}: {
  children: string;
  active?: boolean;
}) {
  return (
    <Pill active={active} size="sm">
      {children}
    </Pill>
  );
}

export function ArrowFlow() {
  return (
    <div className="arrow-flow">
      <div className="arrow-box">
        <Text weight="semibold">著者・権利者</Text>
        <br />
        <Text size="small" tone="secondary">
          著作権／人格権
          <br />
          利用許諾・出版権設定
        </Text>
      </div>
      <span className="arrow-arrow">→</span>
      <div className="arrow-box">
        <Text weight="semibold">出版社</Text>
        <br />
        <Text size="small" tone="secondary">
          編集・電子化・権利確認
          <br />
          価格・販促条件
        </Text>
      </div>
      <span className="arrow-arrow">→</span>
      <div className="arrow-box">
        <Text weight="semibold">取次（任意）</Text>
        <br />
        <Text size="small" tone="secondary">
          納品・請求・メタデータ
          <br />
          複数書店への配信
        </Text>
      </div>
      <span className="arrow-arrow">→</span>
      <div className="arrow-box arrow-box-accent">
        <Text weight="semibold">Renta!／パピレス</Text>
        <br />
        <Text size="small" tone="secondary">
          集客・決済・ビューア
          <br />
          48時間／購入の利用権
        </Text>
      </div>
      <span className="arrow-arrow">→</span>
      <div className="arrow-box">
        <Text weight="semibold">読者</Text>
        <br />
        <Text size="small" tone="secondary">
          物の所有ではなく
          <br />
          契約条件内の閲覧権
        </Text>
      </div>
    </div>
  );
}

export function ArrowFlowSteps({ items }: { items: string[] }) {
  return (
    <div className="arrow-steps">
      {items.map((item, i) => (
        <span key={i} style={{ display: "contents" }}>
          {i > 0 && <span className="arrow-arrow">→</span>}
          <div className="arrow-step">{item}</div>
        </span>
      ))}
    </div>
  );
}
