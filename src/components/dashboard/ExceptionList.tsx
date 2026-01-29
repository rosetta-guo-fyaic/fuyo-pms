import { AlertTriangle, Clock, FileWarning, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Exception {
  id: string;
  type: "sla" | "cost" | "process" | "document";
  title: string;
  description: string;
  orderId: string;
  severity: "high" | "medium" | "low";
  time: string;
}

const exceptions: Exception[] = [
  {
    id: "EXC001",
    type: "sla",
    title: "SLA即将超时",
    description: "CustomsReleased节点即将超过24小时SLA",
    orderId: "ORD-2024-0128",
    severity: "high",
    time: "5分钟前",
  },
  {
    id: "EXC002",
    type: "cost",
    title: "成本超支预警",
    description: "实际成本超出预算15%，需审核",
    orderId: "ORD-2024-0125",
    severity: "medium",
    time: "30分钟前",
  },
  {
    id: "EXC003",
    type: "document",
    title: "文件缺失",
    description: "提单文件未上传，影响清关进度",
    orderId: "ORD-2024-0130",
    severity: "high",
    time: "1小时前",
  },
  {
    id: "EXC004",
    type: "process",
    title: "流程异常",
    description: "货物未按时到达仓库",
    orderId: "ORD-2024-0127",
    severity: "low",
    time: "2小时前",
  },
];

const typeIcons = {
  sla: Clock,
  cost: DollarSign,
  process: AlertTriangle,
  document: FileWarning,
};

const severityColors = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-muted text-muted-foreground border-border",
};

const severityLabels = {
  high: "紧急",
  medium: "中等",
  low: "一般",
};

export function ExceptionList({ className }: { className?: string }) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">异常中心</CardTitle>
        <Button variant="ghost" size="sm" className="text-accent">
          查看全部
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {exceptions.map((exception) => {
          const Icon = typeIcons[exception.type];
          return (
            <div
              key={exception.id}
              className="flex items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  exception.severity === "high"
                    ? "bg-destructive/10 text-destructive"
                    : exception.severity === "medium"
                    ? "bg-warning/10 text-warning"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{exception.title}</span>
                  <Badge
                    variant="outline"
                    className={cn("text-xs", severityColors[exception.severity])}
                  >
                    {severityLabels[exception.severity]}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {exception.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-accent">{exception.orderId}</span>
                  <span className="text-xs text-muted-foreground">
                    {exception.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
