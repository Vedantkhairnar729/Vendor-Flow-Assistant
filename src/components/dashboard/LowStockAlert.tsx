
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertTriangle } from 'lucide-react';

const alerts = [
  {
    id: '1',
    product: 'Wireless Headphones',
    quantity: 2,
    threshold: 5,
  },
  {
    id: '2',
    product: 'Smart Watch',
    quantity: 1,
    threshold: 5,
  },
  {
    id: '3',
    product: 'Bluetooth Speaker',
    quantity: 3,
    threshold: 5,
  },
];

const LowStockAlert = () => {
  return (
    <Card className="dashboard-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Low Stock Alerts</CardTitle>
        <AlertTriangle className="h-5 w-5 text-amber-500" />
      </CardHeader>
      <CardContent>
        <div className="table-container">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Threshold</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="font-medium">{alert.product}</TableCell>
                  <TableCell className="text-red-500 font-medium">{alert.quantity}</TableCell>
                  <TableCell>{alert.threshold}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default LowStockAlert;
