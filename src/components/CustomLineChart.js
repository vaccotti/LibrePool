import React from 'react';

const CustomLineChart = ({ data, width = 400, height = 200, color = '#22D3EE' }) => {
  const maxValue = Math.max(...data.map(item => item.value));
  const minValue = Math.min(...data.map(item => item.value));
  const range = maxValue - minValue || 1;
  
  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((item.value - minValue) / range) * height;
    return `${x},${y}`;
  }).join(' ');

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
        
        {/* Line path */}
        <polyline
          fill="none"
          stroke={color}
          strokeWidth={2}
          points={points}
        />
        
        {/* Data points */}
        {data.map((item, index) => {
          const x = (index / (data.length - 1)) * width;
          const y = height - ((item.value - minValue) / range) * height;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={4}
              fill={color}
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

export default CustomLineChart;