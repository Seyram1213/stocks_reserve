import { useQuery } from "@tanstack/react-query";
import { Bitcoin, Zap, DollarSign, Coins, Dog } from "lucide-react";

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
        className="flex-none bg-gray-50 rounded-lg p-3 min-w-[180px] mx-3"
        data-testid={`crypto-card-${keyPrefix}${crypto.symbol}`}
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="font-semibold text-gray-900" data-testid={`crypto-symbol-${keyPrefix}${crypto.symbol}`}>
              {crypto.symbol}
            </span>
            <span className="text-xs text-gray-500 ml-1" data-testid={`crypto-name-${keyPrefix}${crypto.symbol}`}>
              {crypto.name}
            </span>
          </div>
          <Icon className="h-5 w-5 text-brand-blue" />
        </div>
        <div className="mt-1">
          <span className="text-lg font-bold text-gray-900" data-testid={`crypto-price-${keyPrefix}${crypto.symbol}`}>
            ${crypto.price.toLocaleString(undefined, { 
              minimumFractionDigits: crypto.price < 1 ? 6 : 2,
              maximumFractionDigits: crypto.price < 1 ? 6 : 2 
            })}
          </span>
          <div className="flex items-center text-sm">
            <span 
              className={isPositive ? "text-profit-green" : "text-loss-red"}
              data-testid={`crypto-change-${keyPrefix}${crypto.symbol}`}
            >
              {isPositive ? '+' : ''}{crypto.change.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .scrolling-ticker {
          animation: scroll 60s linear infinite;
        }
        .scrolling-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="bg-white border-b border-gray-200" data-testid="market-ticker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Live Market Prices</span>
              <span className="ml-2 text-xs text-gray-500">Updated every 30 seconds • Hover to pause</span>
            </div>
            <div className="overflow-hidden">
              <div className="flex scrolling-ticker">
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
