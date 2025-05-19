import React from 'react';
import { formatHashrate, formatPercentage, formatDifficulty, formatPower } from '../utils/formatters';

const CustomChart = ({ 
  data, 
  color = '#1890ff', 
  height = 200, 
  yLabel = '', 
  valueFormatter = (v) => v 
}) => {
  if (!data || data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(item => item.value)) * 1.1; // 10% más alto para margen
  const minValue = 0; // Comenzamos desde cero para mejor visualización
  const chartWidth = '100%';
  
  const containerStyle = {
    position: 'relative',
    height: `${height}px`,
    width: chartWidth,
    marginTop: '20px',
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
    // Añadir flex-wrap para permitir que las etiquetas se envuelvan si es necesario
    flexWrap: 'wrap', 
  };
  
  const xLabelStyle = {
    fontSize: '11px', // Fuente más pequeña
    color: '#666',
    textAlign: 'center',
    // Añadir min-width para asegurar espacio mínimo por etiqueta
    minWidth: '30px', 
    // Permitir que las etiquetas se reduzcan si es necesario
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
  const chartPoints = data.map((item, index) => {
    const x = `${(index / (data.length - 1)) * 100}%`;
    const y = `${(1 - (item.value - minValue) / (maxValue - minValue)) * 100}%`;
    
    return (
      <div 
        key={`point-${index}`}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: '6px', // Puntos más pequeños
          height: '6px', // Puntos más pequeños
          backgroundColor: color,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 3,
        }}
      />
    );
  });
  
  // Crear líneas entre puntos
  const chartLines = data.slice(0, -1).map((item, index) => {
    const x1 = (index / (data.length - 1)) * 100;
    const y1 = (1 - (item.value - minValue) / (maxValue - minValue)) * 100;
    const x2 = ((index + 1) / (data.length - 1)) * 100;
    const y2 = (1 - (data[index + 1].value - minValue) / (maxValue - minValue)) * 100;
    
    // Calcular longitud y ángulo para la línea
    const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
    
    return (
      <div 
        key={`line-${index}`}
        style={{
          position: 'absolute',
          left: `${x1}%`,
          top: `${y1}%`,
          width: `${length}%`,
          height: '2px',
          backgroundColor: color,
          transform: `rotate(${angle}deg)`,
          transformOrigin: 'left center',
          zIndex: 2,
        }}
      />
    );
  });
  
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
        {chartLines}
        {chartPoints}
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

export default CustomChart;

// DONE