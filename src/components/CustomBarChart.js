import React from 'react';

const CustomBarChart = ({ data, width = 400, height = 200, color = '#10B981' }) => {
  const maxValue = Math.max(...data.map(item => item.value));
  const barWidth = width / data.length - 2;

  return (
    <div className="relative" style={{ width, height }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <line
            key={i}
            x1={0}
            y1={height * ratio}
            x2={width}
            y2={height * ratio}
            stroke="#374151"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        ))}
        
        {/* Bars */}
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * height * 0.9;
          return (
            <rect
              key={index}
              x={index * (barWidth + 2) + 1}
              y={height - barHeight}
              width={barWidth}
              height={barHeight}
              fill={color}
              rx={2}
            />
          );
        })}
      </svg>
      
      {/* X-axis labels */}
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        {data.filter((_, i) => i % 3 === 0).map((item, i) => (
          <span key={i}>{item.label}</span>
        ))}
      </div>
    </div>
  );
};

export default CustomBarChart;