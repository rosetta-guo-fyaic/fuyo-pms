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
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// 订单趋势数据
const orderTrendData = [
  { date: "01/22", orders: 120, completed: 115 },
  { date: "01/23", orders: 145, completed: 138 },
  { date: "01/24", orders: 132, completed: 130 },
  { date: "01/25", orders: 168, completed: 160 },
  { date: "01/26", orders: 155, completed: 150 },
  { date: "01/27", orders: 178, completed: 172 },
  { date: "01/28", orders: 165, completed: 158 },
];

// 产品分布数据
const productDistribution = [
  { name: "海运拼箱", value: 45, color: "hsl(199, 89%, 48%)" },
  { name: "海运整柜", value: 30, color: "hsl(142, 71%, 45%)" },
  { name: "铁路运输", value: 15, color: "hsl(38, 92%, 50%)" },
  { name: "空运", value: 10, color: "hsl(262, 83%, 58%)" },
];

// 区域订单数据
const regionData = [
  { region: "欧洲", orders: 450 },
  { region: "北美", orders: 320 },
  { region: "东南亚", orders: 180 },
  { region: "中东", orders: 120 },
  { region: "非洲", orders: 80 },
];

export function OrderTrendChart({ className }: { className?: string }) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">订单趋势</CardTitle>
      </CardHeader>
      <CardContent className="p-2 h-[calc(100%-40px)]">
        <div className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={orderTrendData}>
              <defs>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis
                dataKey="date"
                stroke="hsl(220, 9%, 46%)"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="hsl(220, 9%, 46%)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 91%)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="orders"
                stroke="hsl(199, 89%, 48%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorOrders)"
                name="总订单"
              />
              <Area
                type="monotone"
                dataKey="completed"
                stroke="hsl(142, 71%, 45%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorCompleted)"
                name="已完成"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProductDistributionChart({ className }: { className?: string }) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">产品分布</CardTitle>
      </CardHeader>
      <CardContent className="p-2 h-[calc(100%-40px)] flex flex-col">
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={productDistribution}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                paddingAngle={4}
                dataKey="value"
              >
                {productDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 91%)",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-1 flex flex-wrap justify-center gap-2">
          {productDistribution.map((item) => (
            <div key={item.name} className="flex items-center gap-1">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[10px] text-muted-foreground">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function RegionOrderChart({ className }: { className?: string }) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">区域订单分布</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" horizontal={false} />
              <XAxis
                type="number"
                stroke="hsl(220, 9%, 46%)"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                dataKey="region"
                type="category"
                stroke="hsl(220, 9%, 46%)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                width={60}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 91%)",
                  borderRadius: "8px",
                }}
              />
              <Bar
                dataKey="orders"
                fill="hsl(199, 89%, 48%)"
                radius={[0, 4, 4, 0]}
                name="订单数"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
