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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Upload, CheckCircle, Clock, FileText } from "lucide-react";

const executionTasks = [
  {
    id: "EXE-2024-001",
    orderId: "ORD-2024-1001",
    currentNode: "报关",
    nodeStatus: "进行中",
    operator: "张三",
    startTime: "2024-01-28 10:00",
    deadline: "2024-01-28 18:00",
    progress: 60,
  },
  {
    id: "EXE-2024-002",
    orderId: "ORD-2024-1002",
    currentNode: "装箱",
    nodeStatus: "待操作",
    operator: "李四",
    startTime: "2024-01-28 14:00",
    deadline: "2024-01-29 10:00",
    progress: 0,
  },
  {
    id: "EXE-2024-003",
    orderId: "ORD-2024-1003",
    currentNode: "提单签发",
    nodeStatus: "已完成",
    operator: "王五",
    startTime: "2024-01-27 09:00",
    deadline: "2024-01-27 17:00",
    progress: 100,
  },
];

const requiredDocuments = [
  { name: "报关单", status: "已上传", uploadTime: "2024-01-28 10:30" },
  { name: "装箱单", status: "已上传", uploadTime: "2024-01-28 11:00" },
  { name: "商业发票", status: "待上传", uploadTime: null },
  { name: "提单", status: "待上传", uploadTime: null },
];

export default function Execution() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("tasks");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "已完成":
        return <Badge className="bg-success text-success-foreground">已完成</Badge>;
      case "进行中":
        return <Badge className="bg-accent text-accent-foreground">进行中</Badge>;
      default:
        return <Badge variant="secondary">待操作</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">我的任务</h1>
          <p className="page-description">SOP节点任务执行与文件管理</p>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">待处理任务</p>
                <p className="text-2xl font-bold">15</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">进行中</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Clock className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">今日完成</p>
                <p className="text-2xl font-bold">23</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">待上传文件</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="tasks">任务列表</TabsTrigger>
          <TabsTrigger value="documents">文件管理</TabsTrigger>
        </TabsList>

        <TabsContent value="tasks" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>执行任务</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索任务..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>任务编号</TableHead>
                    <TableHead>订单号</TableHead>
                    <TableHead>当前节点</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>负责人</TableHead>
                    <TableHead>进度</TableHead>
                    <TableHead>截止时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {executionTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell className="font-medium">{task.id}</TableCell>
                      <TableCell>{task.orderId}</TableCell>
                      <TableCell>{task.currentNode}</TableCell>
                      <TableCell>{getStatusBadge(task.nodeStatus)}</TableCell>
                      <TableCell>{task.operator}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full"
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">{task.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{task.deadline}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            操作
                          </Button>
                          <Button size="sm" variant="ghost">
                            详情
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>文件上传</CardTitle>
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  批量上传
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>文件名称</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>上传时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requiredDocuments.map((doc, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{doc.name}</TableCell>
                      <TableCell>
                        <Badge variant={doc.status === "已上传" ? "default" : "secondary"}>
                          {doc.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{doc.uploadTime || "-"}</TableCell>
                      <TableCell>
                        {doc.status === "已上传" ? (
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              查看
                            </Button>
                            <Button size="sm" variant="ghost">
                              重新上传
                            </Button>
                          </div>
                        ) : (
                          <Button size="sm">
                            <Upload className="mr-2 h-4 w-4" />
                            上传
                          </Button>
                        )}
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
