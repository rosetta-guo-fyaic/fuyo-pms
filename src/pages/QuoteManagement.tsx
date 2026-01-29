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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, FileText, Clock, CheckCircle, XCircle } from "lucide-react";

const quotes = [
  {
    id: "QUO-2024-001",
    customer: "客户A - 电子科技",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    route: "上海 → 洛杉矶",
    listPrice: 3800,
    quotedPrice: 3600,
    discount: 5.26,
    validDays: 7,
    status: "待审批",
    createdBy: "销售张三",
    createdAt: "2024-01-28",
    expiresAt: "2024-02-04",
  },
  {
    id: "QUO-2024-002",
    customer: "客户B - 贸易公司",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    route: "宁波 → 香港",
    listPrice: 1800,
    quotedPrice: 1700,
    discount: 5.56,
    validDays: 14,
    status: "已批准",
    createdBy: "销售李四",
    createdAt: "2024-01-25",
    expiresAt: "2024-02-08",
  },
  {
    id: "QUO-2024-003",
    customer: "客户C - 制造集团",
    productCode: "TR-SZX-SIN-AIR-EXP-DDU-S",
    route: "深圳 → 新加坡",
    listPrice: 5500,
    quotedPrice: 4800,
    discount: 12.73,
    validDays: 3,
    status: "已驳回",
    createdBy: "销售王五",
    createdAt: "2024-01-26",
    expiresAt: "2024-01-29",
    rejectReason: "折扣超出授权范围",
  },
];

const approvalHistory = [
  {
    id: "APR-001",
    quoteId: "QUO-2024-002",
    approver: "运营经理",
    action: "批准",
    comment: "符合标准折扣政策",
    timestamp: "2024-01-26 14:30",
  },
  {
    id: "APR-002",
    quoteId: "QUO-2024-003",
    approver: "财务总监",
    action: "驳回",
    comment: "折扣超出12%上限，需要更高层审批",
    timestamp: "2024-01-27 09:15",
  },
];

export default function QuoteManagement() {
  const [activeTab, setActiveTab] = useState("list");
  const [searchTerm, setSearchTerm] = useState("");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "已批准":
        return <Badge className="bg-success text-success-foreground">已批准</Badge>;
      case "已驳回":
        return <Badge variant="destructive">已驳回</Badge>;
      case "待审批":
        return <Badge className="bg-warning text-warning-foreground">待审批</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">报价管理</h1>
          <p className="page-description">客户报价创建与审批流程管理</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          创建报价
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">本月报价</p>
                <p className="text-2xl font-bold">45</p>
              </div>
              <FileText className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">待审批</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已批准</p>
                <p className="text-2xl font-bold">32</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">转化率</p>
                <p className="text-2xl font-bold">68%</p>
              </div>
              <FileText className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="list">报价列表</TabsTrigger>
          <TabsTrigger value="approval">审批流程</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>报价列表</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索报价..."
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
                    <TableHead>报价单号</TableHead>
                    <TableHead>客户</TableHead>
                    <TableHead>航线</TableHead>
                    <TableHead>刊例价</TableHead>
                    <TableHead>报价</TableHead>
                    <TableHead>折扣</TableHead>
                    <TableHead>有效期</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quotes.map((quote) => (
                    <TableRow key={quote.id}>
                      <TableCell className="font-medium">{quote.id}</TableCell>
                      <TableCell>{quote.customer}</TableCell>
                      <TableCell>{quote.route}</TableCell>
                      <TableCell>¥{quote.listPrice.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold">¥{quote.quotedPrice.toLocaleString()}</TableCell>
                      <TableCell className="text-destructive">-{quote.discount.toFixed(1)}%</TableCell>
                      <TableCell className="text-xs">{quote.expiresAt}</TableCell>
                      <TableCell>{getStatusBadge(quote.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">详情</Button>
                          {quote.status === "待审批" && (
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
              <CardTitle>审批历史</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>审批编号</TableHead>
                    <TableHead>报价单号</TableHead>
                    <TableHead>审批人</TableHead>
                    <TableHead>操作</TableHead>
                    <TableHead>备注</TableHead>
                    <TableHead>时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvalHistory.map((approval) => (
                    <TableRow key={approval.id}>
                      <TableCell className="font-medium">{approval.id}</TableCell>
                      <TableCell>{approval.quoteId}</TableCell>
                      <TableCell>{approval.approver}</TableCell>
                      <TableCell>
                        <Badge variant={approval.action === "批准" ? "default" : "destructive"}>
                          {approval.action}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{approval.comment}</TableCell>
                      <TableCell className="text-xs">{approval.timestamp}</TableCell>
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
