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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, ShoppingCart, Clock, CheckCircle, AlertCircle } from "lucide-react";

const procurementTasks = [
  {
    id: "PROC-2024-001",
    orderId: "ORD-2024-1015",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    route: "上海 → 洛杉矶",
    quantity: 5,
    urgency: "紧急",
    requestedBy: "销售团队A",
    requestedAt: "2024-01-28 09:00",
    deadline: "2024-01-29",
    status: "待审批",
    reason: "客户加单，常规库存不足",
  },
  {
    id: "PROC-2024-002",
    orderId: "ORD-2024-1018",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    route: "宁波 → 香港",
    quantity: 10,
    urgency: "一般",
    requestedBy: "销售团队B",
    requestedAt: "2024-01-27 14:00",
    deadline: "2024-02-05",
    status: "采购中",
    reason: "季节性需求增长",
  },
  {
    id: "PROC-2024-003",
    orderId: "ORD-2024-1012",
    productCode: "TR-SZX-SIN-AIR-EXP-DDU-S",
    route: "深圳 → 新加坡",
    quantity: 3,
    urgency: "紧急",
    requestedBy: "销售团队C",
    requestedAt: "2024-01-26 10:00",
    deadline: "2024-01-28",
    status: "已完成",
    reason: "特殊货物运输需求",
  },
];

const approvalQueue = [
  {
    id: "APR-PROC-001",
    procurementId: "PROC-2024-001",
    approver: "运营经理",
    level: 1,
    status: "待审批",
    submittedAt: "2024-01-28 09:05",
  },
  {
    id: "APR-PROC-002",
    procurementId: "PROC-2024-002",
    approver: "财务经理",
    level: 2,
    status: "已批准",
    approvedAt: "2024-01-27 16:30",
    comment: "成本可控，批准采买",
  },
];

export default function Procurement() {
  const [activeTab, setActiveTab] = useState("tasks");
  const [searchTerm, setSearchTerm] = useState("");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "已完成":
        return <Badge className="bg-success text-success-foreground">已完成</Badge>;
      case "采购中":
        return <Badge className="bg-accent text-accent-foreground">采购中</Badge>;
      case "待审批":
        return <Badge className="bg-warning text-warning-foreground">待审批</Badge>;
      default:
        return <Badge variant="destructive">已取消</Badge>;
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    return urgency === "紧急" ? (
      <Badge variant="destructive">紧急</Badge>
    ) : (
      <Badge variant="secondary">一般</Badge>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">临时采买</h1>
          <p className="page-description">常规库存不足时的临时采买申请与审批</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          新建采买申请
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">本月采买</p>
                <p className="text-2xl font-bold">23</p>
                <p className="text-xs text-muted-foreground mt-1">单</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">待审批</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">采购中</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <AlertCircle className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已完成</p>
                <p className="text-2xl font-bold">10</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="tasks">采买任务</TabsTrigger>
          <TabsTrigger value="approval">审批队列</TabsTrigger>
        </TabsList>

        <TabsContent value="tasks" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>采买任务列表</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索采买单..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>采买单号</TableHead>
                    <TableHead>关联订单</TableHead>
                    <TableHead>航线</TableHead>
                    <TableHead>数量</TableHead>
                    <TableHead>紧急度</TableHead>
                    <TableHead>申请人</TableHead>
                    <TableHead>截止日期</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {procurementTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell className="font-medium">{task.id}</TableCell>
                      <TableCell>{task.orderId}</TableCell>
                      <TableCell>{task.route}</TableCell>
                      <TableCell>{task.quantity} TEU</TableCell>
                      <TableCell>{getUrgencyBadge(task.urgency)}</TableCell>
                      <TableCell>{task.requestedBy}</TableCell>
                      <TableCell>{task.deadline}</TableCell>
                      <TableCell>{getStatusBadge(task.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">详情</Button>
                          {task.status === "待审批" && (
                            <Button size="sm" variant="outline">审批</Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approval" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>审批队列</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>审批编号</TableHead>
                    <TableHead>采买单号</TableHead>
                    <TableHead>审批人</TableHead>
                    <TableHead>审批级别</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>提交时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvalQueue.map((approval) => (
                    <TableRow key={approval.id}>
                      <TableCell className="font-medium">{approval.id}</TableCell>
                      <TableCell>{approval.procurementId}</TableCell>
                      <TableCell>{approval.approver}</TableCell>
                      <TableCell>L{approval.level}</TableCell>
                      <TableCell>
                        <Badge variant={approval.status === "已批准" ? "default" : "secondary"}>
                          {approval.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{approval.submittedAt}</TableCell>
                      <TableCell>
                        {approval.status === "待审批" ? (
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-success hover:bg-success/90">批准</Button>
                            <Button size="sm" variant="destructive">驳回</Button>
                          </div>
                        ) : (
                          <Button size="sm" variant="ghost">查看</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
