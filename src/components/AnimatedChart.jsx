import { useEffect, useRef } from 'react';

const AnimatedChart = ({
  data,
  color = '#1890ff',
  height = 250,
  yLabel = '',
  valueFormatter = (v) => v,
}) => {
  const svgRef = useRef(null);

  useEffect(() => {
    // Animación de entrada: la línea aparece con un fundido cada vez que cambian los datos.
    const path = svgRef.current?.querySelector('path');
    if (!path) return;
    path.style.transition = 'none';
    path.style.opacity = '0';
    path.getBoundingClientRect(); // Fuerza un reflow para reiniciar la transición
    path.style.transition = 'opacity 1s ease-in-out';
    path.style.opacity = '1';
  }, [data]); // Re-animar cuando los datos cambien

  if (!data || data.length === 0) return null;

  const values = data.map((item) => (Number.isFinite(item.value) ? item.value : 0));
  const maxValue = Math.max(...values) * 1.1 || 1; // 10% de margen; evita dividir por cero
  const minValue = 0; // Comenzamos desde cero para mejor visualización
  const chartWidth = 600; // Ancho del viewBox (el SVG se estira al ancho disponible)
  const xAxisHeight = 30;
  const plotHeight = height - xAxisHeight;
  const ratios = [0, 0.25, 0.5, 0.75, 1];

  // Posición vertical (px desde arriba) para un valor; misma escala para línea, grilla y etiquetas.
  const toY = (value) => plotHeight * (1 - (value - minValue) / (maxValue - minValue));

  const containerStyle = {
    position: 'relative',
    height: `${height}px`,
    width: '100%',
    marginTop: yLabel ? '8px' : '20px',
  };

  const yLabelStyle = (ratio) => ({
    position: 'absolute',
    right: 0,
    top: `${toY(minValue + ratio * (maxValue - minValue))}px`,
    transform: 'translateY(-50%)',
    fontSize: '11px',
    color: '#666',
    paddingRight: '8px',
    whiteSpace: 'nowrap',
  });

  const plotAreaStyle = {
    position: 'absolute',
    left: '80px', // Espacio para las etiquetas del eje Y
    right: '10px',
    top: 0,
    height: `${plotHeight}px`,
    borderLeft: '1px solid #e8e8e8',
    borderBottom: '1px solid #e8e8e8',
  };

  const xAxisStyle = {
    position: 'absolute',
    left: '80px',
    right: '10px',
    bottom: 0,
    height: `${xAxisHeight}px`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const xLabelStyle = { fontSize: '11px', color: '#666', textAlign: 'center' };

  // Líneas de cuadrícula horizontales
  const gridLines = ratios.map((ratio) => (
    <div
      key={`grid-${ratio}`}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: `${toY(minValue + ratio * (maxValue - minValue))}px`,
        borderTop: '1px dashed #f0f0f0',
      }}
    />
  ));

  // Puntos del gráfico en coordenadas del viewBox
  const padX = 8;
  const points = data.map((item, index) => {
    const progress = data.length > 1 ? index / (data.length - 1) : 0.5;
    return { ...item, x: padX + progress * (chartWidth - 2 * padX), y: toY(values[index]) };
  });

  const linePath = points
    .map((point, i) => `${i === 0 ? 'M' : 'L'}${point.x},${point.y}`)
    .join(' ');

  // Etiquetas del eje Y (de abajo hacia arriba)
  const yLabels = ratios.map((ratio) => (
    <div key={`y-label-${ratio}`} style={yLabelStyle(ratio)}>
      {valueFormatter(minValue + ratio * (maxValue - minValue))}
    </div>
  ));

  // Etiquetas del eje X - Mostrar solo algunas para evitar saturación
  const step = Math.ceil(data.length / 6);
  const xLabels = data
    .filter((_, index) => index % step === 0)
    .map((item, index) => (
      <div key={`x-label-${index}`} style={xLabelStyle}>
        {item.time}
      </div>
    ));

  return (
    <div>
      {yLabel && <div style={{ fontSize: '12px', color: '#666', marginTop: '12px' }}>{yLabel}</div>}
      <div style={containerStyle}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '80px',
            height: `${plotHeight}px`,
          }}
        >
          {yLabels}
        </div>

        <div style={plotAreaStyle}>
          {gridLines}
          <svg
            ref={svgRef}
            width="100%"
            height={plotHeight}
            viewBox={`0 0 ${chartWidth} ${plotHeight}`}
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible' }}
            role="img"
            aria-label={yLabel || 'Gráfico'}
          >
            <path
              d={linePath}
              fill="none"
              stroke={color}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* Puntos como HTML para que no se deformen al estirar el SVG */}
          {points.map((point, i) => (
            <div
              key={`point-${i}`}
              title={`${point.time}: ${valueFormatter(values[i])}`}
              style={{
                position: 'absolute',
                left: `${(point.x / chartWidth) * 100}%`,
                top: `${point.y}px`,
                width: '7px',
                height: '7px',
                marginLeft: '-3.5px',
                marginTop: '-3.5px',
                borderRadius: '50%',
                backgroundColor: color,
              }}
            />
          ))}
        </div>

        <div style={xAxisStyle}>{xLabels}</div>
      </div>
    </div>
  );
};

export default AnimatedChart;
