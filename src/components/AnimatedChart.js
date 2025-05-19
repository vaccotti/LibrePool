import React, { useEffect, useRef } from 'react';
import { formatHashrate, formatPercentage, formatDifficulty, formatPower } from '../utils/formatters';

const AnimatedChart = ({ 
  data, 
  color = '#1890ff', 
  height = 250, 
  yLabel = '', 
  valueFormatter = (v) => v 
}) => {
  if (!data || data.length === 0) return null;
  
  const svgRef = useRef(null);

  useEffect(() => {
    // Simple animación de entrada para la línea del gráfico
    const svgElement = svgRef.current;
    if (svgElement) {
      const path = svgElement.querySelector('path');
      if (path) {
        const length = path.getTotalLength();
        path.style.transition = path.style.WebkitTransition = 'none';
        path.style.strokeDasharray = length + ' ' + length;
        path.style.strokeDashoffset = length;
        path.getBoundingClientRect(); // Trigger a reflow
        path.style.transition = path.style.WebkitTransition = 'stroke-dashoffset 2s ease-in-out';
        path.style.strokeDashoffset = '0';
      }
    }
  }, [data]); // Re-animar cuando los datos cambien

  const maxValue = Math.max(...data.map(item => item.value)) * 1.1; // 10% más alto para margen
  const minValue = 0; // Comenzamos desde cero para mejor visualización
  const chartWidth = 600; // Ancho fijo para viewBox
  
  const containerStyle = {
    position: 'relative',
    height: `${height}px`,
    width: '100%',
    marginTop: '20px',
    overflow: 'hidden', // Ocultar partes de la animación inicial
  };
  
  const yAxisStyle = {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '50px', // Más espacio para etiquetas
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingTop: '10px',
    paddingBottom: '30px',
  };
  
  const yLabelStyle = {
    fontSize: '11px', // Fuente más pequeña
    color: '#666',
    textAlign: 'right',
    paddingRight: '8px',
  };
  
  const chartAreaStyle = {
    position: 'absolute',
    left: '60px', // Ajustar por el ancho del eje Y
    right: '10px',
    top: 0,
    bottom: 0,
    borderLeft: '1px solid #e8e8e8', // Borde más suave
    borderBottom: '1px solid #e8e8e8', // Borde más suave
    paddingBottom: '30px',
  };
  
  const xAxisStyle = {
    position: 'absolute',
    left: '60px', // Ajustar por el ancho del eje Y
    right: '10px',
    bottom: 0,
    height: '30px',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap', 
  };
  
  const xLabelStyle = {
    fontSize: '11px', // Fuente más pequeña
    color: '#666',
    textAlign: 'center',
    minWidth: '30px', 
    flexShrink: 1, 
  };
  
  // Crear líneas de cuadrícula horizontales
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
    const yPos = ratio * (height - 40);
    return (
      <div 
        key={`grid-${ratio}`}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: `${yPos}px`,
          borderTop: '1px dashed #f0f0f0', // Línea más suave
          zIndex: 1,
        }}
      />
    );
  });
  
  // Crear puntos y líneas del gráfico
  const points = data.map((item, index) => {
    const x = 60 + (index / (data.length - 1)) * (chartWidth - 70); // Ajustar x para viewBox
    const y = height - 30 - ((item.value - minValue) / (maxValue - minValue)) * (height - 40); // Ajustar y para viewBox
    return { x, y, ...item };
  });
  
  // Crear path para la línea
  const linePath = points.map((point, i) => 
    (i === 0 ? 'M' : 'L') + point.x + ',' + point.y
  ).join(' ');

  // Etiquetas del eje Y
  const yLabels = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
    const value = minValue + ratio * (maxValue - minValue);
    return (
      <div key={`y-label-${ratio}`} style={yLabelStyle}>
        {valueFormatter(value)}
      </div>
    );
  });
  
  // Etiquetas del eje X - Mostrar solo algunas para evitar saturación
  const xLabels = data.filter((_, index) => index % Math.ceil(data.length / 6) === 0).map((item, index) => (
    <div key={`x-label-${index}`} style={xLabelStyle}>
      {item.time}
    </div>
  ));
  
  return (
    <div style={containerStyle}>
      <div style={yAxisStyle}>
        {yLabels}
      </div>
      
      <div style={chartAreaStyle}>
        {gridLines}
        <svg ref={svgRef} width="100%" height={height} viewBox={`0 0 ${chartWidth} ${height}`} style={{ position: 'absolute', top: 0, left: 0 }}>
           <path
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth="2"
            style={{ transition: 'stroke-dashoffset 2s ease-in-out' }} // Animación CSS
          />
           {/* Puntos de datos */}
            {points.map((point, i) => (
              <circle
                key={`point-${i}`}
                cx={point.x}
                cy={point.y}
                r="4"
                fill={color}
                style={{ transition: 'cy 0.5s ease-out' }} // Animación de punto
              />
            ))}
        </svg>
      </div>
      
      <div style={xAxisStyle}>
        {xLabels}
      </div>
      
      {yLabel && (
        <div style={{
          position: 'absolute',
          left: '5px',
          top: '50%',
          transform: 'rotate(-90deg) translateY(50%)',
          transformOrigin: 'left center',
          fontSize: '12px',
          color: '#666',
        }}>
          {yLabel}
        </div>
      )}
    </div>
  );
};

export default AnimatedChart;