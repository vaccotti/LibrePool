import React from 'react';

const PowerConsumption = ({ miners }) => {
  const totalWatts = miners.reduce((acc, m) => acc + (m.hashrate * 0.1), 0);
  
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h2 className="text-xl font-semibold mb-4 text-purple-400">Consumo Energético</h2>
      
      <div className="space-y-6">
        <div>
          <p className="text-gray-400 mb-2">Consumo Total</p>
          <p className="text-3xl font-bold text-orange-400">
            {totalWatts.toFixed(2)} W
          </p>
        </div>
        
        <div>
          <p className="text-gray-400 mb-2">Eficiencia</p>
          <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500" 
              style={{ width: `${Math.min(100, 100 - (totalWatts/1000))}%` }}
            />
          </div>
          <p className="text-sm text-gray-400 mt-1">
            {((totalWatts / miners.length) || 0).toFixed(2)} W por dispositivo
          </p>
        </div>
      </div>
    </div>
  );
};

export default PowerConsumption;