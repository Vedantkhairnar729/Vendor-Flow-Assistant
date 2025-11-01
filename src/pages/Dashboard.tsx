
import { ShoppingCart, PiggyBank, TrendingUp, Package, Users, Calendar, Clock } from 'lucide-react';
import StatCard from '@/components/dashboard/StatCard';
import SalesChart from '@/components/dashboard/SalesChart';
import CategoryChart from '@/components/dashboard/CategoryChart';
import RecentSales from '@/components/dashboard/RecentSales';
import LowStockAlert from '@/components/dashboard/LowStockAlert';
import { cn } from '@/lib/utils';

const Dashboard = () => {
  return (
    <div className="w-full animate-fade-in space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        
        <div className="flex items-center gap-2">
          <select className="bg-white dark:bg-slate-800 border rounded-md px-3 py-1.5 text-sm">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
          </select>
          
          <button className="flex items-center gap-1.5 bg-white dark:bg-slate-800 border rounded-md px-3 py-1.5 text-sm">
            <Calendar className="h-4 w-4" />
            <span>May 6 - May 13</span>
          </button>
        </div>
      </div>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Sales" 
          value="$12,345.67" 
          icon={<ShoppingCart className="h-5 w-5 text-white" />} 
          className="stat-card-income"
          change="12.5%"
          isPositive={true}
        />
        <StatCard 
          title="Total Expenses" 
          value="$5,432.10" 
          icon={<PiggyBank className="h-5 w-5 text-white" />} 
          className="stat-card-expenses"
          change="3.2%"
          isPositive={false}
        />
        <StatCard 
          title="Net Profit" 
          value="$6,913.57" 
          icon={<TrendingUp className="h-5 w-5 text-white" />} 
          className="stat-card-profit"
          change="8.7%"
          isPositive={true}
        />
        <StatCard 
          title="Total Products" 
          value="156" 
          icon={<Package className="h-5 w-5 text-white" />} 
          className="stat-card-products"
          change="5.4%"
          isPositive={true}
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={cn(
          "dashboard-card flex items-center p-4 gap-4",
          "bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20"
        )}>
          <div className="rounded-full bg-indigo-500 p-3 text-white">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Active Customers</p>
            <h3 className="text-2xl font-semibold">247</h3>
            <p className="text-xs text-green-600 dark:text-green-400">+12% this month</p>
          </div>
        </div>
        
        <div className={cn(
          "dashboard-card flex items-center p-4 gap-4",
          "bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20"
        )}>
          <div className="rounded-full bg-emerald-500 p-3 text-white">
            <ShoppingCart className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Orders This Week</p>
            <h3 className="text-2xl font-semibold">32</h3>
            <p className="text-xs text-green-600 dark:text-green-400">+8% vs last week</p>
          </div>
        </div>
        
        <div className={cn(
          "dashboard-card flex items-center p-4 gap-4",
          "bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20"
        )}>
          <div className="rounded-full bg-amber-500 p-3 text-white">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Avg. Fulfillment Time</p>
            <h3 className="text-2xl font-semibold">1.8 days</h3>
            <p className="text-xs text-red-600 dark:text-red-400">+0.3 days vs goal</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card bg-white dark:bg-slate-800">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-medium">Revenue Overview</h3>
            <select className="text-xs bg-transparent border-none">
              <option>This Month</option>
              <option>Last Month</option>
              <option>Last 3 Months</option>
            </select>
          </div>
          <SalesChart />
        </div>
        
        <div className="dashboard-card bg-white dark:bg-slate-800">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-medium">Sales by Category</h3>
            <select className="text-xs bg-transparent border-none">
              <option>This Month</option>
              <option>Last Month</option>
              <option>Last 3 Months</option>
            </select>
          </div>
          <CategoryChart />
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card bg-white dark:bg-slate-800">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-medium">Recent Orders</h3>
            <a href="/orders" className="text-xs text-blue-600 hover:underline">View All</a>
          </div>
          <RecentSales />
        </div>
        
        <div className="dashboard-card bg-white dark:bg-slate-800">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-medium">Low Stock Alerts</h3>
            <a href="/products" className="text-xs text-blue-600 hover:underline">View All Products</a>
          </div>
          <LowStockAlert />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
