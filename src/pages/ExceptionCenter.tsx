import { useState } from "react";
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  MessageSquare,
  ArrowUpRight,
  Filter,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface Exception {
  id: string;
  ticketNo: string;
  type: "delivery" | "customs" | "cost" | "damage" | "documentation";
  priority: "high" | "medium" | "low";
  status: "open" | "processing" | "pending_approval" | "resolved" | "closed";
  orderNo: string;
  productCode: string;
  customer: string;
  title: string;
  description: string;
  owner: string;
  createdAt: string;
  updatedAt: string;
  timeline: {
    action: string;
    user: string;
    time: string;
    note?: string;
  }[];
}

const exceptions: Exception[] = [
  {
    id: "1",
    ticketNo: "EXC-2024-0089",
    type: "delivery",
    priority: "high",
    status: "processing",
    orderNo: "ORD-2024-0132",
    productCode: "PC-CN-UK-SEA-LCL-DOOR",
    customer: "英国GHI有限公司",
    title: "末端派送延误 - 超过SLA 3天",
    description: "由于目的港拥堵，派送时效超过承诺SLA，需启动赔付流程",
    owner: "张操作",
    createdAt: "2024-01-28 10:30",
    updatedAt: "2024-01-28 14:20",
    timeline: [
      { action: "创建工单", user: "系统", time: "10:30", note: "自动检测到SLA超期" },
      { action: "分配处理人", user: "系统", time: "10:35", note: "分配给张操作" },
      { action: "开始处理", user: "张操作", time: "11:00", note: "联系目的港代理确认情况" },
      { action: "更新进度", user: "张操作", time: "14:20", note: "代理确认明日可派送" },
    ],
  },
  {
    id: "2",
    ticketNo: "EXC-2024-0088",
    type: "customs",
    priority: "high",
    status: "pending_approval",
    orderNo: "ORD-2024-0128",
    productCode: "PC-CN-DE-SEA-LCL-DOOR",
    customer: "德国ABC公司",
    title: "海关查验 - 需要补充文件",
    description: "德国海关要求提供额外的产品认证文件，需客户配合提供",
    owner: "李关务",
    createdAt: "2024-01-27 15:00",
    updatedAt: "2024-01-28 09:00",
    timeline: [
      { action: "创建工单", user: "李关务", time: "15:00" },
      { action: "联系客户", user: "李关务", time: "15:30", note: "已通知客户准备文件" },
      { action: "提交审批", user: "李关务", time: "09:00", note: "申请延期清关" },
    ],
  },
  {
    id: "3",
    ticketNo: "EXC-2024-0087",
    type: "cost",
    priority: "medium",
    status: "open",
    orderNo: "ORD-2024-0125",
    productCode: "PC-CN-FR-SEA-LCL-WH",
    customer: "法国DEF集团",
    title: "成本超支 - 临时采买运力",
    description: "计划库存耗尽，需临时采买运力，成本超出预算15%",
    owner: "待分配",
    createdAt: "2024-01-28 08:00",
    updatedAt: "2024-01-28 08:00",
    timeline: [
      { action: "创建工单", user: "系统", time: "08:00", note: "成本超支告警触发" },
    ],
  },
  {
    id: "4",
    ticketNo: "EXC-2024-0086",
    type: "damage",
    priority: "medium",
    status: "resolved",
    orderNo: "ORD-2024-0120",
    productCode: "PC-CN-NL-SEA-FCL-PORT",
    customer: "荷兰JKL贸易",
    title: "货物破损 - 3件外包装受损",
    description: "目的港提货时发现3件货物外包装破损，内部货物完好",
    owner: "王客服",
    createdAt: "2024-01-26 14:00",
    updatedAt: "2024-01-28 10:00",
    timeline: [
      { action: "创建工单", user: "王客服", time: "14:00" },
      { action: "现场取证", user: "目的港代理", time: "14:30", note: "已拍照取证" },
      { action: "索赔处理", user: "王客服", time: "16:00", note: "向船公司提交索赔" },
      { action: "解决确认", user: "王客服", time: "10:00", note: "船公司同意赔付$200" },
    ],
  },
  {
    id: "5",
    ticketNo: "EXC-2024-0085",
    type: "documentation",
    priority: "low",
    status: "closed",
    orderNo: "ORD-2024-0115",
    productCode: "PC-CN-DE-SEA-LCL-DOOR",
    customer: "德国MNO公司",
    title: "单证错误 - 提单信息修改",
    description: "客户要求修改提单收货人信息",
    owner: "赵单证",
    createdAt: "2024-01-25 09:00",
    updatedAt: "2024-01-25 17:00",
    timeline: [
      { action: "创建工单", user: "赵单证", time: "09:00" },
      { action: "提交修改申请", user: "赵单证", time: "10:00" },
      { action: "修改完成", user: "赵单证", time: "15:00", note: "船公司已确认修改" },
      { action: "关闭工单", user: "赵单证", time: "17:00" },
    ],
  },
];

const typeConfig = {
  delivery: { label: "履约延误", className: "bg-chart-4/10 text-chart-4" },
  customs: { label: "关务异常", className: "bg-destructive/10 text-destructive" },
  cost: { label: "成本超支", className: "bg-warning/10 text-warning" },
  damage: { label: "货物破损", className: "bg-accent/10 text-accent" },
  documentation: { label: "单证问题", className: "bg-muted text-muted-foreground" },
};

const priorityConfig = {
  high: { label: "高", className: "bg-destructive text-destructive-foreground" },
  medium: { label: "中", className: "bg-warning text-warning-foreground" },
  low: { label: "低", className: "bg-muted text-muted-foreground" },
};

const statusConfig = {
  open: { label: "待处理", className: "bg-destructive/10 text-destructive", icon: AlertTriangle },
  processing: { label: "处理中", className: "bg-accent/10 text-accent", icon: Clock },
  pending_approval: { label: "待审批", className: "bg-warning/10 text-warning", icon: Clock },
  resolved: { label: "已解决", className: "bg-success/10 text-success", icon: CheckCircle },
  closed: { label: "已关闭", className: "bg-muted text-muted-foreground", icon: XCircle },
};

export default function ExceptionCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState<Exception | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const filteredExceptions = exceptions.filter((exc) => {
    const matchesSearch =
      exc.ticketNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exc.orderNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exc.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || exc.status === statusFilter;
    const matchesType = typeFilter === "all" || exc.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const openCount = exceptions.filter(e => e.status === "open").length;
  const processingCount = exceptions.filter(e => e.status === "processing" || e.status === "pending_approval").length;

  const handleViewDetail = (exc: Exception) => {
    setSelectedTicket(exc);
    setDetailOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">异常中心</h1>
          <p className="page-description">
            统一管理履约异常、成本超支、关务异常和货损索赔
          </p>
        </div>
        <Button className="gap-2" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          创建异常工单
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="border-destructive/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              待处理
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{openCount}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-destructive" />
              较昨日 +2
            </p>
          </CardContent>
        </Card>
        <Card className="border-warning/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              处理中
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{processingCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">本月已解决</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">48</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingDown className="h-3 w-3 text-success" />
              异常率 -5%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">平均处理时长</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2h</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">本月赔付金额</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">$2,350</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索工单号、订单号或标题..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="open">待处理</SelectItem>
                <SelectItem value="processing">处理中</SelectItem>
                <SelectItem value="pending_approval">待审批</SelectItem>
                <SelectItem value="resolved">已解决</SelectItem>
                <SelectItem value="closed">已关闭</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类型</SelectItem>
                <SelectItem value="delivery">履约延误</SelectItem>
                <SelectItem value="customs">关务异常</SelectItem>
                <SelectItem value="cost">成本超支</SelectItem>
                <SelectItem value="damage">货物破损</SelectItem>
                <SelectItem value="documentation">单证问题</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Exception Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredExceptions.map((exc) => {
          const StatusIcon = statusConfig[exc.status].icon;
          return (
            <Card 
              key={exc.id} 
              className={cn(
                "hover:shadow-md transition-shadow cursor-pointer",
                exc.priority === "high" && exc.status === "open" && "border-destructive/50"
              )}
              onClick={() => handleViewDetail(exc)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm">{exc.ticketNo}</span>
                      <Badge className={priorityConfig[exc.priority].className}>
                        {priorityConfig[exc.priority].label}
                      </Badge>
                    </div>
                    <CardTitle className="text-base">{exc.title}</CardTitle>
                  </div>
                  <Badge variant="outline" className={statusConfig[exc.status].className}>
                    <StatusIcon className="mr-1 h-3 w-3" />
                    {statusConfig[exc.status].label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{exc.description}</p>
                
                <div className="flex items-center gap-4 text-sm">
                  <Badge variant="outline" className={typeConfig[exc.type].className}>
                    {typeConfig[exc.type].label}
                  </Badge>
                  <span className="text-muted-foreground">订单: {exc.orderNo}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                  <span>处理人: {exc.owner}</span>
                  <span>更新于 {exc.updatedAt}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
          {selectedTicket && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  {selectedTicket.ticketNo}
                  <Badge className={priorityConfig[selectedTicket.priority].className}>
                    {priorityConfig[selectedTicket.priority].label}
                  </Badge>
                </DialogTitle>
                <DialogDescription>{selectedTicket.title}</DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="detail" className="flex-1 overflow-hidden">
                <TabsList>
                  <TabsTrigger value="detail">工单详情</TabsTrigger>
                  <TabsTrigger value="timeline">处理轨迹</TabsTrigger>
                </TabsList>
                
                <ScrollArea className="flex-1 mt-4">
                  <TabsContent value="detail" className="space-y-4">
                    <Card>
                      <CardContent className="pt-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-muted-foreground">异常类型</Label>
                            <div className="mt-1">
                              <Badge variant="outline" className={typeConfig[selectedTicket.type].className}>
                                {typeConfig[selectedTicket.type].label}
                              </Badge>
                            </div>
                          </div>
                          <div>
                            <Label className="text-muted-foreground">状态</Label>
                            <div className="mt-1">
                              <Badge variant="outline" className={statusConfig[selectedTicket.status].className}>
                                {statusConfig[selectedTicket.status].label}
                              </Badge>
                            </div>
                          </div>
                          <div>
                            <Label className="text-muted-foreground">关联订单</Label>
                            <p className="mt-1 font-mono text-sm text-accent">{selectedTicket.orderNo}</p>
                          </div>
                          <div>
                            <Label className="text-muted-foreground">关联产品</Label>
                            <p className="mt-1 font-mono text-sm">{selectedTicket.productCode}</p>
                          </div>
                          <div>
                            <Label className="text-muted-foreground">客户</Label>
                            <p className="mt-1 font-medium">{selectedTicket.customer}</p>
                          </div>
                          <div>
                            <Label className="text-muted-foreground">处理人</Label>
                            <p className="mt-1 font-medium">{selectedTicket.owner}</p>
                          </div>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">问题描述</Label>
                          <p className="mt-1">{selectedTicket.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                    
                    {selectedTicket.status !== "closed" && (
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">添加处理记录</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Textarea placeholder="输入处理记录或备注..." />
                          <div className="flex gap-2">
                            <Button variant="outline">保存记录</Button>
                            <Button variant="outline" className="text-success">标记已解决</Button>
                            <Button variant="outline" className="text-warning">升级处理</Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="timeline">
                    <div className="space-y-4">
                      {selectedTicket.timeline.map((item, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="relative">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                              <MessageSquare className="h-4 w-4" />
                            </div>
                            {index < selectedTicket.timeline.length - 1 && (
                              <div className="absolute left-4 top-8 w-0.5 h-full -translate-x-1/2 bg-border" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{item.action}</span>
                              <span className="text-sm text-muted-foreground">· {item.user}</span>
                              <span className="text-sm text-muted-foreground">· {item.time}</span>
                            </div>
                            {item.note && (
                              <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </ScrollArea>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>创建异常工单</DialogTitle>
            <DialogDescription>记录并跟踪异常问题处理</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>异常类型</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="选择类型" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="delivery">履约延误</SelectItem>
                    <SelectItem value="customs">关务异常</SelectItem>
                    <SelectItem value="cost">成本超支</SelectItem>
                    <SelectItem value="damage">货物破损</SelectItem>
                    <SelectItem value="documentation">单证问题</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>优先级</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="选择优先级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">高</SelectItem>
                    <SelectItem value="medium">中</SelectItem>
                    <SelectItem value="low">低</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>关联订单号</Label>
              <Input placeholder="输入订单号 如：ORD-2024-0135" />
            </div>
            <div className="space-y-2">
              <Label>异常标题</Label>
              <Input placeholder="简要描述异常问题" />
            </div>
            <div className="space-y-2">
              <Label>详细描述</Label>
              <Textarea placeholder="详细描述异常情况、影响范围和初步判断..." rows={4} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>取消</Button>
            <Button onClick={() => setCreateOpen(false)}>创建工单</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
