import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { GitMerge, Users, ShieldAlert, FileSearch, ArrowUpRight } from "lucide-react";

// Mock Process Data
const processData = [
  {
    id: "PROC-OPS-001",
    name: "Standard Sea Export",
    category: "Business Ops",
    version: "v2.1",
    status: "Active",
    avgTime: "4.5 Days",
  },
  {
    id: "PROC-MGMT-001",
    name: "Price Adjustment Approval",
    category: "Management",
    version: "v1.0",
    status: "Active",
    avgTime: "4 Hours",
  },
  {
    id: "PROC-CROSS-001",
    name: "Sales & OD Handover",
    category: "Cross-Dept",
    version: "v3.0",
    status: "Reviewing",
    avgTime: "1 Day",
  },
  {
    id: "PROC-EXC-001",
    name: "Customs Inspection Handling",
    category: "Exception",
    version: "v1.2",
    status: "Active",
    avgTime: "2 Days",
  },
];

export default function SupportAudit() {
  const [activeTab, setActiveTab] = useState("ops");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">审计审批</h1>
        <p className="text-muted-foreground">
          流程引擎中心，管理业务操作、管理审批及跨部门协同流程
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
         <Card className="bg-slate-50 border-slate-200">
             <CardHeader className="pb-2">
                 <CardTitle className="text-xs font-medium uppercase text-slate-500">Active Processes</CardTitle>
             </CardHeader>
             <CardContent>
                 <div className="text-2xl font-bold">24</div>
             </CardContent>
         </Card>
         <Card className="bg-orange-50 border-orange-200">
             <CardHeader className="pb-2">
                 <CardTitle className="text-xs font-medium uppercase text-orange-500">Pending Approvals</CardTitle>
             </CardHeader>
             <CardContent>
                 <div className="text-2xl font-bold text-orange-700">8</div>
             </CardContent>
         </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 max-w-[800px]">
          <TabsTrigger value="ops">业务操作流程</TabsTrigger>
          <TabsTrigger value="mgmt">业务管理流程</TabsTrigger>
          <TabsTrigger value="cross">跨部门协同</TabsTrigger>
          <TabsTrigger value="exception">异常处置流程</TabsTrigger>
        </TabsList>

        <div className="mt-6">
            <Card>
                <CardHeader className="border-b bg-muted/40 pb-3">
                    <div className="flex items-center justify-between">
                         <div>
                            <CardTitle className="text-lg">流程定义列表</CardTitle>
                            <CardDescription>当前生效的流程引擎配置</CardDescription>
                         </div>
                         <Button>
                            <GitMerge className="mr-2 h-4 w-4"/> 设计新流程
                         </Button>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>流程ID</TableHead>
                                <TableHead>流程名称</TableHead>
                                <TableHead>版本</TableHead>
                                <TableHead>平均耗时</TableHead>
                                <TableHead>状态</TableHead>
                                <TableHead className="text-right">操作</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {processData
                                .filter(p => {
                                    if(activeTab === 'ops') return p.category === 'Business Ops';
                                    if(activeTab === 'mgmt') return p.category === 'Management';
                                    if(activeTab === 'cross') return p.category === 'Cross-Dept';
                                    if(activeTab === 'exception') return p.category === 'Exception';
                                    return true;
                                })
                                .map(item => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-mono text-xs">{item.id}</TableCell>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            {activeTab === 'ops' && <FileSearch className="h-4 w-4 text-blue-500"/>}
                                            {activeTab === 'mgmt' && <Users className="h-4 w-4 text-purple-500"/>}
                                            {activeTab === 'cross' && <ArrowUpRight className="h-4 w-4 text-green-500"/>}
                                            {activeTab === 'exception' && <ShieldAlert className="h-4 w-4 text-red-500"/>}
                                            {item.name}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{item.version}</Badge>
                                    </TableCell>
                                    <TableCell>{item.avgTime}</TableCell>
                                    <TableCell>
                                         <Badge variant={item.status === 'Active' ? 'default' : 'secondary'} className={item.status === 'Active' ? 'bg-green-600' : ''}>
                                            {item.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">配置</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {processData.filter(p => {
                                    if(activeTab === 'ops') return p.category === 'Business Ops';
                                    if(activeTab === 'mgmt') return p.category === 'Management';
                                    if(activeTab === 'cross') return p.category === 'Cross-Dept';
                                    if(activeTab === 'exception') return p.category === 'Exception';
                                    return true;
                                }).length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">该分类下暂无流程定义</TableCell>
                                    </TableRow>
                                )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </Tabs>
    </div>
  );
}
