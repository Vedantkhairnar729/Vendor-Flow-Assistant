
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const sales = [
  {
    id: '1',
    product: 'Wireless Headphones',
    date: '2023-05-12',
    amount: 129.99,
    status: 'Completed',
  },
  {
    id: '2',
    product: 'Smart Watch',
    date: '2023-05-11',
    amount: 299.99,
    status: 'Completed',
  },
  {
    id: '3',
    product: 'Bluetooth Speaker',
    date: '2023-05-10',
    amount: 79.99,
    status: 'Completed',
  },
  {
    id: '4',
    product: 'Laptop Sleeve',
    date: '2023-05-09',
    amount: 24.99,
    status: 'Completed',
  },
  {
    id: '5',
    product: 'USB-C Cable Pack',
    date: '2023-05-08',
    amount: 15.99,
    status: 'Completed',
  },
];

const RecentSales = () => {
  return (
    <Card className="dashboard-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium">Recent Sales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="table-container">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell className="font-medium">{sale.product}</TableCell>
                  <TableCell>{sale.date}</TableCell>
                  <TableCell>${sale.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                      {sale.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentSales;
