"use client";

import { useState, useCallback } from "react";
import type { RevenueDataPoint } from "@/data/data";

interface LineChartProps {
  data: RevenueDataPoint[];
}

export default function LineChart({ data }: LineChartProps) {
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    month: string;
    value: number;
  } | null>(null);

  const width = 460;
  const height = 240;
  const padding = { top: 20, right: 20, bottom: 36, left: 60 };

  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.map((d) => d.revenue));
  const minVal = 0;
  const range = maxVal - minVal;

  const yTicks = [0, 7500, 15000, 22500, 30000];

  const getX = useCallback(
    (i: number) => padding.left + (i / (data.length - 1)) * chartW,
    [data.length, chartW, padding.left]
  );

  const getY = useCallback(
    (val: number) => padding.top + chartH - ((val - minVal) / range) * chartH,
    [chartH, padding.top, range]
  );

  const pathD = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(d.revenue)}`)
    .join(" ");

  const handleMouseEnter = (i: number) => {
    const d = data[i];
    setTooltip({
      visible: true,
      x: getX(i),
      y: getY(d.revenue),
      month: d.month,
      value: d.revenue,
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <div className="chart-container" style={{ position: "relative" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto" }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grid lines */}
        {yTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={padding.left}
              y1={getY(tick)}
              x2={width - padding.right}
              y2={getY(tick)}
              stroke="#E5E7EB"
              strokeDasharray="3,3"
              strokeWidth="1"
            />
            <text
              x={padding.left - 8}
              y={getY(tick) + 4}
              textAnchor="end"
              fill="#9CA3AF"
              fontSize="11"
              fontFamily="inherit"
            >
              {tick === 0 ? "0" : tick.toLocaleString()}
            </text>
          </g>
        ))}

        {/* X axis labels */}
        {data.map((d, i) => (
          <text
            key={d.month}
            x={getX(i)}
            y={height - 8}
            textAnchor="middle"
            fill="#9CA3AF"
            fontSize="12"
            fontFamily="inherit"
          >
            {d.month}
          </text>
        ))}

        {/* Line */}
        <path
          d={pathD}
          fill="none"
          stroke="#7F4895"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((d, i) => (
          <g key={d.month}>
            <circle
              cx={getX(i)}
              cy={getY(d.revenue)}
              r="5"
              fill="white"
              stroke="#7F4895"
              strokeWidth="2.5"
              style={{ cursor: "pointer", transition: "r 0.15s ease" }}
              onMouseEnter={() => handleMouseEnter(i)}
              onMouseLeave={handleMouseLeave}
            />
            {/* Invisible larger hit area */}
            <circle
              cx={getX(i)}
              cy={getY(d.revenue)}
              r="16"
              fill="transparent"
              style={{ cursor: "pointer" }}
              onMouseEnter={() => handleMouseEnter(i)}
              onMouseLeave={handleMouseLeave}
            />
          </g>
        ))}
      </svg>

      {/* Tooltip */}
      {tooltip?.visible && (
        <div
          className="chart-tooltip"
          style={{
            left: `${(tooltip.x / width) * 100}%`,
            top: `${(tooltip.y / height) * 100 - 14}%`,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div style={{ fontSize: "11px", opacity: 0.8 }}>{tooltip.month}</div>
          <div>Revenue : {tooltip.value.toLocaleString()}</div>
        </div>
      )}
    </div>
  );
}
