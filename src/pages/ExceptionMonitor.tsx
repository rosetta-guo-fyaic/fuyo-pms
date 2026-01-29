import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertTriangle, Clock, TrendingUp, Shield, RefreshCw } from "lucide-react";

const exceptionStats = {
  total: 15,
  pending: 5,
  processing: 7,
  resolved: 3,
};

const recentExceptions = [
  {
    id: "EXC-2024-015",
    type: "延误预警",
    level: "warning",
    orderId: "ORD-2024-1001",
    route: "上海 → 洛杉矶",
    description: "预计延误2天，船期变更",
    triggeredAt: "2024-01-28 14:30",
    status: "处理中",
  },
  {
    id: "EXC-2024-014",
    type: "成本超支",
    level: "error",
    orderId: "ORD-2024-0998",
    route: "深圳 → 新加坡",
    description: "附加费用超出预算15%",
    triggeredAt: "2024-01-28 11:00",
    status: "待处理",
  },
  {
    id: "EXC-2024-013",
    type: "文件缺失",
    level: "warning",
    orderId: "ORD-2024-1003",
    route: "宁波 → 香港",
    description: "报关单未上传，影响清关",
    triggeredAt: "2024-01-28 09:15",
    status: "待处理",
  },
  {
    id: "EXC-2024-012",
    type: "SLA违规",
    level: "error",
    orderId: "ORD-2024-0995",
    route: "上海 → 汉堡",
    description: "节点响应超时，需升级处理",
    triggeredAt: "2024-01-27 16:00",
    status: "处理中",
  },
];

const alertRules = [
  { id: 1, name: "延误预警", threshold: "ETD-24h", enabled: true },
  { id: 2, name: "成本超支", threshold: ">10%", enabled: true },
  { id: 3, name: "文件缺失", threshold: "节点触发", enabled: true },
  { id: 4, name: "SLA违规", threshold: "超时阈值", enabled: true },
];

export default function ExceptionMonitor() {
  const [timeRange, setTimeRange] = useState("24h");

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "error":
        return <Badge variant="destructive">严重</Badge>;
      case "warning":
        return <Badge className="bg-warning text-warning-foreground">警告</Badge>;
      default:
        return <Badge variant="secondary">提示</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "已解决":
        return <Badge className="bg-success text-success-foreground">已解决</Badge>;
      case "处理中":
        return <Badge className="bg-accent text-accent-foreground">处理中</Badge>;
      default:
        return <Badge variant="secondary">待处理</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">异常监控</h1>
          <p className="page-description">实时异常看板与预警规则管理</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="时间范围" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">最近1小时</SelectItem>
              <SelectItem value="24h">最近24小时</SelectItem>
              <SelectItem value="7d">最近7天</SelectItem>
              <SelectItem value="30d">最近30天</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            刷新
          </Button>
        </div>
      </div>

      {/* 统计看板 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">总异常数</p>
                <p className="text-2xl font-bold">{exceptionStats.total}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-warning">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">待处理</p>
                <p className="text-2xl font-bold">{exceptionStats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-accent">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">处理中</p>
                <p className="text-2xl font-bold">{exceptionStats.processing}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已解决</p>
                <p className="text-2xl font-bold">{exceptionStats.resolved}</p>
              </div>
              <Shield className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 异常列表 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>最新异常</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentExceptions.map((exception) => (
              <div
                key={exception.id}
                className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex-shrink-0 mt-1">
                  <AlertTriangle className={`h-5 w-5 ${
                    exception.level === "error" ? "text-destructive" : "text-warning"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{exception.id}</span>
                    {getLevelBadge(exception.level)}
                    {getStatusBadge(exception.status)}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {exception.type} · {exception.route}
                  </p>
                  <p className="text-sm">{exception.description}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    触发时间: {exception.triggeredAt}
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  处理
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 预警规则 */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>预警规则</CardTitle>
              <Button size="sm" variant="outline">配置</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {alertRules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-center justify-between p-3 rounded-lg border"
              >
                <div>
                  <p className="font-medium text-sm">{rule.name}</p>
                  <p className="text-xs text-muted-foreground">阈值: {rule.threshold}</p>
                </div>
                <Badge variant={rule.enabled ? "default" : "secondary"}>
                  {rule.enabled ? "启用" : "禁用"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
