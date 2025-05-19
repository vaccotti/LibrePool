import React from 'react';
import CustomLineChart from './CustomLineChart';
import CustomBarChart from './CustomBarChart';

const MiningCharts = ({ hashrateHistory, hashpriceHistory, efficiencyHistory, blockProbability }) => {
  // Preparar datos para los gráficos personalizados
  const hashrateData = hashrateHistory.map((value, i) => ({
    value,
    label: `${i}h`
  }));
  
  const hashpriceData = hashpriceHistory.map((value, i) => ({
    value,
    label: `${i}h`
  }));
  
  const efficiencyData = efficiencyHistory.map((value, i) => ({
    value,
    label: `${i}h`
  }));
  
  const blockProbData = blockProbability.map(item => ({
    value: item.probability,
    label: `${item.time}h`
  }));

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mt-6">
      <h2 className="text-xl font-semibold mb-6 text-purple-400">Análisis Histórico</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Hashrate */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium mb-2 text-cyan-400">Hashrate por Hora (TH/s)</h3>
          <CustomLineChart 
            data={hashrateData} 
            width={500} 
            height={200} 
            color="#22D3EE"
          />
        </div>
        
        {/* Gráfico de Hashprice */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium mb-2 text-amber-400">Hashprice (USD/TH/día)</h3>
          <CustomLineChart 
            data={hashpriceData} 
            width={500} 
            height={200} 
            color="#F59E0B"
          />
        </div>
        
        {/* Gráfico de Eficiencia */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium mb-2 text-emerald-400">Eficiencia Operacional</h3>
          <CustomBarChart 
            data={efficiencyData} 
            width={500} 
            height={200} 
            color="#10B981"
          />
        </div>
        
        {/* Gráfico de Probabilidad de Bloque */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-lg font-medium mb-2 text-violet-400">Probabilidad de Bloque</h3>
          <CustomLineChart 
            data={blockProbData} 
            width={500} 
            height={200} 
            color="#8B5CF6"
          />
        </div>
      </div>
    </div>
  );
};

export default MiningCharts;

// DONE