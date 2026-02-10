
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { ClipboardList, Plus, Bot, User, Clock, AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const initialTasks = [
  {
    id: "TSK-001",
    title: "审核报关单据",
    category: "customs",
    type: "system", // system pushed
    relatedId: "ORD-2024-1001",
    deadline: "今天 18:00",
    status: "pending",
    priority: "high",
  },
  {
    id: "TSK-002",
    title: "确认订舱信息",
    category: "logistics",
    type: "system",
    relatedId: "ORD-2024-1002",
    deadline: "明天 10:00",
    status: "in_progress",
    priority: "medium",
  },
  {
    id: "TSK-003",
    title: "制作箱单发票",
    category: "document",
    type: "manual", // user created
    relatedId: "ORD-2024-1005",
    deadline: "2024-02-01",
    status: "pending",
    priority: "medium",
  },
  {
    id: "TSK-004",
    title: "更新起飞/到港时间 (ATD/ATA)",
    category: "logistics",
    type: "manual",
    relatedId: "ORD-2024-1003",
    deadline: "2024-01-31",
    status: "pending",
    priority: "low",
  },
];

export function TaskBoard() {
  const [activeTab, setActiveTab] = useState("all");
  const [taskList, setTaskList] = useState(initialTasks);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    category: "",
    deadline: "",
    priority: "medium",
  });

  const filteredTasks = taskList.filter(task => {
    if (activeTab === "all") return true;
    return task.type === activeTab;
  });

  const handleCreateTask = () => {
    if (!newTask.title || !newTask.category) return;

    const task = {
      id: `TSK-${Math.floor(Math.random() * 10000)}`,
      title: newTask.title,
      category: newTask.category,
      type: "manual",
      relatedId: "-",
      deadline: newTask.deadline || "待定",
      status: "pending",
      priority: newTask.priority,
    };

    setTaskList([task, ...taskList]);
    setIsDialogOpen(false);
    setNewTask({ title: "", category: "", deadline: "", priority: "medium" });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "document":
        return <Badge variant="outline" className="text-[10px] px-1 h-4 bg-blue-50 text-blue-700 border-blue-200">单证任务</Badge>;
      case "customs":
        return <Badge variant="outline" className="text-[10px] px-1 h-4 bg-purple-50 text-purple-700 border-purple-200">关务任务</Badge>;
      case "logistics":
        return <Badge variant="outline" className="text-[10px] px-1 h-4 bg-orange-50 text-orange-700 border-orange-200">物流任务</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-accent" />
          我的任务
        </h2>
        <Button size="sm" className="h-8 gap-1" onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-3 w-3" />
          创建任务
        </Button>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>创建新任务</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">任务内容</Label>
              <Input
                id="title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="请输入任务内容"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">任务类型</Label>
              <Select
                value={newTask.category}
                onValueChange={(value) => setNewTask({ ...newTask, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择任务类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="document">单证任务</SelectItem>
                  <SelectItem value="customs">关务任务</SelectItem>
                  <SelectItem value="logistics">物流任务</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="deadline">截止时间</Label>
              <Input
                id="deadline"
                value={newTask.deadline}
                onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                placeholder="例如：明天 10:00"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="priority">优先级</Label>
              <Select
                value={newTask.priority}
                onValueChange={(value) => setNewTask({ ...newTask, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择优先级" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">高</SelectItem>
                  <SelectItem value="medium">中</SelectItem>
                  <SelectItem value="low">低</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>取消</Button>
            <Button onClick={handleCreateTask}>确认创建</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="p-3 pb-0 border-b">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-8">
              <TabsTrigger value="all" className="text-xs">全部</TabsTrigger>
              <TabsTrigger value="system" className="text-xs">系统推送</TabsTrigger>
              <TabsTrigger value="manual" className="text-xs">手动创建</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="p-0 flex-1 overflow-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="w-[45%] text-xs h-9">任务内容</TableHead>
                <TableHead className="text-xs h-9">类型</TableHead>
                <TableHead className="text-xs h-9 text-right">截止/状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow key={task.id} className="hover:bg-muted/50">
                  <TableCell className="py-2 align-top">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-medium text-sm leading-tight">{task.title}</span>
                      <div className="flex items-center gap-2">
                        {getCategoryBadge(task.category)}
                        {task.relatedId !== "-" && (
                          <span className="text-[10px] text-muted-foreground font-mono bg-muted px-1 rounded w-fit">
                            {task.relatedId}
                          </span>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-2 align-top">
                    <div className="flex items-center gap-1">
                      {task.type === "system" ? (
                        <Badge variant="secondary" className="h-5 px-1 gap-1 text-[10px] font-normal">
                          <Bot className="h-3 w-3" />
                          推送
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="h-5 px-1 gap-1 text-[10px] font-normal">
                          <User className="h-3 w-3" />
                          自建
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-2 text-right align-top">
                    <div className="flex flex-col items-end gap-1">
                      <div className={`flex items-center gap-1 text-[10px] ${getPriorityColor(task.priority)}`}>
                        <Clock className="h-3 w-3" />
                        {task.deadline}
                      </div>
                      <Badge 
                        variant={task.status === "in_progress" ? "default" : "secondary"}
                        className="text-[10px] h-4 px-1"
                      >
                        {task.status === "in_progress" ? "进行中" : "待处理"}
                      </Badge>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <div className="p-2 border-t bg-muted/10 text-center">
            <Button variant="ghost" size="sm" className="w-full h-6 text-xs text-muted-foreground hover:text-foreground">
                查看全部任务
            </Button>
        </div>
      </Card>
    </div>
  );
}
