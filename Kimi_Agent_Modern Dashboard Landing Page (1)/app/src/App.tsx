import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatsCards } from '@/components/StatsCards';
import { NewCustomers } from '@/components/NewCustomers';
import { TasksList } from '@/components/TasksList';
import { PopularProducts } from '@/components/PopularProducts';
import { CommentsBox } from '@/components/CommentsBox';

function App() {
  return (
    <div className="min-h-screen bg-[#f0f8ff]">
      {/* Sidebar - Fixed Left */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="ml-64">
        {/* Top Bar */}
        <TopBar />

        {/* Dashboard Content */}
        <main className="p-6">
          <div className="flex gap-6">
            {/* Main Center Area - Flexible */}
            <div className="flex-1 space-y-6">
              {/* Stats Cards Row */}
              <StatsCards />

              {/* New Customers Section */}
              <NewCustomers />

              {/* Tasks List */}
              <TasksList />
            </div>

            {/* Right Column - Fixed Width */}
            <div className="w-80 space-y-6">
              {/* Popular Products */}
              <PopularProducts />

              {/* Comments Box */}
              <CommentsBox />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
