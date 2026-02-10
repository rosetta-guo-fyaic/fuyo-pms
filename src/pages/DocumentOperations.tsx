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
import { Search, FileText, CheckSquare, Printer, Settings } from "lucide-react";

// Mock Data for Documents
const documentsData = [
  {
    id: "DOC-2024-001",
    orderNo: "ORD-2024-001",
    type: "Bill of Lading",
    status: "Draft",
    template: "Standard Sea Bill",
    updatedAt: "2024-02-14 10:00",
  },
  {
    id: "DOC-2024-002",
    orderNo: "ORD-2024-001",
    type: "Packing List",
    status: "Verified",
    template: "PL Template V2",
    updatedAt: "2024-02-13 16:30",
  },
  {
    id: "DOC-2024-003",
    orderNo: "ORD-2024-002",
    type: "Commercial Invoice",
    status: "Pending Review",
    template: "Invoice - USD",
    updatedAt: "2024-02-14 09:15",
  },
];

export default function DocumentOperations() {
  const [activeTab, setActiveTab] = useState("verification");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">单证操作</h1>
        <p className="text-muted-foreground">
          提单、装箱单等各类单证的制作与核对，支持多模板配置
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="verification">单证核对</TabsTrigger>
          <TabsTrigger value="templates">模板配置</TabsTrigger>
        </TabsList>

        <TabsContent value="verification" className="space-y-4 mt-6">
           <div className="flex items-center justify-between">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索单证..." className="pl-8" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Printer className="mr-2 h-4 w-4" /> 批量打印
              </Button>
              <Button>
                <FileText className="mr-2 h-4 w-4" /> 制作新单证
              </Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>单证编号</TableHead>
                    <TableHead>关联订单</TableHead>
                    <TableHead>单证类型</TableHead>
                    <TableHead>使用模板</TableHead>
                    <TableHead>更新时间</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documentsData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.orderNo}</TableCell>
                      <TableCell>{item.type}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{item.template}</TableCell>
                      <TableCell>{item.updatedAt}</TableCell>
                      <TableCell>
                         <Badge variant={item.status === "Verified" ? "default" : "secondary"} className={item.status === "Verified" ? "bg-green-600 hover:bg-green-700" : ""}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                            <CheckSquare className="w-4 h-4 mr-1"/> 核对
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-dashed border-2 flex items-center justify-center h-[200px] cursor-pointer hover:bg-slate-50">
                    <div className="flex flex-col items-center text-muted-foreground">
                        <Settings className="w-8 h-8 mb-2"/>
                        <span>新增单证模板</span>
                    </div>
                </Card>
                 <Card className="h-[200px] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-slate-900/10 transition-colors"/>
                    <CardHeader>
                        <CardTitle>Standard Sea Bill</CardTitle>
                        <CardDescription>适用于海运出口的标准提单格式</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Badge variant="outline">PDF</Badge> <Badge variant="outline">Word</Badge>
                    </CardContent>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Button size="sm" variant="secondary">编辑配置</Button>
                    </div>
                </Card>
                 <Card className="h-[200px] relative overflow-hidden group">
                     <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-slate-900/10 transition-colors"/>
                    <CardHeader>
                        <CardTitle>Invoice - USD</CardTitle>
                        <CardDescription>美元结算商业发票模板</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Badge variant="outline">Excel</Badge>
                    </CardContent>
                     <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Button size="sm" variant="secondary">编辑配置</Button>
                    </div>
                </Card>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
