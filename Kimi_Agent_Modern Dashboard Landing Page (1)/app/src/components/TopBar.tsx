import { Search, Monitor, MessageCircle, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function TopBar() {
  return (
    <header className="h-16 bg-white/80 backdrop-blur-sm border-b border-sky-100 flex items-center justify-between px-6 sticky top-0 z-50">
      {/* Search Bar - Center */}
      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search anything"
            className="w-full h-10 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-full text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Action Buttons - Right */}
      <div className="flex items-center gap-3">
        {/* Create Button */}
        <Button 
          className="h-10 px-6 bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-medium rounded-lg shadow-sm hover:shadow-md transition-all"
        >
          Create
        </Button>

        {/* TV Icon Button */}
        <button className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all">
          <Monitor className="w-4 h-4 text-slate-600" />
        </button>

        {/* Chat Icon Button */}
        <button className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all">
          <MessageCircle className="w-4 h-4 text-slate-600" />
        </button>

        {/* Profile Button */}
        <button className="w-10 h-10 flex items-center justify-center bg-blue-50 border border-blue-100 rounded-full hover:bg-blue-100 transition-all">
          <User className="w-4 h-4 text-[#1e3a8a]" />
        </button>
      </div>
    </header>
  );
}
