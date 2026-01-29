import { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Package,
  Users,
  DollarSign,
  Clock,
  AlertTriangle,
  CheckCircle,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

// Mock Data
const productPerformance = [
  { product: "德国海派标准", orders: 156, revenue: 85000, margin: 18.5, otd: 97.2 },
  { product: "美国海运整柜", orders: 89, revenue: 125000, margin: 15.2, otd: 95.8 },
  { product: "法国海派快速", orders: 78, revenue: 42000, margin: 22.1, otd: 98.5 },
  { product: "英国空运小包", orders: 234, revenue: 38000, margin: 12.8, otd: 99.1 },
  { product: "荷兰海运整柜", orders: 45, revenue: 68000, margin: 16.4, otd: 94.5 },
];

const poolKeyPerformance = [
  { poolKey: "PK-EU-SEA-LCL-DOOR", usage: 85, cost: 2800, capacity: 500, allocated: 425 },
  { poolKey: "PK-EU-SEA-LCL-WH", usage: 72, cost: 2600, capacity: 400, allocated: 288 },
  { poolKey: "PK-NA-SEA-FCL-PORT", usage: 68, cost: 4500, capacity: 200, allocated: 136 },
  { poolKey: "PK-EU-AIR-STD", usage: 92, cost: 8500, capacity: 100, allocated: 92 },
];

const supplierPerformance = [
  { supplier: "COSCO直营", otd: 98.5, errorRate: 0.5, claimRate: 0.2, orders: 320 },
  { supplier: "德迅物流", otd: 96.2, errorRate: 1.2, claimRate: 0.8, orders: 180 },
  { supplier: "马士基代理", otd: 97.8, errorRate: 0.8, claimRate: 0.3, orders: 145 },
  { supplier: "CMA备选", otd: 95.0, errorRate: 1.5, claimRate: 1.0, orders: 85 },
  { supplier: "特种货代A", otd: 93.5, errorRate: 2.1, claimRate: 1.5, orders: 42 },
];

const monthlyTrend = [
  { month: "8月", revenue: 380000, orders: 520, margin: 15.2 },
  { month: "9月", revenue: 420000, orders: 580, margin: 16.1 },
  { month: "10月", revenue: 450000, orders: 620, margin: 15.8 },
  { month: "11月", revenue: 520000, orders: 750, margin: 17.2 },
  { month: "12月", revenue: 580000, orders: 880, margin: 18.5 },
  { month: "1月", revenue: 620000, orders: 920, margin: 19.1 },
];

const productDistribution = [
  { name: "海运拼箱", value: 45, color: "hsl(var(--accent))" },
  { name: "海运整柜", value: 25, color: "hsl(var(--chart-2))" },
  { name: "空运", value: 20, color: "hsl(var(--chart-3))" },
  { name: "铁路", value: 10, color: "hsl(var(--chart-4))" },
];

const chartConfig: ChartConfig = {
  revenue: { label: "营收", color: "hsl(var(--accent))" },
  orders: { label: "订单", color: "hsl(var(--chart-2))" },
  margin: { label: "毛利率", color: "hsl(var(--success))" },
};

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("month");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">数据分析</h1>
          <p className="page-description">
            经营分析仪表盘 - 产品绩效、资源池绩效、供应商绩效一览
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">本周</SelectItem>
              <SelectItem value="month">本月</SelectItem>
              <SelectItem value="quarter">本季度</SelectItem>
              <SelectItem value="year">本年度</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            自定义
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              本月营收
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">¥620,000</div>
            <p className="text-xs flex items-center gap-1 text-success">
              <ArrowUpRight className="h-3 w-3" />
              +12.5% vs 上月
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Package className="h-4 w-4" />
              本月订单
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">920</div>
            <p className="text-xs flex items-center gap-1 text-success">
              <ArrowUpRight className="h-3 w-3" />
              +8.2% vs 上月
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              平均毛利率
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">19.1%</div>
            <p className="text-xs flex items-center gap-1 text-success">
              <ArrowUpRight className="h-3 w-3" />
              +2.3% vs 上月
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              OTD达成率
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">97.2%</div>
            <p className="text-xs flex items-center gap-1 text-success">
              <ArrowUpRight className="h-3 w-3" />
              +0.5% vs 上月
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              异常率
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">1.8%</div>
            <p className="text-xs flex items-center gap-1 text-success">
              <ArrowDownRight className="h-3 w-3" />
              -0.3% vs 上月
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">营收与订单趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis yAxisId="left" className="text-xs" />
                  <YAxis yAxisId="right" orientation="right" className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar yAxisId="left" dataKey="revenue" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} name="营收" />
                  <Line yAxisId="right" type="monotone" dataKey="orders" stroke="hsl(var(--chart-2))" strokeWidth={2} name="订单" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">产品类型分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={productDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {productDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {productDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-muted-foreground">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis Tabs */}
      <Tabs defaultValue="products">
        <TabsList>
          <TabsTrigger value="products">产品绩效</TabsTrigger>
          <TabsTrigger value="poolkeys">资源池绩效</TabsTrigger>
          <TabsTrigger value="suppliers">供应商绩效</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">产品绩效排名 (按营收)</CardTitle>
              <CardDescription>按 Product Code / 产品族分析毛利与销量</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>产品名称</TableHead>
                    <TableHead className="text-right">订单数</TableHead>
                    <TableHead className="text-right">营收</TableHead>
                    <TableHead className="text-right">毛利率</TableHead>
                    <TableHead className="text-right">OTD</TableHead>
                    <TableHead>状态</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productPerformance.map((item) => (
                    <TableRow key={item.product}>
                      <TableCell className="font-medium">{item.product}</TableCell>
                      <TableCell className="text-right">{item.orders}</TableCell>
                      <TableCell className="text-right font-medium">¥{item.revenue.toLocaleString()}</TableCell>
                      <TableCell className={cn(
                        "text-right font-medium",
                        item.margin >= 18 ? "text-success" : item.margin >= 15 ? "text-warning" : "text-destructive"
                      )}>
                        {item.margin}%
                      </TableCell>
                      <TableCell className={cn(
                        "text-right font-medium",
                        item.otd >= 97 ? "text-success" : item.otd >= 95 ? "text-warning" : "text-destructive"
                      )}>
                        {item.otd}%
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(
                          item.margin >= 18 && item.otd >= 97 ? "bg-success/10 text-success" : 
                          item.margin >= 15 && item.otd >= 95 ? "bg-warning/10 text-warning" : 
                          "bg-destructive/10 text-destructive"
                        )}>
                          {item.margin >= 18 && item.otd >= 97 ? "优秀" : 
                           item.margin >= 15 && item.otd >= 95 ? "良好" : "待改进"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="poolkeys" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">资源池绩效</CardTitle>
              <CardDescription>按 Pool Key 分析供给稳定性、使用率、锁量命中率</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pool Key</TableHead>
                    <TableHead>使用率</TableHead>
                    <TableHead className="text-right">成本</TableHead>
                    <TableHead className="text-right">总容量</TableHead>
                    <TableHead className="text-right">已分配</TableHead>
                    <TableHead>状态</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {poolKeyPerformance.map((item) => (
                    <TableRow key={item.poolKey}>
                      <TableCell className="font-mono text-sm">{item.poolKey}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={item.usage} className="w-20 h-2" />
                          <span className={cn(
                            "text-sm font-medium",
                            item.usage >= 90 ? "text-destructive" : 
                            item.usage >= 70 ? "text-warning" : "text-success"
                          )}>
                            {item.usage}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-accent font-medium">${item.cost}</TableCell>
                      <TableCell className="text-right">{item.capacity}</TableCell>
                      <TableCell className="text-right">{item.allocated}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(
                          item.usage >= 90 ? "bg-destructive/10 text-destructive" : 
                          item.usage >= 70 ? "bg-warning/10 text-warning" : 
                          "bg-success/10 text-success"
                        )}>
                          {item.usage >= 90 ? "紧张" : item.usage >= 70 ? "正常" : "充裕"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suppliers" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">供应商绩效排名</CardTitle>
              <CardDescription>按 Supplier 分析准点率、差错率、索赔额</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>供应商</TableHead>
                    <TableHead className="text-right">订单数</TableHead>
                    <TableHead className="text-right">OTD准点率</TableHead>
                    <TableHead className="text-right">差错率</TableHead>
                    <TableHead className="text-right">索赔率</TableHead>
                    <TableHead>评级</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {supplierPerformance.map((item) => (
                    <TableRow key={item.supplier}>
                      <TableCell className="font-medium">{item.supplier}</TableCell>
                      <TableCell className="text-right">{item.orders}</TableCell>
                      <TableCell className={cn(
                        "text-right font-medium",
                        item.otd >= 97 ? "text-success" : item.otd >= 95 ? "text-warning" : "text-destructive"
                      )}>
                        {item.otd}%
                      </TableCell>
                      <TableCell className={cn(
                        "text-right font-medium",
                        item.errorRate <= 1 ? "text-success" : item.errorRate <= 1.5 ? "text-warning" : "text-destructive"
                      )}>
                        {item.errorRate}%
                      </TableCell>
                      <TableCell className={cn(
                        "text-right font-medium",
                        item.claimRate <= 0.5 ? "text-success" : item.claimRate <= 1 ? "text-warning" : "text-destructive"
                      )}>
                        {item.claimRate}%
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(
                          item.otd >= 97 && item.errorRate <= 1 ? "bg-success/10 text-success" : 
                          item.otd >= 95 && item.errorRate <= 1.5 ? "bg-warning/10 text-warning" : 
                          "bg-destructive/10 text-destructive"
                        )}>
                          {item.otd >= 97 && item.errorRate <= 1 ? "A级" : 
                           item.otd >= 95 && item.errorRate <= 1.5 ? "B级" : "C级"}
                        </Badge>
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
