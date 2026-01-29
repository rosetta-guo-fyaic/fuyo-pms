import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Package, 
  MapPin, 
  ArrowRight,
  Clock,
  CheckCircle2,
  Circle,
  AlertTriangle,
  FileText,
  Truck,
  User,
  Calendar,
  DollarSign,
  Link2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SOPNode {
  nodeId: string;
  nodeName: string;
  status: "completed" | "current" | "pending" | "exception";
  plannedTime: string;
  actualTime?: string;
  operator?: string;
  remark?: string;
}

interface OrderData {
  id: string;
  orderNo: string;
  productCode: string;
  poolKey: string;
  origin: string;
  destination: string;
  customer: string;
  cbm: number;
  kgs: number;
  pieces: number;
  status: "processing" | "in_transit" | "delivered" | "exception" | "cancelled";
  eta: string;
  createdAt: string;
  sopNodes: SOPNode[];
  costs: {
    item: string;
    planned: number;
    actual: number;
  }[];
  documents: {
    name: string;
    status: "pending" | "ready" | "submitted";
  }[];
}

interface OrderDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order?: OrderData;
  onCreateException?: () => void;
}

const statusConfig = {
  processing: { label: "处理中", className: "bg-accent/10 text-accent" },
  in_transit: { label: "运输中", className: "bg-chart-4/10 text-chart-4" },
  delivered: { label: "已签收", className: "bg-success/10 text-success" },
  exception: { label: "异常", className: "bg-destructive/10 text-destructive" },
  cancelled: { label: "已取消", className: "bg-muted text-muted-foreground" },
};

const nodeStatusConfig = {
  completed: { icon: CheckCircle2, className: "text-success", bgClassName: "bg-success" },
  current: { icon: Circle, className: "text-accent", bgClassName: "bg-accent animate-pulse" },
  pending: { icon: Circle, className: "text-muted-foreground", bgClassName: "bg-muted" },
  exception: { icon: AlertTriangle, className: "text-destructive", bgClassName: "bg-destructive" },
};

const sampleOrder: OrderData = {
  id: "1",
  orderNo: "ORD-2024-0135",
  productCode: "PC-CN-DE-SEA-LCL-DOOR",
  poolKey: "PK-EU-SEA-LCL-DOOR-B2B-STD",
  origin: "上海",
  destination: "汉堡",
  customer: "德国ABC公司",
  cbm: 5.2,
  kgs: 1200,
  pieces: 45,
  status: "in_transit",
  eta: "2024-02-15",
  createdAt: "2024-01-25",
  sopNodes: [
    { nodeId: "N1", nodeName: "订单创建", status: "completed", plannedTime: "01-25 10:00", actualTime: "01-25 10:05", operator: "系统" },
    { nodeId: "N2", nodeName: "文件就绪", status: "completed", plannedTime: "01-25 14:00", actualTime: "01-25 13:30", operator: "李小明" },
    { nodeId: "N3", nodeName: "电池预检", status: "completed", plannedTime: "01-25 16:00", actualTime: "01-25 15:45", operator: "王审核" },
    { nodeId: "N4", nodeName: "仓库收货", status: "completed", plannedTime: "01-26 12:00", actualTime: "01-26 11:00", operator: "仓库A" },
    { nodeId: "N5", nodeName: "截单确认", status: "completed", plannedTime: "01-27 18:00", actualTime: "01-27 17:30", operator: "操作员" },
    { nodeId: "N6", nodeName: "ETD确认", status: "current", plannedTime: "01-30 08:00", remark: "等待船公司确认" },
    { nodeId: "N7", nodeName: "到货确认", status: "pending", plannedTime: "02-12 10:00" },
    { nodeId: "N8", nodeName: "海关放行", status: "pending", plannedTime: "02-13 16:00" },
    { nodeId: "N9", nodeName: "签收", status: "pending", plannedTime: "02-15 12:00" },
  ],
  costs: [
    { item: "干线海运", planned: 2800, actual: 2750 },
    { item: "国内拖车", planned: 500, actual: 520 },
    { item: "出口报关", planned: 200, actual: 200 },
    { item: "目的港清关", planned: 350, actual: 0 },
    { item: "末端派送", planned: 450, actual: 0 },
  ],
  documents: [
    { name: "商业发票", status: "ready" },
    { name: "箱单", status: "ready" },
    { name: "报关单", status: "submitted" },
    { name: "提单", status: "pending" },
    { name: "目的港清关文件", status: "pending" },
  ],
};

export function OrderDetailDialog({ open, onOpenChange, order = sampleOrder, onCreateException }: OrderDetailDialogProps) {
  const [activeTab, setActiveTab] = useState("timeline");

  const completedNodes = order.sopNodes.filter(n => n.status === "completed").length;
  const totalNodes = order.sopNodes.length;
  const progress = (completedNodes / totalNodes) * 100;

  const plannedTotal = order.costs.reduce((sum, c) => sum + c.planned, 0);
  const actualTotal = order.costs.reduce((sum, c) => sum + c.actual, 0);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <DialogTitle className="flex items-center gap-2">
                {order.orderNo}
                <Badge variant="outline" className={statusConfig[order.status].className}>
                  {statusConfig[order.status].label}
                </Badge>
              </DialogTitle>
              <DialogDescription className="flex items-center gap-2">
                <MapPin className="h-3 w-3" />
                {order.origin}
                <ArrowRight className="h-3 w-3" />
                {order.destination}
                <span className="mx-2">|</span>
                {order.customer}
              </DialogDescription>
            </div>
            <Button variant="outline" className="gap-2" onClick={onCreateException}>
              <AlertCircle className="h-4 w-4" />
              创建异常工单
            </Button>
          </div>
        </DialogHeader>

        {/* Quick Stats */}
        <div className="grid grid-cols-6 gap-3">
          <Card className="p-3">
            <div className="text-xs text-muted-foreground">体积</div>
            <div className="text-lg font-bold">{order.cbm} CBM</div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-muted-foreground">重量</div>
            <div className="text-lg font-bold">{order.kgs} KG</div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-muted-foreground">件数</div>
            <div className="text-lg font-bold">{order.pieces} 件</div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-muted-foreground">进度</div>
            <div className="text-lg font-bold text-accent">{completedNodes}/{totalNodes}</div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-muted-foreground">创建日期</div>
            <div className="text-lg font-bold">{order.createdAt}</div>
          </Card>
          <Card className="p-3">
            <div className="text-xs text-muted-foreground">预计到达</div>
            <div className="text-lg font-bold text-chart-4">{order.eta}</div>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="timeline">SOP节点轨迹</TabsTrigger>
            <TabsTrigger value="costs">成本追踪</TabsTrigger>
            <TabsTrigger value="documents">单证管理</TabsTrigger>
            <TabsTrigger value="links">关联信息</TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 mt-4">
            <TabsContent value="timeline" className="mt-0">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">SOP执行轨迹 (9节点标准流程)</CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent transition-all" 
                          style={{ width: `${progress}%` }} 
                        />
                      </div>
                      <span className="text-sm font-medium">{progress.toFixed(0)}%</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    {order.sopNodes.map((node, index) => {
                      const config = nodeStatusConfig[node.status];
                      const Icon = config.icon;
                      const isLast = index === order.sopNodes.length - 1;

                      return (
                        <div key={node.nodeId} className="relative flex gap-4 pb-6">
                          {/* Timeline line */}
                          {!isLast && (
                            <div className="absolute left-4 top-8 w-0.5 h-full -translate-x-1/2 bg-border" />
                          )}
                          
                          {/* Node indicator */}
                          <div className={cn(
                            "relative z-10 flex h-8 w-8 items-center justify-center rounded-full",
                            config.bgClassName
                          )}>
                            <Icon className="h-4 w-4 text-white" />
                          </div>

                          {/* Content */}
                          <div className="flex-1 pt-0.5">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className={cn(
                                  "font-medium",
                                  node.status === "pending" && "text-muted-foreground"
                                )}>
                                  {node.nodeName}
                                </h4>
                                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    计划: {node.plannedTime}
                                  </span>
                                  {node.actualTime && (
                                    <span className="flex items-center gap-1 text-success">
                                      <Clock className="h-3 w-3" />
                                      实际: {node.actualTime}
                                    </span>
                                  )}
                                  {node.operator && (
                                    <span className="flex items-center gap-1">
                                      <User className="h-3 w-3" />
                                      {node.operator}
                                    </span>
                                  )}
                                </div>
                                {node.remark && (
                                  <p className="mt-1 text-sm text-warning">{node.remark}</p>
                                )}
                              </div>
                              <Badge variant="outline" className={cn(
                                node.status === "completed" && "bg-success/10 text-success",
                                node.status === "current" && "bg-accent/10 text-accent",
                                node.status === "pending" && "bg-muted",
                                node.status === "exception" && "bg-destructive/10 text-destructive",
                              )}>
                                {node.status === "completed" ? "已完成" :
                                 node.status === "current" ? "进行中" :
                                 node.status === "pending" ? "待处理" : "异常"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="costs" className="mt-0 space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    成本明细 (四层洋葱模型追踪)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>费用项</TableHead>
                        <TableHead className="text-right">计划成本</TableHead>
                        <TableHead className="text-right">实际成本</TableHead>
                        <TableHead className="text-right">差异</TableHead>
                        <TableHead>状态</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {order.costs.map((cost) => {
                        const diff = cost.actual - cost.planned;
                        return (
                          <TableRow key={cost.item}>
                            <TableCell className="font-medium">{cost.item}</TableCell>
                            <TableCell className="text-right">${cost.planned}</TableCell>
                            <TableCell className="text-right">
                              {cost.actual > 0 ? `$${cost.actual}` : "-"}
                            </TableCell>
                            <TableCell className={cn(
                              "text-right font-medium",
                              diff > 0 ? "text-destructive" : diff < 0 ? "text-success" : ""
                            )}>
                              {cost.actual > 0 ? (diff > 0 ? `+$${diff}` : diff < 0 ? `-$${Math.abs(diff)}` : "$0") : "-"}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className={cn(
                                cost.actual > 0 ? "bg-success/10 text-success" : "bg-muted"
                              )}>
                                {cost.actual > 0 ? "已回填" : "待回填"}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                      <TableRow className="border-t-2">
                        <TableCell className="font-bold">合计</TableCell>
                        <TableCell className="text-right font-bold">${plannedTotal}</TableCell>
                        <TableCell className="text-right font-bold">
                          {actualTotal > 0 ? `$${actualTotal}` : "-"}
                        </TableCell>
                        <TableCell className={cn(
                          "text-right font-bold",
                          actualTotal - plannedTotal > 0 ? "text-destructive" : "text-success"
                        )}>
                          {actualTotal > 0 ? `$${actualTotal - plannedTotal}` : "-"}
                        </TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="mt-0">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    单证清单
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {order.documents.map((doc) => (
                      <div key={doc.name} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>{doc.name}</span>
                        </div>
                        <Badge variant="outline" className={cn(
                          doc.status === "ready" && "bg-success/10 text-success",
                          doc.status === "submitted" && "bg-accent/10 text-accent",
                          doc.status === "pending" && "bg-muted",
                        )}>
                          {doc.status === "ready" ? "已就绪" :
                           doc.status === "submitted" ? "已提交" : "待准备"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="links" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Link2 className="h-4 w-4" />
                      Product Code
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary" className="font-mono">
                      {order.productCode}
                    </Badge>
                    <p className="mt-2 text-sm text-muted-foreground">
                      中德海运拼箱门到门标准
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      Pool Key
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary" className="font-mono">
                      {order.poolKey}
                    </Badge>
                    <p className="mt-2 text-sm text-muted-foreground">
                      欧洲海运拼箱门到门资源池
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
