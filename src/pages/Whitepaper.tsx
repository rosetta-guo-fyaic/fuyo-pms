import { useState } from "react";
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  History, 
  FileText, 
  Lock, 
  Unlock,
  Copy,
  Archive,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Whitepaper {
  id: string;
  code: string;
  name: string;
  version: string;
  status: "draft" | "active" | "deprecated" | "frozen";
  owner: string;
  ownerDept: string;
  linkedProducts: number;
  lastUpdated: string;
  description: string;
  versions: {
    version: string;
    status: string;
    date: string;
    author: string;
    changes: string;
  }[];
}

const whitepapers: Whitepaper[] = [
  {
    id: "1",
    code: "WP-EU-SEA-LCL-DDP",
    name: "欧洲海运拼箱双清包税产品白皮书",
    version: "V2.0",
    status: "active",
    owner: "张经理",
    ownerDept: "B2B产品中心",
    linkedProducts: 8,
    lastUpdated: "2024-01-15",
    description: "定义欧洲海运拼箱双清包税产品的服务边界、SLA、组装规则和定价逻辑",
    versions: [
      { version: "V2.0", status: "active", date: "2024-01-15", author: "张经理", changes: "优化时效承诺，更新赔付规则" },
      { version: "V1.5", status: "deprecated", date: "2023-12-01", author: "张经理", changes: "新增带电货物服务" },
      { version: "V1.0", status: "deprecated", date: "2023-06-01", author: "李经理", changes: "初始版本" },
    ],
  },
  {
    id: "2",
    code: "WP-NA-SEA-FCL-DDU",
    name: "北美海运整柜DDU产品白皮书",
    version: "V1.2",
    status: "active",
    owner: "李经理",
    ownerDept: "B2B产品中心",
    linkedProducts: 5,
    lastUpdated: "2024-01-10",
    description: "定义北美海运整柜DDU产品的服务边界和操作标准",
    versions: [
      { version: "V1.2", status: "active", date: "2024-01-10", author: "李经理", changes: "更新美西港口覆盖范围" },
      { version: "V1.0", status: "deprecated", date: "2023-08-01", author: "李经理", changes: "初始版本" },
    ],
  },
  {
    id: "3",
    code: "WP-EU-RAIL-FCL-DDP",
    name: "欧洲铁运整柜产品白皮书",
    version: "V1.0",
    status: "draft",
    owner: "王经理",
    ownerDept: "B2B产品中心",
    linkedProducts: 0,
    lastUpdated: "2024-01-25",
    description: "欧洲中欧班列整柜产品定义（草稿中）",
    versions: [
      { version: "V1.0", status: "draft", date: "2024-01-25", author: "王经理", changes: "初始草稿" },
    ],
  },
  {
    id: "4",
    code: "WP-EU-AIR-STD",
    name: "欧洲空运标准产品白皮书",
    version: "V2.1",
    status: "frozen",
    owner: "赵经理",
    ownerDept: "B2C产品中心",
    linkedProducts: 12,
    lastUpdated: "2024-01-05",
    description: "欧洲空运标准服务产品定义（已冻结，不可修改）",
    versions: [
      { version: "V2.1", status: "frozen", date: "2024-01-05", author: "赵经理", changes: "冻结版本" },
    ],
  },
];

const statusConfig = {
  draft: { label: "草稿", className: "bg-muted text-muted-foreground" },
  active: { label: "生效中", className: "bg-success/10 text-success" },
  deprecated: { label: "已废止", className: "bg-destructive/10 text-destructive" },
  frozen: { label: "已冻结", className: "bg-warning/10 text-warning" },
};

export default function Whitepaper() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedWhitepaper, setSelectedWhitepaper] = useState<Whitepaper | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const filteredWhitepapers = whitepapers.filter((wp) => {
    const matchesSearch =
      wp.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wp.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || wp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewDetail = (wp: Whitepaper) => {
    setSelectedWhitepaper(wp);
    setDetailDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">产品白皮书</h1>
          <p className="page-description">
            产品白皮书是系统的"宪法"，定义产品的服务边界、组装规则、SLA和定价逻辑
          </p>
        </div>
        <Button className="gap-2" onClick={() => setCreateDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          新建白皮书
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">总白皮书</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">生效中</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">18</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">草稿</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-muted-foreground">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">已冻结</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">2</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索白皮书编码或名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="状态筛选" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="active">生效中</SelectItem>
                <SelectItem value="draft">草稿</SelectItem>
                <SelectItem value="frozen">已冻结</SelectItem>
                <SelectItem value="deprecated">已废止</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Whitepaper Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredWhitepapers.map((wp) => (
          <Card key={wp.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleViewDetail(wp)}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{wp.name}</CardTitle>
                    <CardDescription className="font-mono">{wp.code}</CardDescription>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem className="gap-2" onClick={(e) => { e.stopPropagation(); handleViewDetail(wp); }}>
                      <Eye className="h-4 w-4" />
                      查看详情
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <Edit className="h-4 w-4" />
                      编辑
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <History className="h-4 w-4" />
                      版本历史
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <Copy className="h-4 w-4" />
                      复制新版本
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {wp.status === "frozen" ? (
                      <DropdownMenuItem className="gap-2 text-warning">
                        <Unlock className="h-4 w-4" />
                        解冻
                      </DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem className="gap-2 text-warning">
                        <Lock className="h-4 w-4" />
                        冻结
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="gap-2 text-destructive">
                      <Archive className="h-4 w-4" />
                      废止
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{wp.description}</p>
              
              <div className="flex items-center gap-4 text-sm">
                <Badge variant="outline" className={statusConfig[wp.status].className}>
                  {statusConfig[wp.status].label}
                </Badge>
                <Badge variant="secondary">{wp.version}</Badge>
                <span className="text-muted-foreground">关联 {wp.linkedProducts} 个产品</span>
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                <span>{wp.ownerDept} · {wp.owner}</span>
                <span>更新于 {wp.lastUpdated}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {selectedWhitepaper?.name}
            </DialogTitle>
            <DialogDescription className="font-mono">
              {selectedWhitepaper?.code} - {selectedWhitepaper?.version}
            </DialogDescription>
          </DialogHeader>
          
          {selectedWhitepaper && (
            <Tabs defaultValue="overview" className="flex-1 overflow-hidden">
              <TabsList>
                <TabsTrigger value="overview">概览</TabsTrigger>
                <TabsTrigger value="versions">版本历史</TabsTrigger>
                <TabsTrigger value="links">关联产品</TabsTrigger>
              </TabsList>
              
              <ScrollArea className="flex-1 mt-4">
                <TabsContent value="overview" className="space-y-4">
                  <Card>
                    <CardContent className="pt-4 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">状态</Label>
                          <div className="mt-1">
                            <Badge variant="outline" className={statusConfig[selectedWhitepaper.status].className}>
                              {statusConfig[selectedWhitepaper.status].label}
                            </Badge>
                          </div>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">归属部门</Label>
                          <p className="mt-1 font-medium">{selectedWhitepaper.ownerDept}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">负责人</Label>
                          <p className="mt-1 font-medium">{selectedWhitepaper.owner}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">关联产品数</Label>
                          <p className="mt-1 font-medium">{selectedWhitepaper.linkedProducts} 个</p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">描述</Label>
                        <p className="mt-1">{selectedWhitepaper.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="versions">
                  <div className="space-y-3">
                    {selectedWhitepaper.versions.map((v, index) => (
                      <Card key={v.version}>
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-bold">{v.version}</span>
                                {index === 0 && (
                                  <Badge className="bg-success/10 text-success">
                                    <CheckCircle className="mr-1 h-3 w-3" />
                                    当前版本
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{v.changes}</p>
                              <p className="text-xs text-muted-foreground">
                                {v.date} · {v.author}
                              </p>
                            </div>
                            <Button variant="outline" size="sm">
                              查看
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="links">
                  <Card>
                    <CardContent className="pt-4">
                      {selectedWhitepaper.linkedProducts > 0 ? (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                            <span className="font-mono text-sm">PC-CN-DE-SEA-LCL-DOOR</span>
                            <Badge variant="outline">生效中</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                            <span className="font-mono text-sm">PC-CN-FR-SEA-LCL-WH</span>
                            <Badge variant="outline">生效中</Badge>
                          </div>
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-4">暂无关联产品</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>新建产品白皮书</DialogTitle>
            <DialogDescription>
              创建产品白皮书是定义新产品的第一步
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>白皮书编码</Label>
                <Input placeholder="如：WP-EU-SEA-LCL-DDP" />
              </div>
              <div className="space-y-2">
                <Label>版本号</Label>
                <Input value="V1.0" disabled />
              </div>
            </div>
            <div className="space-y-2">
              <Label>白皮书名称</Label>
              <Input placeholder="如：欧洲海运拼箱双清包税产品白皮书" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>归属部门</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="选择部门" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="b2b">B2B产品中心</SelectItem>
                    <SelectItem value="b2c">B2C产品中心</SelectItem>
                    <SelectItem value="proc">商务部</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>负责人</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="选择负责人" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="zhang">张经理</SelectItem>
                    <SelectItem value="li">李经理</SelectItem>
                    <SelectItem value="wang">王经理</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>描述</Label>
              <Textarea placeholder="简要描述该产品白皮书的定义范围..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>取消</Button>
            <Button onClick={() => setCreateDialogOpen(false)}>创建草稿</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
