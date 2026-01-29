import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Package, DollarSign, Clock, AlertTriangle } from "lucide-react";

const orderTrendData = [
  { month: "1月", orders: 420, revenue: 1260000 },
  { month: "2月", orders: 380, revenue: 1140000 },
  { month: "3月", orders: 520, revenue: 1560000 },
  { month: "4月", orders: 480, revenue: 1440000 },
  { month: "5月", orders: 550, revenue: 1650000 },
  { month: "6月", orders: 610, revenue: 1830000 },
];

const productPerformance = [
  { name: "上海-洛杉矶", orders: 180, revenue: 540000 },
  { name: "宁波-香港", orders: 150, revenue: 270000 },
  { name: "深圳-新加坡", orders: 120, revenue: 360000 },
  { name: "青岛-汉堡", orders: 95, revenue: 380000 },
  { name: "天津-鹿特丹", orders: 65, revenue: 260000 },
];

const supplierPerformance = [
  { name: "东方海运", value: 35 },
  { name: "环球物流", value: 28 },
  { name: "快捷货运", value: 20 },
  { name: "其他", value: 17 },
];

const COLORS = ["hsl(var(--accent))", "hsl(var(--success))", "hsl(var(--warning))", "hsl(var(--muted-foreground))"];

export default function ReportInsights() {
  const [timeRange, setTimeRange] = useState("6m");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">运营洞察</h1>
          <p className="page-description">KPI大屏与趋势分析</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="时间范围" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1m">最近1月</SelectItem>
            <SelectItem value="3m">最近3月</SelectItem>
            <SelectItem value="6m">最近6月</SelectItem>
            <SelectItem value="1y">最近1年</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI 卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">总订单量</p>
                <p className="text-2xl font-bold">2,960</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-xs text-success">+12.5%</span>
                </div>
              </div>
              <Package className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">总营收</p>
                <p className="text-2xl font-bold">¥888万</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-xs text-success">+8.3%</span>
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">平均交付时效</p>
                <p className="text-2xl font-bold">18.5天</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="h-4 w-4 text-success" />
                  <span className="text-xs text-success">-1.2天</span>
                </div>
              </div>
              <Clock className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">异常率</p>
                <p className="text-2xl font-bold">2.3%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="h-4 w-4 text-success" />
                  <span className="text-xs text-success">-0.5%</span>
                </div>
              </div>
              <AlertTriangle className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 图表区域 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 订单趋势 */}
        <Card>
          <CardHeader>
            <CardTitle>订单与营收趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={orderTrendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="orders"
                  stroke="hsl(var(--accent))"
                  fill="hsl(var(--accent) / 0.2)"
                  name="订单量"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 产品表现 */}
        <Card>
          <CardHeader>
            <CardTitle>产品线表现</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs" />
                <YAxis dataKey="name" type="category" className="text-xs" width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Bar dataKey="orders" fill="hsl(var(--accent))" name="订单量" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 供应商占比 */}
        <Card>
          <CardHeader>
            <CardTitle>供应商订单占比</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={supplierPerformance}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {supplierPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 快速操作 */}
        <Card>
          <CardHeader>
            <CardTitle>快速导出</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              📊 导出订单分析报告
            </Button>
            <Button className="w-full justify-start" variant="outline">
              📈 导出营收趋势报告
            </Button>
            <Button className="w-full justify-start" variant="outline">
              🏢 导出供应商绩效报告
            </Button>
            <Button className="w-full justify-start" variant="outline">
              ⚠️ 导出异常分析报告
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
