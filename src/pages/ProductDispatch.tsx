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
import { Search, Plus, Filter, ArrowRight, Layers, Users, RefreshCw } from "lucide-react";

// Mock Data for Dispatch Pool
const dispatchPool = [
  {
    id: "DSP-001",
    orderNo: "ORD-2024-001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    poolType: "Sea-FCL",
    origin: "Shanghai",
    destination: "Los Angeles",
    readyDate: "2024-02-15",
    status: "Pending Allocation",
    priority: "High",
  },
  {
    id: "DSP-002",
    orderNo: "ORD-2024-002",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    poolType: "Sea-LCL",
    origin: "Ningbo",
    destination: "Hong Kong",
    readyDate: "2024-02-16",
    status: "Partially Allocated",
    priority: "Normal",
  },
];

// Mock Data for Consolidated Containers
const containers = [
  {
    id: "CNT-2024-001",
    containerNo: "MSKU1234567",
    type: "40HQ",
    vessel: "COSCO SHIPPING TAURUS",
    voyage: "028W",
    loadStatus: "85%", // 拼装率
    orders: 12,
    status: "Loading",
  },
  {
    id: "CNT-2024-002",
    containerNo: "TGHU9876543",
    type: "20GP",
    vessel: "MAERSK EINDHOVEN",
    voyage: "112E",
    loadStatus: "45%",
    orders: 5,
    status: "Open",
  },
];

export default function ProductDispatch() {
  const [activeTab, setActiveTab] = useState("pool");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">产品调度</h1>
        <p className="text-muted-foreground">
          产品视角的调度工作台：实现产品归池、分派及智能拼装配载
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="pool">调度工作台</TabsTrigger>
          <TabsTrigger value="consolidation">拼装配载</TabsTrigger>
        </TabsList>

        {/* Dispatch Pool Tab */}
        <TabsContent value="pool" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
               <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索订单或产品..." className="pl-8" />
              </div>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" /> 筛选池类型
              </Button>
            </div>
            <Button>
              <RefreshCw className="mr-2 h-4 w-4" /> 自动分派资源
            </Button>
          </div>

          <Card>
            <CardHeader>
               <CardTitle>待调度资源池</CardTitle>
               <CardDescription>展示所有待分配资源的产品订单，支持批量分派至下游节点</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>任务ID</TableHead>
                    <TableHead>关联订单</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead>所属资源池</TableHead>
                    <TableHead>路线</TableHead>
                    <TableHead>就绪时间</TableHead>
                    <TableHead>优先级</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dispatchPool.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.orderNo}</TableCell>
                      <TableCell className="text-xs font-mono">{item.productCode}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.poolType}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{item.origin} <ArrowRight className="inline w-3 h-3"/> {item.destination}</TableCell>
                      <TableCell>{item.readyDate}</TableCell>
                      <TableCell>
                        <Badge variant={item.priority === "High" ? "destructive" : "secondary"}>
                          {item.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                         <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">分派</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Consolidation Tab */}
        <TabsContent value="consolidation" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">智能拼装工作台</h3>
            <Button>
              <Layers className="mr-2 h-4 w-4" /> 创建新容器
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {containers.map((cnt) => (
               <Card key={cnt.id}>
                 <CardHeader className="pb-2">
                   <div className="flex justify-between items-start">
                     <div>
                       <CardTitle className="text-base">{cnt.containerNo}</CardTitle>
                       <CardDescription>{cnt.type} | {cnt.vessel} / {cnt.voyage}</CardDescription>
                     </div>
                     <Badge variant={cnt.status === "Open" ? "default" : "secondary"}>
                       {cnt.status}
                     </Badge>
                   </div>
                 </CardHeader>
                 <CardContent>
                   <div className="space-y-4">
                     <div className="flex justify-between text-sm">
                       <span className="text-muted-foreground">Load Status: {cnt.loadStatus}</span>
                       <span className="font-medium">{cnt.orders} Orders Included</span>
                     </div>
                     {/* Visual representation of load could go here */}
                     <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: cnt.loadStatus }}></div>
                     </div>
                     <div className="flex justify-end gap-2 pt-2">
                       <Button variant="outline" size="sm">查看装箱单</Button>
                       <Button variant="default" size="sm">智能配载</Button>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
