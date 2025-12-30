// components/property/PricingDisplay.tsx
interface PricingDisplayProps {
  price_harian?: number;
  price_mingguan?: number;
  price_bulanan?: number;
  price_tahunan?: number;
  rental_periods: string[];
}

export default function PricingDisplay({
  price_harian,
  price_mingguan,
  price_bulanan,
  price_tahunan,
  rental_periods,
}: PricingDisplayProps) {
  
  const getLowestPrice = () => {
    const prices = [
      { price: price_harian, period: 'harian', label: 'Hari' },
      { price: price_mingguan, period: 'mingguan', label: 'Minggu' },
      { price: price_bulanan, period: 'bulanan', label: 'Bulan' },
      { price: price_tahunan, period: 'tahunan', label: 'Tahun' },
    ].filter(p => p.price && rental_periods.includes(p.period))
     .sort((a, b) => (a.price || 0) - (b.price || 0));

    return prices[0];
  };

  const lowestPrice = getLowestPrice();

  if (!lowestPrice) return null;

  return (
    <div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-gray-900">
          Rp {lowestPrice.price?.toLocaleString('id-ID')}
        </span>
        <span className="text-gray-600">/{lowestPrice.label}</span>
      </div>
      
      {rental_periods.length > 1 && (
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm text-gray-500">Juga tersedia:</span>
          <div className="flex flex-wrap gap-1">
            {rental_periods
              .filter(p => p !== lowestPrice.period)
              .map((period) => {
                const price = {
                  harian: price_harian,
                  mingguan: price_mingguan,
                  bulanan: price_bulanan,
                  tahunan: price_tahunan,
                }[period];
                
                return price ? (
                  <span key={period} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    Rp {price.toLocaleString('id-ID')}/{period}
                  </span>
                ) : null;
              })}
          </div>
        </div>
      )}
    </div>
  );
}