import { useState } from "react";
import { Search, Plus, MoreHorizontal, Eye, Edit, RotateCcw, CheckCircle } from "lucide-react";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SOP {
  id: string;
  sopId: string;
  version: string;
  name: string;
  status: "draft" | "pending" | "active" | "deprecated" | "rollback";
  applicableProducts: string[];
  nodeCount: number;
  otdThreshold: string;
  owner: string;
  effectiveDate: string;
  signoffs: {
    ops: boolean;
    cs: boolean;
    fin: boolean;
  };
}

const sops: SOP[] = [
  {
    id: "1",
    sopId: "SOP-EU-SEA-LCL-001",
    version: "V2.0",
    name: "欧洲海运拼箱标准流程",
    status: "active",
    applicableProducts: ["PC-CN-DE-SEA-LCL-*", "PC-CN-FR-SEA-LCL-*"],
    nodeCount: 9,
    otdThreshold: "99%",
    owner: "张经理",
    effectiveDate: "2024-01-15",
    signoffs: { ops: true, cs: true, fin: true },
  },
  {
    id: "2",
    sopId: "SOP-EU-SEA-FCL-001",
    version: "V1.5",
    name: "欧洲海运整柜标准流程",
    status: "active",
    applicableProducts: ["PC-CN-*-SEA-FCL-*"],
    nodeCount: 11,
    otdThreshold: "98%",
    owner: "李经理",
    effectiveDate: "2024-01-10",
    signoffs: { ops: true, cs: true, fin: true },
  },
  {
    id: "3",
    sopId: "SOP-NA-SEA-LCL-001",
    version: "V1.0",
    name: "北美海运拼箱标准流程",
    status: "pending",
    applicableProducts: ["PC-CN-US-SEA-LCL-*"],
    nodeCount: 9,
    otdThreshold: "97%",
    owner: "王经理",
    effectiveDate: "2024-02-01",
    signoffs: { ops: true, cs: false, fin: false },
  },
  {
    id: "4",
    sopId: "SOP-EU-SEA-LCL-001",
    version: "V2.1",
    name: "欧洲海运拼箱标准流程 (新版)",
    status: "draft",
    applicableProducts: ["PC-CN-DE-SEA-LCL-*"],
    nodeCount: 10,
    otdThreshold: "99.5%",
    owner: "张经理",
    effectiveDate: "2024-02-15",
    signoffs: { ops: false, cs: false, fin: false },
  },
  {
    id: "5",
    sopId: "SOP-EU-RAIL-FCL-001",
    version: "V1.0",
    name: "欧洲铁运整柜标准流程",
    status: "deprecated",
    applicableProducts: ["PC-CN-*-RAIL-FCL-*"],
    nodeCount: 8,
    otdThreshold: "95%",
    owner: "李经理",
    effectiveDate: "2023-06-01",
    signoffs: { ops: true, cs: true, fin: true },
  },
];

const statusConfig = {
  draft: {
    label: "草稿",
    className: "bg-muted text-muted-foreground border-border",
  },
  pending: {
    label: "待签核",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  active: {
    label: "生效中",
    className: "bg-success/10 text-success border-success/20",
  },
  deprecated: {
    label: "已废止",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  rollback: {
    label: "已回滚",
    className: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  },
};

// SOP 节点流程展示组件
const sopNodes = [
  { code: "OrderCreated", name: "订单创建", color: "bg-accent" },
  { code: "DocsReady", name: "文件就绪", color: "bg-warning" },
  { code: "BatteryPrecheckPass", name: "电池预检", color: "bg-chart-4" },
  { code: "WarehouseReceived", name: "仓库收货", color: "bg-success" },
  { code: "CutoffConfirmed", name: "截单确认", color: "bg-accent" },
  { code: "ETDConfirmed", name: "ETD确认", color: "bg-chart-4" },
  { code: "ArrivalConfirmed", name: "到货确认", color: "bg-accent" },
  { code: "CustomsReleased", name: "海关放行", color: "bg-success" },
  { code: "POD", name: "签收", color: "bg-success" },
];

function SOPNodeFlow() {
  return (
    <div className="flex items-center gap-1 overflow-x-auto py-2">
      {sopNodes.map((node, index) => (
        <div key={node.code} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium text-white",
                node.color
              )}
            >
              {index + 1}
            </div>
            <span className="mt-1 text-[10px] text-muted-foreground whitespace-nowrap">
              {node.name}
            </span>
          </div>
          {index < sopNodes.length - 1 && (
            <div className="mx-1 h-0.5 w-4 bg-border" />
          )}
        </div>
      ))}
    </div>
  );
}

export default function SOPManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredSOPs = sops.filter((sop) => {
    const matchesSearch =
      sop.sopId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sop.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || sop.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">SOP管理</h1>
          <p className="page-description">
            管理标准作业流程，支持版本控制、签核与回滚
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          新建SOP
        </Button>
      </div>

      {/* Node Flow Preview */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">V1标准9节点流程</CardTitle>
        </CardHeader>
        <CardContent>
          <SOPNodeFlow />
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              总SOP
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              生效中
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">18</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              待签核
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              草稿
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-muted-foreground">2</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              已废止
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">1</div>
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
                  placeholder="搜索SOP ID或名称..."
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
                  <SelectItem value="active">生效中</SelectItem>
                  <SelectItem value="pending">待签核</SelectItem>
                  <SelectItem value="draft">草稿</SelectItem>
                  <SelectItem value="deprecated">已废止</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SOP Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredSOPs.map((sop) => (
          <Card key={sop.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">{sop.name}</CardTitle>
                    <span className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                      {sop.version}
                    </span>
                  </div>
                  <p className="text-sm font-mono text-muted-foreground">
                    {sop.sopId}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold",
                    statusConfig[sop.status].className
                  )}
                >
                  {statusConfig[sop.status].label}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">节点数</span>
                  <p className="font-medium">{sop.nodeCount}个</p>
                </div>
                <div>
                  <span className="text-muted-foreground">OTD阈值</span>
                  <p className="font-medium text-success">{sop.otdThreshold}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">负责人</span>
                  <p className="font-medium">{sop.owner}</p>
                </div>
              </div>

              <div>
                <span className="text-sm text-muted-foreground">适用产品</span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {sop.applicableProducts.map((product) => (
                    <span 
                      key={product} 
                      className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-mono"
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-3">
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground">签核状态:</span>
                  <div className="flex items-center gap-2">
                    <span className={sop.signoffs.ops ? "text-success" : "text-muted-foreground"}>
                      运营 {sop.signoffs.ops ? "✓" : "○"}
                    </span>
                    <span className={sop.signoffs.cs ? "text-success" : "text-muted-foreground"}>
                      客服 {sop.signoffs.cs ? "✓" : "○"}
                    </span>
                    <span className={sop.signoffs.fin ? "text-success" : "text-muted-foreground"}>
                      财务 {sop.signoffs.fin ? "✓" : "○"}
                    </span>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      查看详情
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      编辑
                    </DropdownMenuItem>
                    {sop.status === "pending" && (
                      <DropdownMenuItem className="text-success">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        签核
                      </DropdownMenuItem>
                    )}
                    {sop.status === "active" && (
                      <DropdownMenuItem className="text-warning">
                        <RotateCcw className="mr-2 h-4 w-4" />
                        回滚
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
