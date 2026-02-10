import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, TrendingUp, BarChart3, ShoppingCart, AlertTriangle, CheckCircle, Package } from "lucide-react";
import { Progress } from "@/components/ui/progress";

// Mock Data for Forecast
const forecastData = [
  {
    id: "FC-2024-001",
    period: "2024-02",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    route: "上海 → 洛杉矶",
    submitter: "销售团队A",
    forecast: 150,
    unit: "TEU",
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
    unit: "CBM",
    status: "已提交",
    submittedAt: "2024-01-26",
  },
];

// Mock Data for Inventory Planning
const inventoryData = [
  {
    id: "INV-001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    route: "上海 → 洛杉矶",
    virtualCap: 200,
    sold: 145,
    locked: 20,
    remaining: 35,
    unit: "TEU",
    status: "Normal", // 正常
  },
  {
    id: "INV-002",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    route: "宁波 → 香港",
    virtualCap: 100,
    sold: 95,
    locked: 3,
    remaining: 2,
    unit: "CBM",
    status: "Critical", // 紧张
  },
];

// Mock Data for Ad-hoc Procurement
const procurementTasks = [
  {
    id: "PROC-2024-001",
    trigger: "Gap Triggered", // 缺口触发
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    gapAmount: 15, // 缺口数量
    unit: "CBM",
    urgency: "High",
    status: "Pending Approval",
    requestedAt: "2024-02-10 09:30",
    reason: "Forecast exceeded Virtual Cap",
  },
  {
    id: "PROC-2024-002",
    trigger: "Manual",
    productCode: "TR-SZX-SIN-AIR-EXP-DDU-S",
    gapAmount: 5,
    unit: "KG",
    urgency: "Medium",
    status: "Procuring",
    requestedAt: "2024-02-09 14:15",
    reason: "Special customer request",
  },
];

export default function ProductInventory() {
  const [activeTab, setActiveTab] = useState("forecast");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">库存管理</h1>
        <p className="text-muted-foreground">
          基于需求预测的库存计划与动态采买体系
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[600px]">
          <TabsTrigger value="forecast">需求预测</TabsTrigger>
          <TabsTrigger value="planning">库存计划</TabsTrigger>
          <TabsTrigger value="procurement">临时采买</TabsTrigger>
        </TabsList>

        {/* Demand Forecast Tab */}
        <TabsContent value="forecast" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-4 items-center">
              <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索产品或线路..." className="pl-8" />
              </div>
              <Badge variant="outline" className="h-9 px-3 flex items-center gap-1">
                <BarChart3 className="w-3 h-3" />
                本月预测总量: 230 TEU
              </Badge>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> 录入预测
            </Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>预测周期</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead>线路</TableHead>
                    <TableHead>提交团队</TableHead>
                    <TableHead>预测数量</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {forecastData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.period}</TableCell>
                      <TableCell className="font-medium">{item.productCode}</TableCell>
                      <TableCell>{item.route}</TableCell>
                      <TableCell>{item.submitter}</TableCell>
                      <TableCell className="font-bold">{item.forecast} <span className="text-xs font-normal text-muted-foreground">{item.unit}</span></TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">详情</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Inventory Planning Tab */}
        <TabsContent value="planning" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">库存水位监控 (Virtual Cap)</h3>
            <Button variant="outline">
              <Package className="mr-2 h-4 w-4" /> 调整 Cap
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inventoryData.map((item) => {
              const usedPercent = ((item.sold + item.locked) / item.virtualCap) * 100;
              return (
                <Card key={item.id}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-base">{item.route}</CardTitle>
                        <CardDescription className="text-xs font-mono mt-1">{item.productCode}</CardDescription>
                      </div>
                      <Badge variant={item.status === "Normal" ? "outline" : "destructive"}>
                        {item.status === "Normal" ? "库存充足" : "库存紧张"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Virtual Cap: {item.virtualCap} {item.unit}</span>
                        <span className="font-medium">{usedPercent.toFixed(1)}% Used</span>
                      </div>
                      <Progress value={usedPercent} className={usedPercent > 90 ? "bg-red-100 [&>div]:bg-red-500" : ""} />
                      <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                        <div className="bg-slate-50 p-2 rounded">
                          <div className="text-xs text-muted-foreground">已售 (Sold)</div>
                          <div className="font-bold text-slate-700">{item.sold}</div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded">
                          <div className="text-xs text-muted-foreground">锁单 (Locked)</div>
                          <div className="font-bold text-slate-700">{item.locked}</div>
                        </div>
                        <div className={`p-2 rounded ${item.remaining < 5 ? 'bg-red-50' : 'bg-green-50'}`}>
                          <div className="text-xs text-muted-foreground">剩余 (Remaining)</div>
                          <div className={`font-bold ${item.remaining < 5 ? 'text-red-600' : 'text-green-600'}`}>{item.remaining}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Ad-hoc Procurement Tab */}
        <TabsContent value="procurement" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
             <div className="space-y-1">
               <h3 className="text-lg font-medium">临时采买任务</h3>
               <p className="text-sm text-muted-foreground">库存缺口触发的动态采买动作</p>
             </div>
             <Button variant="default">
              <ShoppingCart className="mr-2 h-4 w-4" /> 发起采买
            </Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>触发类型</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead>缺口数量</TableHead>
                    <TableHead>紧急程度</TableHead>
                    <TableHead>原因</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {procurementTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        <Badge variant="outline" className={task.trigger === "Gap Triggered" ? "border-orange-200 text-orange-700 bg-orange-50" : ""}>
                          {task.trigger}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{task.productCode}</TableCell>
                      <TableCell className="font-bold text-red-600">
                        -{task.gapAmount} <span className="text-xs font-normal text-muted-foreground">{task.unit}</span>
                      </TableCell>
                      <TableCell>
                        {task.urgency === "High" ? (
                          <div className="flex items-center text-red-600 gap-1"><AlertTriangle className="w-3 h-3"/> 高</div>
                        ) : (
                          <div className="flex items-center text-yellow-600 gap-1"><TrendingUp className="w-3 h-3"/> 中</div>
                        )}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate" title={task.reason}>{task.reason}</TableCell>
                      <TableCell>{task.status}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">处理</Button>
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
