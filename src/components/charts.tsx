import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  info: "#2563eb",
  neutral: "#a1a1aa",
  default: "#2563eb",
};

type Series = {
  name: string;
  data: number[];
  tone?: "info" | "neutral";
};

export function BarChartView({
  categories,
  series,
  height = 250,
  valueSuffix = "",
  showValues,
  normalized,
  stacked,
}: {
  categories: string[];
  series: Series[];
  height?: number;
  valueSuffix?: string;
  showValues?: boolean;
  normalized?: boolean;
  stacked?: boolean;
}) {
  const data = categories.map((cat, i) => {
    const point: Record<string, string | number> = { name: cat };
    series.forEach((s) => {
      point[s.name] = s.data[i];
    });
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} domain={normalized ? [0, 100] : undefined} />
        <Tooltip
          formatter={(value: number) => `${value}${valueSuffix}`}
          contentStyle={{ fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {series.map((s, idx) => (
          <Bar
            key={s.name}
            dataKey={s.name}
            stackId={stacked ? "stack" : undefined}
            fill={COLORS[s.tone ?? "default"] ?? (idx === 0 ? COLORS.info : COLORS.neutral)}
            label={
              showValues
                ? {
                    position: "top",
                    fontSize: 11,
                    formatter: (v: number) => `${v}${valueSuffix}`,
                  }
                : false
            }
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LineChartView({
  categories,
  series,
  height = 280,
}: {
  categories: string[];
  series: Series[];
  height?: number;
}) {
  const data = categories.map((cat, i) => {
    const point: Record<string, string | number> = { name: cat };
    series.forEach((s) => {
      point[s.name] = s.data[i];
    });
    return point;
  });

  const lineColors = ["#2563eb", "#71717a"];

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip contentStyle={{ fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {series.map((s, idx) => (
          <Line
            key={s.name}
            type="monotone"
            dataKey={s.name}
            stroke={lineColors[idx % lineColors.length]}
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
