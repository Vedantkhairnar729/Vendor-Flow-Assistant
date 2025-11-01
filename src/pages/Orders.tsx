
import React, { useState } from 'react';
import { ShoppingCart, Search, Filter, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Orders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data
  const orders = [
    { id: 'ORD-1001', customer: 'Alex Johnson', date: '2023-05-13', items: 3, total: '$145.99', status: 'Completed' },
    { id: 'ORD-1002', customer: 'Sarah Miller', date: '2023-05-12', items: 1, total: '$49.99', status: 'Processing' },
    { id: 'ORD-1003', customer: 'James Wilson', date: '2023-05-12', items: 5, total: '$237.45', status: 'Completed' },
    { id: 'ORD-1004', customer: 'Emily Davis', date: '2023-05-11', items: 2, total: '$99.98', status: 'Shipped' },
    { id: 'ORD-1005', customer: 'Robert Brown', date: '2023-05-10', items: 4, total: '$187.50', status: 'Completed' },
    { id: 'ORD-1006', customer: 'Lisa Martinez', date: '2023-05-10', items: 2, total: '$79.98', status: 'Processing' },
    { id: 'ORD-1007', customer: 'Michael Thompson', date: '2023-05-09', items: 1, total: '$129.99', status: 'Shipped' },
    { id: 'ORD-1008', customer: 'Patricia Garcia', date: '2023-05-08', items: 3, total: '$154.97', status: 'Completed' },
  ];

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    order.customer.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Shipped':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="w-full animate-fade-in space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 dark:bg-blue-900/20 p-2 rounded-lg">
            <ShoppingCart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-2xl font-semibold">Orders</h1>
        </div>
        
        <div>
          <Button variant="default">
            + New Order
          </Button>
        </div>
      </div>
      
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full sm:w-auto flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        
        <div className="flex items-center gap-2 self-end">
          <Button variant="outline" size="sm" className="gap-1">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          
          <select className="h-9 rounded-md border border-input px-3 py-1 text-sm bg-background">
            <option value="all">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
          </select>
          
          <select className="h-9 rounded-md border border-input px-3 py-1 text-sm bg-background">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>All Time</option>
          </select>
        </div>
      </div>
      
      {/* Orders Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg border shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 text-xs uppercase">
                <th className="px-4 py-3 text-left">Order ID</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-center">Items</th>
                <th className="px-4 py-3 text-right">Total</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-700">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                    <td className="px-4 py-3 text-sm font-medium">{order.id}</td>
                    <td className="px-4 py-3 text-sm">{order.customer}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {order.date}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-center">{order.items}</td>
                    <td className="px-4 py-3 text-sm font-medium text-right">{order.total}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Button variant="ghost" size="sm">View</Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                    No orders found matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="border-t dark:border-slate-700 px-4 py-3 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing <strong>1 - 8</strong> of <strong>8</strong> orders
          </p>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
