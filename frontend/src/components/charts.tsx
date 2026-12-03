import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { SkillDemand, TimePoint } from '../lib/types';
import { applicationStatusLabel, formatDate } from '../lib/format';
import type { ApplicationStatus } from '../lib/types';

const PALETTE = ['#2448a8', '#fc5400', '#6cd890', '#4860c0', '#0c1818', '#9ca8d8', '#ffa46e', '#1e3a86'];

function ChartEmpty({ message }: { message: string }) {
  return (
    <div className="grid h-full min-h-[180px] place-items-center rounded-md border border-dashed border-ink-200 text-sm text-ink-500">
      {message}
    </div>
  );
}

export function TrendChart({
  data,
  label = 'Applications',
  height = 220,
}: {
  data: TimePoint[];
  label?: string;
  height?: number;
}) {
  if (!data || data.length === 0) {
    return <ChartEmpty message="No activity recorded yet." />;
  }

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
          <defs>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2448a8" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#2448a8" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(value: string) => formatDate(value).replace(/,.*$/, '')}
            tick={{ fill: '#737373', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            minTickGap={16}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: '#737373', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={36}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 6,
              border: '1px solid #e0e7ff',
              boxShadow: '0 8px 24px -16px rgba(0,0,0,0.35)',
              fontSize: 12,
            }}
            labelFormatter={(value) => formatDate(String(value))}
            formatter={(value) => [Number(value), label]}
          />
          <Area
            type="monotone"
            dataKey="count"
            name={label}
            stroke="#2448a8"
            strokeWidth={2}
            fill="url(#trendFill)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StatusBreakdownChart({
  data,
  height = 220,
}: {
  data: Record<string, number>;
  height?: number;
}) {
  const entries = Object.entries(data ?? {}).filter(([, value]) => Number(value) > 0);
  if (entries.length === 0) {
    return <ChartEmpty message="No status data yet." />;
  }

  const chartData = entries.map(([key, value]) => ({
    key,
    name: applicationStatusLabel(key as ApplicationStatus),
    value: Number(value),
  }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#737373', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval={0}
            angle={chartData.length > 5 ? -18 : 0}
            textAnchor={chartData.length > 5 ? 'end' : 'middle'}
            height={chartData.length > 5 ? 48 : 30}
          />
          <YAxis allowDecimals={false} tick={{ fill: '#737373', fontSize: 11 }} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            cursor={{ fill: 'rgba(36,72,168,0.06)' }}
            contentStyle={{
              borderRadius: 6,
              border: '1px solid #e0e7ff',
              boxShadow: '0 8px 24px -16px rgba(0,0,0,0.35)',
              fontSize: 12,
            }}
            formatter={(value) => [Number(value), 'Applications']}
          />
          <Bar dataKey="value" radius={[3, 3, 0, 0]} maxBarSize={54}>
            {chartData.map((entry, index) => (
              <Cell key={entry.key} fill={PALETTE[index % PALETTE.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SkillDemandChart({
  data,
  height = 260,
}: {
  data: SkillDemand[];
  height?: number;
}) {
  if (!data || data.length === 0) {
    return <ChartEmpty message="No skill demand data yet." />;
  }

  const chartData = data.slice(0, 8).map((item) => ({
    skill: item.skill,
    demand: item.demand,
    hasSkill: item.hasSkill,
  }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 16, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" horizontal={false} />
          <XAxis type="number" allowDecimals={false} tick={{ fill: '#737373', fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis
            type="category"
            dataKey="skill"
            width={118}
            tick={{ fill: '#404040', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(36,72,168,0.06)' }}
            contentStyle={{
              borderRadius: 6,
              border: '1px solid #e0e7ff',
              boxShadow: '0 8px 24px -16px rgba(0,0,0,0.35)',
              fontSize: 12,
            }}
            formatter={(value) => [Number(value), 'Open roles requiring it']}
          />
          <Bar dataKey="demand" radius={[0, 3, 3, 0]} maxBarSize={22}>
            {chartData.map((entry) => (
              <Cell key={entry.skill} fill={entry.hasSkill ? '#2448a8' : '#fc5400'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
