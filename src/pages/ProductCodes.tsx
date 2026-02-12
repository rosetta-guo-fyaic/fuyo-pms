import { useState } from "react";
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2,
  Copy,
  Link2,
  Wand2,
  Ship,
  Plane,
  Train,
  Truck,
  CheckCircle2,
  Clock,
  AlertTriangle,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  TRANSPORT_MODES, 
  LOAD_TYPES, 
  INCOTERMS, 
  SERVICE_LEVELS, 
  REGIONS 
} from "@/lib/constants";

interface ProductCode {
  id: string;
  systemCode: string;
  marketingName: string;
  whitepaperRef: string;
  transportMode: "SEA" | "AIR" | "RAIL" | "TRUCK";
  incoterms: string;
  loadForm: string;
  status: "active" | "draft" | "deprecated";
  linkedPoolKeys: number;
  linkedOrders: number;
  owner: string;
  createdAt: string;
}

const productCodes: ProductCode[] = [
  {
    id: "1",
    systemCode: "TR-CN-DE-LCL-SEA-DDP-STD",
    marketingName: "德国海派标准 · 双清包税",
    whitepaperRef: "WP-EU-SEA-LCL-DDP",
    transportMode: "SEA",
    incoterms: "DDP",
    loadForm: "LCL",
    status: "active",
    linkedPoolKeys: 3,
    linkedOrders: 156,
    owner: "张经理",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    systemCode: "TR-CN-US-FCL-SEA-DDU-STD",
    marketingName: "美国海运整柜 · DDU到港",
    whitepaperRef: "WP-NA-SEA-FCL-DDU",
    transportMode: "SEA",
    incoterms: "DDU",
    loadForm: "FCL",
    status: "active",
    linkedPoolKeys: 2,
    linkedOrders: 89,
    owner: "李经理",
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    systemCode: "TR-CN-FR-LCL-SEA-DDP-EXP",
    marketingName: "法国海派快速 · 双清包税",
    whitepaperRef: "WP-EU-SEA-LCL-DDP",
    transportMode: "Sea",
    incoterms: "DDP",
    loadForm: "LCL",
    status: "active",
    linkedPoolKeys: 2,
    linkedOrders: 78,
    owner: "张经理",
    createdAt: "2024-01-08",
  },
  {
    id: "4",
    systemCode: "TR-CN-EU-FCL-RAIL-DDP-ECO",
    marketingName: "中欧班列整柜 · 经济型",
    whitepaperRef: "WP-EU-RAIL-FCL-DDP",
    transportMode: "RAIL",
    incoterms: "DDP",
    loadForm: "FCL",
    status: "draft",
    linkedPoolKeys: 0,
    linkedOrders: 0,
    owner: "王经理",
    createdAt: "2024-01-25",
  },
  {
    id: "5",
    systemCode: "TR-CN-UK-PKG-AIR-DDP-EXP",
    marketingName: "英国空运小包 · 特快",
    whitepaperRef: "WP-EU-AIR-STD",
    transportMode: "AIR",
    incoterms: "DDP",
    loadForm: "PKG",
    status: "deprecated",
    linkedPoolKeys: 1,
    linkedOrders: 234,
    owner: "赵经理",
    createdAt: "2023-08-01",
  },
];

const statusConfig = {
  active: { label: "生效中", className: "bg-success/10 text-success", icon: CheckCircle2 },
  draft: { label: "草稿", className: "bg-muted text-muted-foreground", icon: Clock },
  deprecated: { label: "已废止", className: "bg-destructive/10 text-destructive", icon: AlertTriangle },
};

const transportIcons = {
  SEA: Ship,
  AIR: Plane,
  RAIL: Train,
  TRUCK: Truck,
};

export default function ProductCodes() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [generatorOpen, setGeneratorOpen] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState<ProductCode | null>(null);

  const handleViewDetail = (code: ProductCode) => {
    setSelectedCode(code);
    setDetailDialogOpen(true);
  };

  const filteredCodes = productCodes.filter((pc) => {
    const matchesSearch =
      pc.systemCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pc.marketingName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || pc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Code Generator Logic
  const [genOrigin, setGenOrigin] = useState("CN");
  const [genDest, setGenDest] = useState("");
  const [genMode, setGenMode] = useState("");
  const [genLoad, setGenLoad] = useState("");
  const [genInco, setGenInco] = useState("");
  const [genLevel, setGenLevel] = useState("");

  const generateCode = () => {
    if (genDest && genMode && genLoad && genInco && genLevel) {
      const code = `TR-${genOrigin}-${genDest}-${genLoad}-${genMode}-${genInco}-${genLevel}`;
      setGeneratedCode(code);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">ProductCode管理</h1>
          <p className="page-description">
            管理销售产品代码 (SKU)，ProductCode是白皮书在系统中的唯一身份证
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => setGeneratorOpen(true)}>
            <Wand2 className="h-4 w-4" />
            编码生成器
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            新建ProductCode
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">总ProductCode</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">86</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">生效中</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">72</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">草稿</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-muted-foreground">8</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">本月订单</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">1,248</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">关联PoolKey</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-4">156</div>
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
                placeholder="搜索系统编码或营销名称..."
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
                <SelectItem value="deprecated">已废止</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[280px]">系统编码 (System ID)</TableHead>
                <TableHead>营销名称 (Marketing Name)</TableHead>
                <TableHead>运输方式</TableHead>
                <TableHead>白皮书引用</TableHead>
                <TableHead>关联数据</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCodes.map((pc) => {
                const TransportIcon = transportIcons[pc.transportMode];
                const StatusIcon = statusConfig[pc.status].icon;
                return (
                  <TableRow key={pc.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <TransportIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="font-mono text-sm">{pc.systemCode}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{pc.marketingName}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{pc.transportMode}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-xs">
                        <Link2 className="mr-1 h-3 w-3" />
                        {pc.whitepaperRef}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <span>{pc.linkedPoolKeys} PoolKey</span>
                        <span>·</span>
                        <span>{pc.linkedOrders} 订单</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusConfig[pc.status].className}>
                        <StatusIcon className="mr-1 h-3 w-3" />
                        {statusConfig[pc.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell>{pc.owner}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2" onClick={() => handleViewDetail(pc)}>
                            <Eye className="h-4 w-4" />
                            查看详情
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Edit className="h-4 w-4" />
                            编辑
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Copy className="h-4 w-4" />
                            复制
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="h-4 w-4" />
                            删除
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-5xl w-full h-[85vh] overflow-hidden flex flex-col p-0">
          <div className="px-6 py-4 border-b">
             <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  {selectedCode?.marketingName}
                </DialogTitle>
                <DialogDescription className="font-mono flex items-center gap-2">
                   <span>{selectedCode?.systemCode}</span>
                   {selectedCode && (
                     <Badge variant="outline" className={statusConfig[selectedCode.status].className}>
                       {statusConfig[selectedCode.status].label}
                     </Badge>
                   )}
                </DialogDescription>
             </DialogHeader>
          </div>
          
          {selectedCode && (
            <Tabs defaultValue="overview" className="flex-1 overflow-hidden flex flex-col">
              <div className="px-6 pt-2">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="overview">概览</TabsTrigger>
                  <TabsTrigger value="parameters">详细参数</TabsTrigger>
                  <TabsTrigger value="relations">关联信息</TabsTrigger>
                </TabsList>
              </div>
              
              <ScrollArea className="flex-1 w-full">
                <div className="p-6">
                  <TabsContent value="overview" className="space-y-4 m-0">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">基本信息</CardTitle>
                      </CardHeader>
                      <CardContent className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">状态</Label>
                          <div className="mt-1 flex items-center gap-2">
                             <Badge variant="outline" className={statusConfig[selectedCode.status].className}>
                                {statusConfig[selectedCode.status].label}
                             </Badge>
                          </div>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">负责人</Label>
                          <p className="mt-1 font-medium">{selectedCode.owner}</p>
                        </div>
                         <div>
                          <Label className="text-muted-foreground">创建时间</Label>
                          <p className="mt-1 font-medium">{selectedCode.createdAt}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="parameters" className="space-y-4 m-0">
                    <Card>
                      <CardHeader>
                         <CardTitle className="text-base">运输配置</CardTitle>
                      </CardHeader>
                      <CardContent className="grid grid-cols-2 gap-4">
                        <div>
                           <Label className="text-muted-foreground">运输方式</Label>
                           <div className="mt-1 flex items-center gap-2">
                              <Badge variant="secondary">{selectedCode.transportMode}</Badge>
                           </div>
                        </div>
                        <div>
                           <Label className="text-muted-foreground">贸易条款</Label>
                           <p className="mt-1 font-medium">{selectedCode.incoterms}</p>
                        </div>
                        <div>
                           <Label className="text-muted-foreground">装载形态</Label>
                           <p className="mt-1 font-medium">{selectedCode.loadForm}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="relations" className="space-y-4 m-0">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">关联引用</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-muted-foreground">白皮书引用</Label>
                          <div className="mt-1 flex items-center gap-2 p-2 border rounded-md bg-muted/30">
                            <Link2 className="h-4 w-4 text-primary" />
                            <span className="font-mono">{selectedCode.whitepaperRef}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="p-4 border rounded-md text-center">
                              <div className="text-2xl font-bold">{selectedCode.linkedPoolKeys}</div>
                              <div className="text-sm text-muted-foreground">关联 PoolKeys</div>
                           </div>
                           <div className="p-4 border rounded-md text-center">
                              <div className="text-2xl font-bold">{selectedCode.linkedOrders}</div>
                              <div className="text-sm text-muted-foreground">关联订单</div>
                           </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </div>
              </ScrollArea>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>

      {/* Code Generator Dialog */}
      <Dialog open={generatorOpen} onOpenChange={setGeneratorOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5" />
              ProductCode生成器
            </DialogTitle>
            <DialogDescription>
              按照编码规则自动生成系统标准ProductCode
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="p-3 bg-muted/50 rounded-lg text-sm">
              <p className="font-medium mb-1">编码规则</p>
              <code className="text-accent">TR-{`{起运}`}-{`{目的}`}-{`{装载}`}-{`{干线}`}-{`{条款}`}-{`{等级}`}</code>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>起运地 (Origin)</Label>
                <Select value={genOrigin} onValueChange={setGenOrigin}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CN">CN (中国)</SelectItem>
                    {/* 可以根据需要扩展更多起运地 */}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>目的地 (Destination)</Label>
                <Select value={genDest} onValueChange={(v) => { setGenDest(v); generateCode(); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择" />
                  </SelectTrigger>
                  <SelectContent>
                    {/* 这里暂时保留一些常用国家代码，实际项目中可能需要国家列表常量 */}
                    <SelectItem value="DE">DE (德国)</SelectItem>
                    <SelectItem value="FR">FR (法国)</SelectItem>
                    <SelectItem value="UK">UK (英国)</SelectItem>
                    <SelectItem value="US">US (美国)</SelectItem>
                    <SelectItem value="NL">NL (荷兰)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>运输方式 (Mode)</Label>
                <Select value={genMode} onValueChange={(v) => { setGenMode(v); generateCode(); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择" />
                  </SelectTrigger>
                  <SelectContent>
                    {TRANSPORT_MODES.map((mode) => (
                      <SelectItem key={mode.code} value={mode.code}>
                        {mode.code} ({mode.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>装载形态 (Load)</Label>
                <Select value={genLoad} onValueChange={(v) => { setGenLoad(v); generateCode(); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOAD_TYPES.map((type) => (
                      <SelectItem key={type.code} value={type.code}>
                        {type.code} ({type.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>贸易条款 (Incoterms)</Label>
                <Select value={genInco} onValueChange={(v) => { setGenInco(v); generateCode(); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择" />
                  </SelectTrigger>
                  <SelectContent>
                    {INCOTERMS.map((term) => (
                      <SelectItem key={term.code} value={term.code}>
                        {term.code} ({term.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>服务等级 (Level)</Label>
                <Select value={genLevel} onValueChange={(v) => { setGenLevel(v); generateCode(); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_LEVELS.map((level) => (
                      <SelectItem key={level.code} value={level.code}>
                        {level.code} ({level.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>生成的编码</Label>
              <div className={cn(
                "p-4 rounded-lg border-2 border-dashed text-center",
                generatedCode ? "border-accent bg-accent/5" : "border-muted"
              )}>
                {generatedCode ? (
                  <code className="text-lg font-bold text-accent">{generatedCode}</code>
                ) : (
                  <span className="text-muted-foreground">请选择所有参数以生成编码</span>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setGeneratorOpen(false)}>取消</Button>
            <Button disabled={!generatedCode} onClick={() => setGeneratorOpen(false)}>
              使用此编码创建产品
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
