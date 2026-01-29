import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, AlertTriangle, Clock, User, MessageSquare } from "lucide-react";

const exceptions = [
  {
    id: "EXC-2024-015",
    type: "延误预警",
    level: "warning",
    orderId: "ORD-2024-1001",
    route: "上海 → 洛杉矶",
    description: "预计延误2天，船期变更",
    assignee: "张三",
    createdAt: "2024-01-28 14:30",
    status: "处理中",
    timeline: [
      { action: "创建", user: "系统", time: "2024-01-28 14:30", note: "自动触发" },
      { action: "分配", user: "李四", time: "2024-01-28 14:45", note: "分配给张三处理" },
      { action: "处理中", user: "张三", time: "2024-01-28 15:00", note: "正在联系船公司确认" },
    ],
  },
  {
    id: "EXC-2024-014",
    type: "成本超支",
    level: "error",
    orderId: "ORD-2024-0998",
    route: "深圳 → 新加坡",
    description: "附加费用超出预算15%",
    assignee: null,
    createdAt: "2024-01-28 11:00",
    status: "待处理",
    timeline: [
      { action: "创建", user: "系统", time: "2024-01-28 11:00", note: "自动触发" },
    ],
  },
  {
    id: "EXC-2024-013",
    type: "文件缺失",
    level: "warning",
    orderId: "ORD-2024-1003",
    route: "宁波 → 香港",
    description: "报关单未上传，影响清关",
    assignee: "王五",
    createdAt: "2024-01-28 09:15",
    status: "待处理",
    timeline: [
      { action: "创建", user: "系统", time: "2024-01-28 09:15", note: "自动触发" },
      { action: "分配", user: "李四", time: "2024-01-28 09:30", note: "分配给王五跟进" },
    ],
  },
];

export default function ExceptionHandling() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedException, setSelectedException] = useState<typeof exceptions[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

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

  const handleViewDetail = (exception: typeof exceptions[0]) => {
    setSelectedException(exception);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">异常处理</h1>
          <p className="page-description">异常工单处理与处置台</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          新建异常
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>异常列表</CardTitle>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="pending">待处理</SelectItem>
                  <SelectItem value="processing">处理中</SelectItem>
                  <SelectItem value="resolved">已解决</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="搜索异常..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>异常编号</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>级别</TableHead>
                <TableHead>关联订单</TableHead>
                <TableHead>航线</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exceptions.map((exception) => (
                <TableRow key={exception.id}>
                  <TableCell className="font-medium">{exception.id}</TableCell>
                  <TableCell>{exception.type}</TableCell>
                  <TableCell>{getLevelBadge(exception.level)}</TableCell>
                  <TableCell>{exception.orderId}</TableCell>
                  <TableCell>{exception.route}</TableCell>
                  <TableCell>{exception.assignee || "-"}</TableCell>
                  <TableCell className="text-xs">{exception.createdAt}</TableCell>
                  <TableCell>{getStatusBadge(exception.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleViewDetail(exception)}
                      >
                        详情
                      </Button>
                      <Button size="sm" variant="outline">处理</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 异常详情弹窗 */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>异常详情 - {selectedException?.id}</DialogTitle>
          </DialogHeader>
          {selectedException && (
            <div className="space-y-6">
              {/* 基本信息 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">异常类型</p>
                  <p className="font-medium">{selectedException.type}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">级别</p>
                  <div>{getLevelBadge(selectedException.level)}</div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">关联订单</p>
                  <p className="font-medium">{selectedException.orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">航线</p>
                  <p className="font-medium">{selectedException.route}</p>
                </div>
              </div>

              {/* 描述 */}
              <div>
                <p className="text-sm text-muted-foreground mb-1">异常描述</p>
                <p className="text-sm p-3 bg-muted rounded-lg">{selectedException.description}</p>
              </div>

              {/* 处理时间线 */}
              <div>
                <p className="text-sm text-muted-foreground mb-3">处理时间线</p>
                <div className="space-y-3">
                  {selectedException.timeline.map((item, index) => (
                    <div key={index} className="flex gap-3 text-sm">
                      <div className="flex flex-col items-center">
                        <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center">
                          <Clock className="h-3 w-3 text-accent-foreground" />
                        </div>
                        {index < selectedException.timeline.length - 1 && (
                          <div className="w-px h-8 bg-border" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{item.action}</Badge>
                          <span className="text-muted-foreground">by {item.user}</span>
                          <span className="text-xs text-muted-foreground">{item.time}</span>
                        </div>
                        <p className="text-muted-foreground mt-1">{item.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 添加处理记录 */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">添加处理记录</p>
                <Textarea placeholder="输入处理说明..." className="mb-2" />
                <div className="flex gap-2">
                  <Button size="sm">添加记录</Button>
                  <Button size="sm" variant="outline">标记解决</Button>
                  <Button size="sm" variant="outline">升级处理</Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
