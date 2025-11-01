
import { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type StatCardProps = {
  title: string;
  value: string;
  icon: ReactNode;
  className?: string;
  change?: string;
  isPositive?: boolean;
};

const StatCard = ({ 
  title, 
  value, 
  icon, 
  className,
  change,
  isPositive 
}: StatCardProps) => {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium opacity-80">{title}</p>
            <h3 className="text-2xl font-bold mt-1">{value}</h3>
            {change && (
              <p className={`text-xs mt-2 flex items-center ${isPositive ? 'text-green-300' : 'text-red-300'}`}>
                {isPositive ? '↑' : '↓'} {change} from last month
              </p>
            )}
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
