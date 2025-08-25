import { useQuery } from "@tanstack/react-query";
import { Bitcoin, Zap, DollarSign, Coins, Dog, CircleX, Layers, Link, Triangle, Hexagon, Gem, Banknote, Star, Mountain, Shuffle } from "lucide-react";

interface CryptoData {
  symbol: string;
  name: string;
  price: number;
  change: number;
}

const cryptoIcons: Record<string, any> = {
  'BTCUSD': Bitcoin,
  'ETHUSD': Zap,
  'USDTUSD': DollarSign,
  'XRPUSD': Coins,
  'SHIBUSD': Dog,
  'ADAUSD': CircleX,
  'SOLUSD': Layers,
  'DOGEUSD': Dog,
  'MATICUSD': Hexagon,
  'LINKUSD': Link,
  'LTCUSD': Gem,
  'BCHUSD': Banknote,
  'XLMUSD': Star,
  'AVAXUSD': Mountain,
  'UNIUSD': Shuffle,
};

export default function MarketTicker() {
  const { data: cryptoData, isLoading, error } = useQuery({
    queryKey: ["/api/market/crypto"],
    refetchInterval: 30000, // Update every 30 seconds
    retry: 3,
  });

  if (isLoading) {
    return (
      <div className="bg-white border-b border-gray-200" data-testid="market-ticker-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Loading market data...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white border-b border-gray-200" data-testid="market-ticker-error">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center mb-2">
              <span className="text-sm font-medium text-red-600">Market data unavailable</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderCryptoCard = (crypto: CryptoData, keyPrefix: string = '') => {
    const Icon = cryptoIcons[crypto.symbol] || Coins;
    const isPositive = crypto.change >= 0;
    
    return (
      <div 
        key={`${keyPrefix}${crypto.symbol}`} 
        className="flex-none bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-brand-blue/30 rounded-xl p-3 sm:p-4 min-w-[160px] sm:min-w-[200px] mx-1 sm:mx-2 shadow-sm hover:shadow-md transition-all duration-300"
        data-testid={`crypto-card-${keyPrefix}${crypto.symbol}`}
      >
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-lg flex items-center justify-center">
              <Icon className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-gray-900 text-xs sm:text-sm" data-testid={`crypto-symbol-${keyPrefix}${crypto.symbol}`}>
                {crypto.symbol.replace('USD', '')}
              </span>
              <span className="text-xs text-gray-500 block truncate max-w-[80px] sm:max-w-none" data-testid={`crypto-name-${keyPrefix}${crypto.symbol}`}>
                {crypto.name}
              </span>
            </div>
          </div>
        </div>
        <div className="space-y-1">
          <div className="text-lg sm:text-xl font-bold text-gray-900" data-testid={`crypto-price-${keyPrefix}${crypto.symbol}`}>
            ${crypto.price.toLocaleString(undefined, { 
              minimumFractionDigits: crypto.price < 1 ? 4 : 2,
              maximumFractionDigits: crypto.price < 1 ? 4 : 2 
            })}
          </div>
          <div className="flex items-center justify-between">
            <span 
              className={`inline-flex items-center px-1.5 sm:px-2 py-1 rounded-full text-xs font-medium ${
                isPositive 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}
              data-testid={`crypto-change-${keyPrefix}${crypto.symbol}`}
            >
              {isPositive ? '▲' : '▼'} {Math.abs(crypto.change).toFixed(2)}%
            </span>
            <span className="text-xs text-gray-500">24h</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-100%);
            }
          }
          .scrolling-ticker {
            animation: scroll 120s linear infinite;
          }
          .scrolling-ticker:hover {
            animation-play-state: paused;
          }
        `
      }} />
      <div className="bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200" data-testid="market-ticker">
        <div className="max-w-7xl mx-auto mobile-container">
          <div className="py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3 sm:gap-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-lg flex items-center justify-center">
                  <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <div>
                  <span className="text-base sm:text-lg font-bold text-gray-900">Live Market Prices</span>
                  <span className="block text-xs sm:text-sm text-gray-500">
                    Real-time data • <span className="hidden sm:inline">Hover to pause</span><span className="sm:hidden">Tap to pause</span>
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm text-gray-600">Live</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <div className="flex scrolling-ticker py-2 mobile-scroll">
                {cryptoData && Object.entries(cryptoData as Record<string, CryptoData>).map(([key, crypto]) => renderCryptoCard(crypto))}
                {cryptoData && Object.entries(cryptoData as Record<string, CryptoData>).map(([key, crypto]) => renderCryptoCard(crypto, 'duplicate-'))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
