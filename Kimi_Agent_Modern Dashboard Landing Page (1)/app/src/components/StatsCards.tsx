import { Users, TrendingUp, Wallet } from 'lucide-react';

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Customers Card */}
      <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card hover-lift">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6 text-[#1e3a8a]" />
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-full">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-xs font-medium text-green-600">+12%</span>
          </div>
        </div>
        <div>
          <p className="text-3xl font-bold text-[#1e3a8a] mb-1">24.5k</p>
          <p className="text-sm text-slate-500">Total Customers</p>
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card hover-lift">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <Wallet className="w-6 h-6 text-[#1e3a8a]" />
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-full">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-xs font-medium text-green-600">+8.2%</span>
          </div>
        </div>
        <div>
          <p className="text-3xl font-bold text-[#1e3a8a] mb-1">$45,500</p>
          <p className="text-sm text-slate-500">Total Balance</p>
        </div>
        <p className="text-xs text-slate-400 mt-2">vs last month</p>
      </div>
    </div>
  );
}
