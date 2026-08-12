import { ArrowRight } from 'lucide-react';

interface Product {
  name: string;
  rate: string;
  active: boolean;
}

const products: Product[] = [
  { name: 'Nova Pro UI Kit', rate: '$39,500', active: true },
  { name: 'Vibrant 3D Icon', rate: '$82,500', active: true },
  { name: 'Simplified SaaS', rate: '$12,999.99', active: true },
  { name: 'Horizon Mobile', rate: '$5,750.00', active: true },
];

export function PopularProducts() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card">
      <h3 className="text-lg font-semibold text-[#1e3a8a] mb-5">Popular products</h3>
      
      <div className="space-y-4">
        {products.map((product, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl hover:bg-slate-50 transition-all"
          >
            <div>
              <p className="text-sm font-medium text-slate-700">{product.name}</p>
              <p className="text-sm font-semibold text-[#1e3a8a]">{product.rate}</p>
            </div>
            <span className="px-2.5 py-1 text-xs font-medium bg-green-50 text-green-600 rounded-full">
              Active
            </span>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <button className="w-full mt-5 flex items-center justify-center gap-2 py-3 px-4 bg-blue-50 hover:bg-blue-100 text-[#1e3a8a] text-sm font-medium rounded-xl transition-all group">
        View all
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}
