import { getLatestBlock, getNetworkOverview } from './mempoolApi';

const mockFetch = (routes) =>
  vi.fn(async (url) => {
    const entry = Object.entries(routes).find(([path]) => url.endsWith(path));
    if (!entry) return { ok: false, status: 404, json: async () => null };
    return { ok: true, status: 200, json: async () => entry[1] };
  });

afterEach(() => vi.unstubAllGlobals());

describe('mempoolApi', () => {
  it('combina precio, minería y último bloque', async () => {
    vi.stubGlobal(
      'fetch',
      mockFetch({
        '/v1/prices': { USD: 100000 },
        '/v1/mining/hashrate/3d': { currentHashrate: 8.5e20, currentDifficulty: 1.2e14 },
        '/blocks/tip/height': 900000,
      }),
    );
    await expect(getNetworkOverview()).resolves.toEqual({
      price: 100000,
      difficulty: 1.2e14,
      hashrate: 850,
      latestBlock: { height: 900000 },
    });
  });

  it('devuelve null si la API falla', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await expect(getLatestBlock()).resolves.toBeNull();
  });
});
