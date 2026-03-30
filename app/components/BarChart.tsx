"use client";

import { useState, useCallback } from "react";
import type { BookingDataPoint } from "@/data/data";

interface BarChartProps {
  data: BookingDataPoint[];
}

export default function BarChart({ data }: BarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 420;
  const height = 240;
  const padding = { top: 20, right: 20, bottom: 36, left: 40 };

  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.map((d) => d.bookings));
  const yMax = Math.ceil(maxVal / 20) * 20;

  const barGap = 16;
  const barWidth = (chartW - barGap * (data.length - 1)) / data.length;

  const yTicks = [0, 20, 40, 60, 80];

  const getBarX = useCallback(
    (i: number) => padding.left + i * (barWidth + barGap),
    [barWidth, barGap, padding.left]
  );

  const getBarHeight = useCallback(
    (val: number) => (val / yMax) * chartH,
    [yMax, chartH]
  );

  const getBarY = useCallback(
    (val: number) => padding.top + chartH - getBarHeight(val),
    [padding.top, chartH, getBarHeight]
  );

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
              y1={getBarY(tick)}
              x2={width - padding.right}
              y2={getBarY(tick)}
              stroke="#E5E7EB"
              strokeDasharray="3,3"
              strokeWidth="1"
            />
            <text
              x={padding.left - 8}
              y={getBarY(tick) + 4}
              textAnchor="end"
              fill="#9CA3AF"
              fontSize="11"
              fontFamily="inherit"
            >
              {tick}
            </text>
          </g>
        ))}

        {/* Bars */}
        {data.map((d, i) => {
          const isHovered = hoveredIndex === i;
          const bHeight = getBarHeight(d.bookings);
          const bY = getBarY(d.bookings);

          return (
            <g
              key={d.month}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={getBarX(i)}
                y={bY}
                width={barWidth}
                height={bHeight}
                rx="4"
                fill={isHovered ? "#6B3A75" : "#7F4895"}
                style={{
                  transition: "fill 0.15s ease, y 0.15s ease, height 0.15s ease",
                }}
              />
              {/* X label */}
              <text
                x={getBarX(i) + barWidth / 2}
                y={height - 8}
                textAnchor="middle"
                fill="#9CA3AF"
                fontSize="12"
                fontFamily="inherit"
              >
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Tooltip */}
      {hoveredIndex !== null && (
        <div
          className="chart-tooltip"
          style={{
            left: `${((getBarX(hoveredIndex) + barWidth / 2) / width) * 100}%`,
            top: `${(getBarY(data[hoveredIndex].bookings) / height) * 100 - 10}%`,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div style={{ fontSize: "11px", opacity: 0.8 }}>
            {data[hoveredIndex].month}
          </div>
          <div>Bookings : {data[hoveredIndex].bookings}</div>
        </div>
      )}
    </div>
  );
}
