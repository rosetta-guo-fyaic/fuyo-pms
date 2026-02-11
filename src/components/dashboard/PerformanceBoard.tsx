import { useState } from "react";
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { TrendingUp, Award, Target } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock Data for Business Performance (Product Operation)
const businessData = [
  { month: "1月", revenue: 1250, gp: 180, volume: 420 },
  { month: "2月", revenue: 980, gp: 140, volume: 310 },
  { month: "3月", revenue: 1560, gp: 240, volume: 550 },
  { month: "4月", revenue: 1420, gp: 210, volume: 480 },
  { month: "5月", revenue: 1890, gp: 320, volume: 680 },
  { month: "6月", revenue: 2150, gp: 380, volume: 750 },
  { month: "7月", revenue: 2480, gp: 450, volume: 890 },
];

// Mock Data for Personal Performance (Radar Chart)
const personalRadarData = [
  { subject: '方案设计', A: 120, fullMark: 150 },
  { subject: '成本把控', A: 98, fullMark: 150 },
  { subject: '渠道管理', A: 86, fullMark: 150 },
  { subject: '交付品控', A: 99, fullMark: 150 },
  { subject: '市场洞察', A: 85, fullMark: 150 },
  { subject: '产品迭代', A: 75, fullMark: 150 },
];

export function PerformanceBoard() {
  const [view, setView] = useState<"business" | "personal">("business");

  return (
    <Card className={`shadow-sm border-l-4 ${view === 'business' ? 'border-l-orange-500' : 'border-l-blue-500'}`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            {view === 'business' ? (
              <>
                <TrendingUp className="h-5 w-5 text-orange-500" />
                产品经营绩效 (Product Operation)
              </>
            ) : (
              <>
                <Award className="h-5 w-5 text-blue-500" />
                个人核心指标 (Personal KPI)
              </>
            )}
          </CardTitle>
          <div className="flex items-center gap-4">
            {view === 'business' ? (
              <Badge variant="outline" className="text-orange-600 bg-orange-50 border-orange-200">
                字段待定
              </Badge>
            ) : (
              <Badge variant="outline" className="text-blue-700 bg-blue-50 border-blue-200">
                产品经理
              </Badge>
            )}
            <Tabs value={view} onValueChange={(v) => setView(v as "business" | "personal")} className="w-[200px]">
              <TabsList className="grid w-full grid-cols-2 h-8">
                <TabsTrigger value="business" className="text-xs">业务</TabsTrigger>
                <TabsTrigger value="personal" className="text-xs">个人</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {view === 'business' ? (
          <>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">总毛利</p>
                <p className="text-2xl font-bold text-orange-600">¥192w</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" /> +18.5%
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">单箱毛利</p>
                <p className="text-2xl font-bold">¥685</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" /> +5.2%
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">货量增长</p>
                <p className="text-2xl font-bold">4,080</p>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" /> +12.2%
                </p>
              </div>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={businessData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorGp" x1="0" y1="0" x2="0" y2="1">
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
                    dataKey="gp" 
                    stroke="#f97316" 
                    fillOpacity={1} 
                    fill="url(#colorGp)" 
                    strokeWidth={2}
                    name="毛利 (万)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">新品上线</p>
                <p className="text-2xl font-bold text-blue-600">3</p>
                <div className="flex items-center gap-1">
                  <Target className="h-3 w-3 text-blue-500" />
                  <span className="text-xs text-muted-foreground">本季目标: 2</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">负毛利订单</p>
                <p className="text-2xl font-bold">0%</p>
                <p className="text-xs text-muted-foreground">成本风控达标</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">SOP执行率</p>
                <p className="text-2xl font-bold">99.8%</p>
                <p className="text-xs text-muted-foreground">交付质量优</p>
              </div>
            </div>
            <div className="h-[200px] w-full flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={personalRadarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar
                    name="个人能力"
                    dataKey="A"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.4}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
