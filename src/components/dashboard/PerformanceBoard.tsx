import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
} from "recharts";
import { TrendingUp, Award, Zap } from "lucide-react";

// Mock Data for Business Performance
const businessData = [
  { month: "1月", revenue: 4000, profit: 2400 },
  { month: "2月", revenue: 3000, profit: 1398 },
  { month: "3月", revenue: 2000, profit: 9800 },
  { month: "4月", revenue: 2780, profit: 3908 },
  { month: "5月", revenue: 1890, profit: 4800 },
  { month: "6月", revenue: 2390, profit: 3800 },
  { month: "7月", revenue: 3490, profit: 4300 },
];

// Mock Data for Personal Performance
const personalData = [
  { metric: "任务完成", value: 98, full: 100 },
  { metric: "代码质量", value: 92, full: 100 },
  { metric: "文档规范", value: 88, full: 100 },
  { metric: "协作响应", value: 95, full: 100 },
];

export function PerformanceBoard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Business Performance */}
      <Card className="border-l-4 border-l-orange-500 shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-500" />
              业务绩效 (Business Performance)
            </CardTitle>
            <Badge variant="outline" className="text-orange-600 bg-orange-50 border-orange-200">
              Q1 达标率 105%
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">总营收 (Revenue)</p>
              <p className="text-2xl font-bold text-orange-600">¥1,280w</p>
              <p className="text-xs text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" /> +12.5%
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">毛利率 (Margin)</p>
              <p className="text-2xl font-bold">24.8%</p>
              <p className="text-xs text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" /> +2.1%
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">新客增长 (Growth)</p>
              <p className="text-2xl font-bold">356</p>
              <p className="text-xs text-red-500 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 rotate-180" /> -1.2%
              </p>
            </div>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={businessData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} tick={{fill: '#888'}} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{fill: '#888'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#f97316" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                  strokeWidth={2}
                  name="营收"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Personal Performance */}
      <Card className="border-l-4 border-l-yellow-500 shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-yellow-500" />
              个人绩效 (Personal Performance)
            </CardTitle>
            <Badge variant="outline" className="text-yellow-700 bg-yellow-50 border-yellow-200">
              绩效等级: A+
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">综合得分 (Score)</p>
              <p className="text-2xl font-bold text-yellow-600">94.5</p>
              <div className="flex items-center gap-1">
                <Zap className="h-3 w-3 text-yellow-500" fill="currentColor" />
                <span className="text-xs text-muted-foreground">前 5%</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">任务完成 (Tasks)</p>
              <p className="text-2xl font-bold">128</p>
              <p className="text-xs text-muted-foreground">本月累计</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">工时投入 (Hours)</p>
              <p className="text-2xl font-bold">176</p>
              <p className="text-xs text-muted-foreground">饱和度 98%</p>
            </div>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={personalData} layout="vertical" margin={{ left: 0, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis 
                  dataKey="metric" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  fontSize={12} 
                  tick={{fill: '#666'}} 
                  width={60}
                />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="value" 
                  fill="#eab308" 
                  radius={[0, 4, 4, 0]} 
                  barSize={20}
                  background={{ fill: '#fefce8' }}
                  name="得分"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
