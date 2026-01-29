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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, TrendingUp, FileUp, BarChart3, Calendar } from "lucide-react";

const forecastData = [
  {
    id: "FC-2024-001",
    period: "2024-02",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    route: "上海 → 洛杉矶",
    submitter: "销售团队A",
    forecast: 150,
    actual: null,
    accuracy: null,
    status: "已提交",
    submittedAt: "2024-01-25",
  },
  {
    id: "FC-2024-002",
    period: "2024-02",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    route: "宁波 → 香港",
    submitter: "销售团队B",
    forecast: 80,
    actual: null,
    accuracy: null,
    status: "已提交",
    submittedAt: "2024-01-26",
  },
  {
    id: "FC-2024-003",
    period: "2024-01",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    route: "上海 → 洛杉矶",
    submitter: "销售团队A",
    forecast: 120,
    actual: 115,
    accuracy: 95.8,
    status: "已完成",
    submittedAt: "2023-12-25",
  },
];

const summaryData = [
  { route: "上海 → 洛杉矶", totalForecast: 270, teamCount: 3 },
  { route: "宁波 → 香港", totalForecast: 180, teamCount: 2 },
  { route: "深圳 → 新加坡", totalForecast: 95, teamCount: 2 },
];

export default function Forecast() {
  const [searchTerm, setSearchTerm] = useState("");
  const [periodFilter, setPeriodFilter] = useState("2024-02");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">需求预测</h1>
          <p className="page-description">销售团队需求预测填报与汇总分析</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileUp className="mr-2 h-4 w-4" />
            导入预测
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            新建预测
          </Button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">本月预测总量</p>
                <p className="text-2xl font-bold">545</p>
                <p className="text-xs text-muted-foreground mt-1">TEU</p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已提交团队</p>
                <p className="text-2xl font-bold">5/7</p>
                <p className="text-xs text-muted-foreground mt-1">完成率 71%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">上月准确率</p>
                <p className="text-2xl font-bold">92.3%</p>
                <p className="text-xs text-muted-foreground mt-1">较上上月 +2.1%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">截止日期</p>
                <p className="text-2xl font-bold">3天</p>
                <p className="text-xs text-muted-foreground mt-1">2024-01-31</p>
              </div>
              <Calendar className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 预测列表 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>预测填报记录</CardTitle>
              <div className="flex gap-2">
                <Select value={periodFilter} onValueChange={setPeriodFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="周期" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024-02">2024年2月</SelectItem>
                    <SelectItem value="2024-01">2024年1月</SelectItem>
                    <SelectItem value="2023-12">2023年12月</SelectItem>
                  </SelectContent>
                </Select>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-48"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>编号</TableHead>
                  <TableHead>周期</TableHead>
                  <TableHead>航线</TableHead>
                  <TableHead>提交人</TableHead>
                  <TableHead>预测量</TableHead>
                  <TableHead>实际量</TableHead>
                  <TableHead>准确率</TableHead>
                  <TableHead>状态</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {forecastData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.id}</TableCell>
                    <TableCell>{item.period}</TableCell>
                    <TableCell>{item.route}</TableCell>
                    <TableCell>{item.submitter}</TableCell>
                    <TableCell>{item.forecast}</TableCell>
                    <TableCell>{item.actual ?? "-"}</TableCell>
                    <TableCell>
                      {item.accuracy ? (
                        <span className={item.accuracy >= 90 ? "text-success" : "text-warning"}>
                          {item.accuracy}%
                        </span>
                      ) : "-"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={item.status === "已完成" ? "default" : "secondary"}>
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* 汇总面板 */}
        <Card>
          <CardHeader>
            <CardTitle>预测汇总</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {summaryData.map((item, index) => (
              <div key={index} className="p-4 rounded-lg border bg-muted/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{item.route}</span>
                  <span className="text-xs text-muted-foreground">{item.teamCount}个团队</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{item.totalForecast}</span>
                  <span className="text-xs text-muted-foreground">TEU</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
