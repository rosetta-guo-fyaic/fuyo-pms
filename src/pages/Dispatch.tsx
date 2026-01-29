import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, RefreshCw, Users, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const pendingTasks = [
  {
    id: "DSP-2024-001",
    orderId: "ORD-2024-1001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    customer: "客户A",
    origin: "上海",
    destination: "洛杉矶",
    etd: "2024-02-01",
    priority: "high",
    waitTime: "2h",
    status: "待调度",
  },
  {
    id: "DSP-2024-002",
    orderId: "ORD-2024-1002",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    customer: "客户B",
    origin: "宁波",
    destination: "香港",
    etd: "2024-02-02",
    priority: "normal",
    waitTime: "1h",
    status: "待调度",
  },
  {
    id: "DSP-2024-003",
    orderId: "ORD-2024-1003",
    productCode: "TR-SZX-SIN-AIR-EXP-DDU-S",
    customer: "客户C",
    origin: "深圳",
    destination: "新加坡",
    etd: "2024-01-31",
    priority: "urgent",
    waitTime: "4h",
    status: "待调度",
  },
];

const suppliers = [
  { id: "SUP-001", name: "东方海运", capacity: 85, rating: 4.8, available: true },
  { id: "SUP-002", name: "环球物流", capacity: 60, rating: 4.5, available: true },
  { id: "SUP-003", name: "快捷货运", capacity: 30, rating: 4.2, available: false },
];

export default function Dispatch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge variant="destructive">紧急</Badge>;
      case "high":
        return <Badge className="bg-warning text-warning-foreground">高优先</Badge>;
      default:
        return <Badge variant="secondary">普通</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">调度台</h1>
          <p className="page-description">订单资源调度与供应商匹配管理</p>
        </div>
        <Button>
          <RefreshCw className="mr-2 h-4 w-4" />
          刷新待调度池
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">待调度任务</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">今日已调度</p>
                <p className="text-2xl font-bold">28</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">可用供应商</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Users className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">超时预警</p>
                <p className="text-2xl font-bold">2</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 待调度池 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>待调度池</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索订单..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-48"
                  />
                </div>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="优先级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部</SelectItem>
                    <SelectItem value="urgent">紧急</SelectItem>
                    <SelectItem value="high">高优先</SelectItem>
                    <SelectItem value="normal">普通</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>任务编号</TableHead>
                  <TableHead>产品编码</TableHead>
                  <TableHead>航线</TableHead>
                  <TableHead>ETD</TableHead>
                  <TableHead>等待时间</TableHead>
                  <TableHead>优先级</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingTasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell className="font-medium">{task.id}</TableCell>
                    <TableCell className="font-mono text-xs">{task.productCode}</TableCell>
                    <TableCell>{task.origin} → {task.destination}</TableCell>
                    <TableCell>{task.etd}</TableCell>
                    <TableCell>{task.waitTime}</TableCell>
                    <TableCell>{getPriorityBadge(task.priority)}</TableCell>
                    <TableCell>
                      <Button size="sm">调度</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* 供应商面板 */}
        <Card>
          <CardHeader>
            <CardTitle>可用供应商</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {suppliers.map((supplier) => (
              <div
                key={supplier.id}
                className={`p-4 rounded-lg border ${
                  supplier.available ? "bg-background" : "bg-muted opacity-60"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{supplier.name}</span>
                  <Badge variant={supplier.available ? "default" : "secondary"}>
                    {supplier.available ? "可用" : "已满"}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">容量使用</span>
                    <span>{supplier.capacity}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all"
                      style={{ width: `${supplier.capacity}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">评分</span>
                    <span className="text-warning">★ {supplier.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
