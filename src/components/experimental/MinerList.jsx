const MinerList = ({ miners }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h2 className="text-xl font-semibold mb-4 text-purple-400">Dispositivos Conectados</h2>

      <div className="space-y-4">
        {miners.map((miner) => (
          <div
            key={miner.id}
            className={`p-4 rounded-lg border ${
              miner.status === 'active'
                ? 'border-green-500 bg-gray-700'
                : miner.status === 'warning'
                  ? 'border-yellow-500 bg-gray-700'
                  : 'border-red-500 bg-gray-700'
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">{miner.name}</p>
                <p className="text-sm text-gray-400">
                  {miner.hashrate} TH/s | {miner.temperature}°C
                </p>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-bold ${
                  miner.status === 'active'
                    ? 'bg-green-900 text-green-300'
                    : miner.status === 'warning'
                      ? 'bg-yellow-900 text-yellow-300'
                      : 'bg-red-900 text-red-300'
                }`}
              >
                {miner.status.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MinerList;
