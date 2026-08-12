import { 
  LayoutGrid, 
  Package, 
  Users, 
  ShoppingCart, 
  Megaphone, 
  CheckSquare, 
  MessageSquare 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: LayoutGrid, label: 'Dashboard' },
  { icon: Package, label: 'Product' },
  { icon: Users, label: 'Customer' },
  { icon: ShoppingCart, label: 'Shop' },
  { icon: Megaphone, label: 'Com promote' },
  { icon: CheckSquare, label: 'Task' },
  { icon: MessageSquare, label: 'Comments' },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r border-sky-100 flex flex-col fixed left-0 top-0 z-40">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-sky-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-[#1e3a8a] rounded-lg flex items-center justify-center">
            <LayoutGrid className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-semibold text-[#1e3a8a]">Analytics Hub</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3">
        <ul className="space-y-1">
          {navItems.map((item, index) => (
            <li key={index}>
              <button
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  item.active 
                    ? "bg-blue-50 text-[#1e3a8a] shadow-sm" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5",
                  item.active ? "text-[#1e3a8a]" : "text-slate-400"
                )} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-sky-50">
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Pro Plan</p>
          <p className="text-sm font-medium text-[#1e3a8a]">Upgrade for more features</p>
        </div>
      </div>
    </aside>
  );
}
