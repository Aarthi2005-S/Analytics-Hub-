import { UserPlus, ChevronRight } from 'lucide-react';

const customers = [
  { name: 'Jenna', initials: 'JN', color: 'bg-pink-100 text-pink-600' },
  { name: 'Micheal', initials: 'MC', color: 'bg-blue-100 text-blue-600' },
  { name: 'Sarah', initials: 'SR', color: 'bg-purple-100 text-purple-600' },
  { name: 'Jack', initials: 'JK', color: 'bg-green-100 text-green-600' },
  { name: 'Jasment', initials: 'JS', color: 'bg-orange-100 text-orange-600' },
];

export function NewCustomers() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card">
      {/* New Customers Count */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
          <UserPlus className="w-5 h-5 text-[#1e3a8a]" />
        </div>
        <div>
          <p className="text-2xl font-bold text-[#1e3a8a]">1,067</p>
          <p className="text-sm text-slate-500">new customers today</p>
        </div>
      </div>

      {/* Welcome Message */}
      <p className="text-sm font-medium text-slate-700 mb-4">
        Send a welcome message to all new customers
      </p>

      {/* Customer Avatars Strip */}
      <div className="flex items-center gap-4">
        <div className="flex -space-x-3">
          {customers.map((customer, index) => (
            <div
              key={index}
              className="relative group"
              style={{ zIndex: customers.length - index }}
            >
              <div
                className={`w-12 h-12 rounded-full ${customer.color} border-2 border-white flex items-center justify-center text-xs font-semibold shadow-sm`}
              >
                {customer.initials}
              </div>
              {/* Tooltip */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none">
                {customer.name}
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <button className="w-12 h-12 rounded-full bg-white border-2 border-dashed border-slate-300 flex items-center justify-center hover:border-[#1e3a8a] hover:bg-blue-50 transition-all group">
          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#1e3a8a]" />
        </button>
      </div>

      {/* Names below avatars */}
      <div className="flex gap-6 mt-3 pl-1">
        {customers.map((customer, index) => (
          <span key={index} className="text-xs text-slate-500 w-12 text-center">
            {customer.name}
          </span>
        ))}
      </div>
    </div>
  );
}
