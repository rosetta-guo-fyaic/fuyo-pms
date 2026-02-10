
import {
  Package,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  Truck,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function OperationBoard() {
  const kpis = [
    {
      title: "今日订单",
      value: "168",
      unit: "单",
      trend: "+12.5%",
      trendColor: "text-success",
      icon: ShoppingCart,
      iconColor: "text-accent",
    },
    {
      title: "OTD准时率",
      value: "99.2",
      unit: "%",
      trend: "+0.3%",
      trendColor: "text-success",
      icon: CheckCircle2,
      iconColor: "text-success",
    },
    {
      title: "轨迹完整率",
      value: "100",
      unit: "%",
      trend: "0%",
      trendColor: "text-muted-foreground",
      icon: TrendingUp,
      iconColor: "text-accent",
    },
    {
      title: "活跃产品",
      value: "45",
      unit: "个",
      trend: "+3",
      trendColor: "text-success",
      icon: Package,
      iconColor: "text-accent",
    },
    {
      title: "活跃供应商",
      value: "28",
      unit: "家",
      trend: "0",
      trendColor: "text-muted-foreground",
      icon: Truck,
      iconColor: "text-accent",
    },
    {
      title: "待处理异常",
      value: "3",
      unit: "条",
      trend: "-2",
      trendColor: "text-success",
      icon: AlertTriangle,
      iconColor: "text-warning",
    },
  ];

  return (
    <Card className="animate-fade-in">
      <CardContent className="p-0">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y md:divide-y-0">
          {kpis.map((kpi, index) => (
            <div key={index} className="flex flex-col p-4 gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{kpi.title}</span>
                <kpi.icon className={`h-4 w-4 ${kpi.iconColor}`} />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold">{kpi.value}</span>
                <span className="text-xs text-muted-foreground">{kpi.unit}</span>
              </div>
              <div className="flex items-center gap-1 text-xs">
                 <span className={kpi.trendColor}>{kpi.trend}</span>
                 <span className="text-muted-foreground text-[10px]">较昨日</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
