import React from 'react';

const MinerStats = ({ totalHashrate, rejectionRate }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 mb-6 border border-gray-700">
      <h2 className="text-xl font-semibold mb-4 text-purple-400">Estadísticas Globales</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-700 p-4 rounded-lg">
          <p className="text-gray-400">Hashrate Total</p>
          <p className="text-2xl font-bold text-green-400">
            {totalHashrate} TH/s
          </p>
        </div>
        
        <div className="bg-gray-700 p-4 rounded-lg">
          <p className="text-gray-400">Tasa de Rechazo</p>
          <p className={`text-2xl font-bold ${
            rejectionRate > 3 ? 'text-red-400' : 'text-yellow-400'
          }`}>
            {rejectionRate.toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default MinerStats;