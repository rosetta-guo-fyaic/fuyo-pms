import { useState } from "react";
import { Search, Plus, MoreHorizontal, Eye, Edit, RefreshCw } from "lucide-react";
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
import { PoolKeyDialog } from "@/components/poolkeys/PoolKeyDialog";

import { 
  HAZ_TYPES, 
  POOL_KEY_TYPES 
} from "@/lib/constants";

interface PoolKey {
  id: string;
  poolKey: string;
  poolKeyType: "LCL_POOL" | "FCL_BATCH";
  region: string;
  mainLeg: string;
  loadForm: string;
  deliveryMode: string;
  hazType: string;
  supplier: string;
  cost: string;
  status: "active" | "inactive";
  effectiveDate: string;
}

const poolKeys: PoolKey[] = [
  {
    id: "1",
    poolKey: "PK-EU-SEA-LCL-WH-B2B-STD-GEN",
    poolKeyType: "LCL_POOL",
    region: "EU",
    mainLeg: "SEA",
    loadForm: "LCL",
    deliveryMode: "WH",
    hazType: "GEN",
    supplier: "COSCO直营",
    cost: "$2,800/CBM",
    status: "active",
    effectiveDate: "2024-01-15",
  },
  {
    id: "2",
    poolKey: "PK-EU-SEA-LCL-DOOR-B2B-STD-GEN",
    poolKeyType: "LCL_POOL",
    region: "EU",
    mainLeg: "SEA",
    loadForm: "LCL",
    deliveryMode: "DOOR",
    hazType: "GEN",
    supplier: "德迅物流",
    cost: "$3,200/CBM",
    status: "active",
    effectiveDate: "2024-01-15",
  },
  {
    id: "3",
    poolKey: "PK-FCL-COSCO-CNEAST-EUNORTH-2405W",
    poolKeyType: "FCL_BATCH",
    region: "EU",
    mainLeg: "SEA",
    loadForm: "FCL",
    deliveryMode: "PORT",
    hazType: "GEN",
    supplier: "中远海运",
    cost: "$4,500/20GP",
    status: "active",
    effectiveDate: "2024-05-01",
  },
  {
    id: "4",
    poolKey: "PK-NA-SEA-LCL-WH-B2B-STD-GEN",
    poolKeyType: "LCL_POOL",
    region: "NA",
    mainLeg: "SEA",
    loadForm: "LCL",
    deliveryMode: "WH",
    hazType: "GEN",
    supplier: "马士基代理",
    cost: "$3,500/CBM",
    status: "active",
    effectiveDate: "2024-01-20",
  },
  {
    id: "5",
    poolKey: "PK-EU-SEA-LCL-WH-B2B-STD-BAT",
    poolKeyType: "LCL_POOL",
    region: "EU",
    mainLeg: "SEA",
    loadForm: "LCL",
    deliveryMode: "WH",
    hazType: "BAT",
    supplier: "特种货代A",
    cost: "$4,200/CBM",
    status: "inactive",
    effectiveDate: "2024-01-10",
  },
];

const typeColors = {
  LCL_POOL: "bg-accent/10 text-accent border-accent/20",
  FCL_BATCH: "bg-chart-4/10 text-chart-4 border-chart-4/20",
};

const statusConfig = {
  active: {
    label: "活跃",
    className: "bg-success/10 text-success border-success/20",
  },
  inactive: {
    label: "停用",
    className: "bg-muted text-muted-foreground border-border",
  },
};

export default function PoolKeys() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create");

  const filteredPoolKeys = poolKeys.filter((pk) => {
    const matchesSearch =
      pk.poolKey.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pk.supplier.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType =
      typeFilter === "all" || pk.poolKeyType === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleCreate = () => {
    setDialogMode("create");
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">PoolKey管理</h1>
          <p className="page-description">
            管理组装池编码，包含LCL动态池和FCL固定批次
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          新建PoolKey
        </Button>
      </div>

      <PoolKeyDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
      />

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              总PoolKey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">86</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              LCL动态池
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">52</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              FCL批次
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-4">34</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              活跃供应商
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">28</div>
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
                  placeholder="搜索PoolKey或供应商..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="类型筛选" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  {POOL_KEY_TYPES.map((type) => (
                    <SelectItem key={type.code} value={type.code}>
                      {type.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PoolKeys Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">PoolKey</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>区域</TableHead>
                <TableHead>货物类型</TableHead>
                <TableHead>供应商</TableHead>
                <TableHead>成本</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPoolKeys.map((pk) => (
                <TableRow key={pk.id}>
                  <TableCell className="font-mono text-sm">
                    {pk.poolKey}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={typeColors[pk.poolKeyType]}
                    >
                      {POOL_KEY_TYPES.find(t => t.code === pk.poolKeyType)?.name || pk.poolKeyType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{pk.region}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {HAZ_TYPES.find(h => h.code === pk.hazType)?.name || pk.hazType}
                    </Badge>
                  </TableCell>
                  <TableCell>{pk.supplier}</TableCell>
                  <TableCell className="font-medium text-accent">
                    {pk.cost}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusConfig[pk.status].className}
                    >
                      {statusConfig[pk.status].label}
                    </Badge>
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
                          <Edit className="h-4 w-4" />
                          编辑
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <RefreshCw className="h-4 w-4" />
                          切换供应商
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
