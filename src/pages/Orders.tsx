import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  MapPin,
  ArrowRight,
  Clock,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  orderNo: string;
  productCode: string;
  poolKey: string;
  origin: string;
  destination: string;
  customer: string;
  cbm: number;
  kgs: number;
  currentNode: string;
  nodeProgress: number;
  status: "processing" | "in_transit" | "delivered" | "exception" | "cancelled";
  eta: string;
  createdAt: string;
}

const orders: Order[] = [
  {
    id: "1",
    orderNo: "ORD-2024-0135",
    productCode: "PC-CN-DE-SEA-LCL-DOOR",
    poolKey: "PK-EU-SEA-LCL-DOOR-B2B-STD",
    origin: "上海",
    destination: "汉堡",
    customer: "德国ABC公司",
    cbm: 5.2,
    kgs: 1200,
    currentNode: "ETDConfirmed",
    nodeProgress: 6,
    status: "in_transit",
    eta: "2024-02-15",
    createdAt: "2024-01-25",
  },
  {
    id: "2",
    orderNo: "ORD-2024-0134",
    productCode: "PC-CN-US-SEA-FCL-PORT",
    poolKey: "PK-NA-SEA-FCL-PORT-B2B",
    origin: "宁波",
    destination: "洛杉矶",
    customer: "美国XYZ贸易",
    cbm: 28.0,
    kgs: 18000,
    currentNode: "DocsReady",
    nodeProgress: 2,
    status: "processing",
    eta: "2024-02-20",
    createdAt: "2024-01-26",
  },
  {
    id: "3",
    orderNo: "ORD-2024-0133",
    productCode: "PC-CN-FR-SEA-LCL-WH",
    poolKey: "PK-EU-SEA-LCL-WH-B2B-STD",
    origin: "深圳",
    destination: "马赛",
    customer: "法国DEF集团",
    cbm: 3.8,
    kgs: 850,
    currentNode: "POD",
    nodeProgress: 9,
    status: "delivered",
    eta: "2024-01-28",
    createdAt: "2024-01-10",
  },
  {
    id: "4",
    orderNo: "ORD-2024-0132",
    productCode: "PC-CN-UK-SEA-LCL-DOOR",
    poolKey: "PK-EU-SEA-LCL-DOOR-B2B-STD",
    origin: "广州",
    destination: "费利克斯托",
    customer: "英国GHI有限公司",
    cbm: 4.5,
    kgs: 980,
    currentNode: "CustomsReleased",
    nodeProgress: 8,
    status: "exception",
    eta: "2024-02-05",
    createdAt: "2024-01-15",
  },
  {
    id: "5",
    orderNo: "ORD-2024-0131",
    productCode: "PC-CN-NL-SEA-FCL-PORT",
    poolKey: "PK-EU-SEA-FCL-PORT-B2B",
    origin: "青岛",
    destination: "鹿特丹",
    customer: "荷兰JKL贸易",
    cbm: 56.0,
    kgs: 22000,
    currentNode: "ArrivalConfirmed",
    nodeProgress: 7,
    status: "in_transit",
    eta: "2024-02-10",
    createdAt: "2024-01-18",
  },
  {
    id: "6",
    orderNo: "ORD-2024-0130",
    productCode: "PC-CN-DE-SEA-LCL-DOOR",
    poolKey: "PK-EU-SEA-LCL-DOOR-B2B-STD",
    origin: "上海",
    destination: "杜伊斯堡",
    customer: "德国MNO公司",
    cbm: 2.1,
    kgs: 520,
    currentNode: "WarehouseReceived",
    nodeProgress: 4,
    status: "processing",
    eta: "2024-02-18",
    createdAt: "2024-01-27",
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
  cancelled: {
    label: "已取消",
    className: "bg-muted text-muted-foreground border-border",
  },
};

const nodeNames = [
  "OrderCreated",
  "DocsReady",
  "BatteryPrecheckPass",
  "WarehouseReceived",
  "CutoffConfirmed",
  "ETDConfirmed",
  "ArrivalConfirmed",
  "CustomsReleased",
  "POD",
];

function NodeProgressBar({ progress, total = 9 }: { progress: number; total?: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-1.5 w-3 rounded-full transition-colors",
            i < progress ? "bg-accent" : "bg-muted"
          )}
        />
      ))}
      <span className="ml-2 text-xs text-muted-foreground">
        {progress}/{total}
      </span>
    </div>
  );
}

export default function Orders() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.productCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">订单管理</h1>
          <p className="page-description">
            查看和管理所有订单，追踪订单状态和SOP节点进度
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          导出报表
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              总订单
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">本月累计</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              处理中
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">156</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              运输中
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-4">342</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              已签收
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">738</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              异常
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">12</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="搜索订单号、客户或产品编码..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="状态筛选" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="processing">处理中</SelectItem>
                  <SelectItem value="in_transit">运输中</SelectItem>
                  <SelectItem value="delivered">已签收</SelectItem>
                  <SelectItem value="exception">异常</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                更多筛选
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[140px]">订单号</TableHead>
                <TableHead>路线</TableHead>
                <TableHead>客户</TableHead>
                <TableHead>产品编码</TableHead>
                <TableHead>当前节点</TableHead>
                <TableHead>进度</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>ETA</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNo}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span>{order.origin}</span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground" />
                      <span>{order.destination}</span>
                    </div>
                  </TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell className="font-mono text-xs">
                    {order.productCode}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {order.currentNode}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <NodeProgressBar progress={order.nodeProgress} />
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusConfig[order.status].className}
                    >
                      {statusConfig[order.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      {order.eta}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <Eye className="h-4 w-4" />
                          查看详情
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Package className="h-4 w-4" />
                          查看轨迹
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
