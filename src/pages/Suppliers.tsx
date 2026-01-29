import { useState } from "react";
import { Search, Plus, MoreHorizontal, Eye, Star, TrendingUp, TrendingDown } from "lucide-react";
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
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface Supplier {
  id: string;
  name: string;
  category: string;
  region: string;
  poolKeyCount: number;
  orderCount: number;
  otdRate: number;
  qualityScore: number;
  costScore: number;
  overallScore: number;
  trend: "up" | "down" | "stable";
  status: "active" | "inactive" | "pending";
  paymentTerm: string;
  apiReady: boolean;
}

const suppliers: Supplier[] = [
  {
    id: "1",
    name: "中远海运 (COSCO)",
    category: "船公司直营",
    region: "全球",
    poolKeyCount: 12,
    orderCount: 456,
    otdRate: 99.2,
    qualityScore: 95,
    costScore: 88,
    overallScore: 92,
    trend: "up",
    status: "active",
    paymentTerm: "NET30",
    apiReady: true,
  },
  {
    id: "2",
    name: "德迅物流 (DHL)",
    category: "国际货代",
    region: "欧洲",
    poolKeyCount: 8,
    orderCount: 289,
    otdRate: 98.5,
    qualityScore: 92,
    costScore: 75,
    overallScore: 85,
    trend: "stable",
    status: "active",
    paymentTerm: "NET15",
    apiReady: true,
  },
  {
    id: "3",
    name: "马士基航运 (Maersk)",
    category: "船公司直营",
    region: "全球",
    poolKeyCount: 15,
    orderCount: 523,
    otdRate: 97.8,
    qualityScore: 90,
    costScore: 82,
    overallScore: 87,
    trend: "up",
    status: "active",
    paymentTerm: "NET30",
    apiReady: true,
  },
  {
    id: "4",
    name: "欧洲快线物流",
    category: "区域货代",
    region: "欧洲",
    poolKeyCount: 5,
    orderCount: 156,
    otdRate: 96.2,
    qualityScore: 85,
    costScore: 92,
    overallScore: 88,
    trend: "down",
    status: "active",
    paymentTerm: "NET30",
    apiReady: false,
  },
  {
    id: "5",
    name: "美西物流服务",
    category: "区域货代",
    region: "北美",
    poolKeyCount: 6,
    orderCount: 198,
    otdRate: 95.5,
    qualityScore: 82,
    costScore: 90,
    overallScore: 85,
    trend: "stable",
    status: "active",
    paymentTerm: "NET15",
    apiReady: false,
  },
  {
    id: "6",
    name: "特种货运A",
    category: "特种货代",
    region: "欧洲",
    poolKeyCount: 3,
    orderCount: 45,
    otdRate: 94.0,
    qualityScore: 88,
    costScore: 70,
    overallScore: 80,
    trend: "down",
    status: "inactive",
    paymentTerm: "NET45",
    apiReady: false,
  },
];

const categoryColors: Record<string, string> = {
  "船公司直营": "bg-accent/10 text-accent border-accent/20",
  "国际货代": "bg-chart-4/10 text-chart-4 border-chart-4/20",
  "区域货代": "bg-warning/10 text-warning border-warning/20",
  "特种货代": "bg-success/10 text-success border-success/20",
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
  pending: {
    label: "待审核",
    className: "bg-warning/10 text-warning border-warning/20",
  },
};

function ScoreBar({ score, label }: { score: number; label: string }) {
  const getColor = (s: number) => {
    if (s >= 90) return "bg-success";
    if (s >= 80) return "bg-accent";
    if (s >= 70) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{score}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", getColor(score))}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

export default function Suppliers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch = supplier.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || supplier.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">供应商管理</h1>
          <p className="page-description">
            管理供应商信息、绩效评估和协同合作
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          新增供应商
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              总供应商
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              活跃供应商
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">24</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              平均OTD
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">97.2%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              API接入
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-4">12</div>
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
                  placeholder="搜索供应商名称..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="类别筛选" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类别</SelectItem>
                  <SelectItem value="船公司直营">船公司直营</SelectItem>
                  <SelectItem value="国际货代">国际货代</SelectItem>
                  <SelectItem value="区域货代">区域货代</SelectItem>
                  <SelectItem value="特种货代">特种货代</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Supplier Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">{supplier.name}</CardTitle>
                    {supplier.apiReady && (
                      <Badge variant="secondary" className="text-xs">
                        API
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={categoryColors[supplier.category]}
                    >
                      {supplier.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {supplier.region}
                    </span>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={statusConfig[supplier.status].className}
                >
                  {statusConfig[supplier.status].label}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Overall Score */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-warning fill-warning" />
                  <span className="text-2xl font-bold">{supplier.overallScore}</span>
                  <span className="text-sm text-muted-foreground">综合评分</span>
                </div>
                <div className="flex items-center gap-1">
                  {supplier.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-success" />
                  ) : supplier.trend === "down" ? (
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  ) : null}
                </div>
              </div>

              {/* Score Bars */}
              <div className="space-y-2">
                <ScoreBar score={supplier.qualityScore} label="质量评分" />
                <ScoreBar score={supplier.costScore} label="成本竞争力" />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 text-center border-t pt-3">
                <div>
                  <p className="text-lg font-semibold">{supplier.otdRate}%</p>
                  <p className="text-xs text-muted-foreground">OTD</p>
                </div>
                <div>
                  <p className="text-lg font-semibold">{supplier.poolKeyCount}</p>
                  <p className="text-xs text-muted-foreground">PoolKey</p>
                </div>
                <div>
                  <p className="text-lg font-semibold">{supplier.orderCount}</p>
                  <p className="text-xs text-muted-foreground">订单数</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between border-t pt-3">
                <span className="text-xs text-muted-foreground">
                  账期: {supplier.paymentTerm}
                </span>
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
                      绩效报告
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      合同管理
                    </DropdownMenuItem>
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
