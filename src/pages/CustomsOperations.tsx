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
import { Search, Upload, FileCheck, History, AlertCircle } from "lucide-react";

// Mock Data for Customs Declarations
const customsData = [
  {
    id: "CUS-2024-001",
    orderNo: "ORD-2024-001",
    type: "Export",
    port: "Shanghai",
    hscode: "8504403000",
    productName: "Power Adapter",
    status: "Cleared",
    declaredDate: "2024-02-10",
  },
  {
    id: "CUS-2024-002",
    orderNo: "ORD-2024-002",
    type: "Import",
    port: "Hamburg",
    hscode: "94036099",
    productName: "Wooden Furniture",
    status: "Pending Inspection",
    declaredDate: "2024-02-12",
  },
];

export default function CustomsOperations() {
  const [activeTab, setActiveTab] = useState("export");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">关务操作</h1>
        <p className="text-muted-foreground">
          出口报关与进口清关管理，集成HS编码智能校验
        </p>
      </div>

      <div className="flex gap-4 mb-6">
        <Card className="w-full md:w-1/3 bg-blue-50 border-blue-100">
           <CardContent className="p-4 flex items-center gap-4">
             <div className="bg-blue-100 p-2 rounded-full"><History className="text-blue-600 h-5 w-5"/></div>
             <div>
               <div className="text-sm text-blue-800 font-medium">历史编码匹配</div>
               <div className="text-xs text-blue-600">基于历史数据自动推荐HS Code</div>
             </div>
           </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList>
          <TabsTrigger value="export">出口报关</TabsTrigger>
          <TabsTrigger value="import">进口清关</TabsTrigger>
        </TabsList>

        <div className="mt-4 flex justify-between">
           <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索报关单号..." className="pl-8" />
            </div>
            <Button>
              <Upload className="mr-2 h-4 w-4" /> 上传报关单据
            </Button>
        </div>

        <TabsContent value="export" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>报关单号</TableHead>
                    <TableHead>订单号</TableHead>
                    <TableHead>口岸</TableHead>
                    <TableHead>申报品名</TableHead>
                    <TableHead>HS Code</TableHead>
                    <TableHead>申报日期</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customsData.filter(d => d.type === "Export").map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.orderNo}</TableCell>
                      <TableCell>{item.port}</TableCell>
                      <TableCell>{item.productName}</TableCell>
                      <TableCell className="font-mono">{item.hscode}</TableCell>
                      <TableCell>{item.declaredDate}</TableCell>
                      <TableCell>
                         <Badge variant={item.status === "Cleared" ? "outline" : "secondary"} className={item.status === "Cleared" ? "text-green-600 border-green-200 bg-green-50" : ""}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">查看</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                   {customsData.filter(d => d.type === "Export").length === 0 && (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">暂无出口报关记录</TableCell>
                      </TableRow>
                   )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="import" className="mt-4">
           <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>清关单号</TableHead>
                    <TableHead>订单号</TableHead>
                    <TableHead>口岸</TableHead>
                    <TableHead>申报品名</TableHead>
                    <TableHead>HS Code</TableHead>
                    <TableHead>申报日期</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customsData.filter(d => d.type === "Import").map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.orderNo}</TableCell>
                      <TableCell>{item.port}</TableCell>
                      <TableCell>{item.productName}</TableCell>
                      <TableCell className="font-mono">{item.hscode}</TableCell>
                      <TableCell>{item.declaredDate}</TableCell>
                      <TableCell>
                         <Badge variant="secondary">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">查看</Button>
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
