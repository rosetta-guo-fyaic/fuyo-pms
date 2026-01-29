import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Package, MapPin, Clock, ArrowRight } from "lucide-react";

interface Order {
  id: string;
  productCode: string;
  origin: string;
  destination: string;
  status: "processing" | "in_transit" | "delivered" | "exception";
  currentNode: string;
  eta: string;
}

const recentOrders: Order[] = [
  {
    id: "ORD-2024-0135",
    productCode: "PC-CN-DE-SEA-LCL-DOOR",
    origin: "上海",
    destination: "汉堡",
    status: "in_transit",
    currentNode: "ETDConfirmed",
    eta: "2024-02-15",
  },
  {
    id: "ORD-2024-0134",
    productCode: "PC-CN-US-SEA-FCL-PORT",
    origin: "宁波",
    destination: "洛杉矶",
    status: "processing",
    currentNode: "DocsReady",
    eta: "2024-02-20",
  },
  {
    id: "ORD-2024-0133",
    productCode: "PC-CN-FR-SEA-LCL-WH",
    origin: "深圳",
    destination: "马赛",
    status: "delivered",
    currentNode: "POD",
    eta: "2024-01-28",
  },
  {
    id: "ORD-2024-0132",
    productCode: "PC-CN-UK-SEA-LCL-DOOR",
    origin: "广州",
    destination: "费利克斯托",
    status: "exception",
    currentNode: "CustomsReleased",
    eta: "2024-02-05",
  },
  {
    id: "ORD-2024-0131",
    productCode: "PC-CN-NL-SEA-FCL-PORT",
    origin: "青岛",
    destination: "鹿特丹",
    status: "in_transit",
    currentNode: "ArrivalConfirmed",
    eta: "2024-02-10",
  },
];

const statusConfig = {
  processing: {
    label: "处理中",
    className: "bg-accent/10 text-accent border-accent/20",
  },
  in_transit: {
    label: "运输中",
    className: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  },
  delivered: {
    label: "已签收",
    className: "bg-success/10 text-success border-success/20",
  },
  exception: {
    label: "异常",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

export function RecentOrders({ className }: { className?: string }) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">最新订单</CardTitle>
        <Badge variant="secondary" className="text-xs">
          今日 +12
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="flex items-center gap-4 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                <Package className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{order.id}</span>
                  <Badge
                    variant="outline"
                    className={cn("text-xs", statusConfig[order.status].className)}
                  >
                    {statusConfig[order.status].label}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground font-mono">
                  {order.productCode}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{order.origin}</span>
                  </div>
                  <ArrowRight className="h-3 w-3" />
                  <span>{order.destination}</span>
                  <span className="ml-auto flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    ETA: {order.eta}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
