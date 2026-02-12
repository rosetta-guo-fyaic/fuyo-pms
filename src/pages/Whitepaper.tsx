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
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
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

import { 
  Whitepaper, 
  WhitepaperStructure, 
  whitepapers as initialWhitepapers, 
  defaultContent 
} from "@/lib/productData";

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
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingWhitepaper, setEditingWhitepaper] = useState<Whitepaper | null>(null);
  const [whitepapers, setWhitepapers] = useState<Whitepaper[]>(initialWhitepapers);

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

  const handleEdit = (wp: Whitepaper) => {
    setEditingWhitepaper(wp);
    setEditDialogOpen(true);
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
                    <DropdownMenuItem className="gap-2" onClick={(e) => { e.stopPropagation(); handleEdit(wp); }}>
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
              
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <Badge variant="outline" className={statusConfig[wp.status].className}>
                  {statusConfig[wp.status].label}
                </Badge>
                <Badge variant="secondary">{wp.version}</Badge>
                
                {wp.content && (
                  <>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {wp.content.productPositioning.transportMode}
                    </Badge>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                      {wp.content.productPositioning.assemblyMode}
                    </Badge>
                  </>
                )}
              </div>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                <span>关联 {wp.linkedProducts} 个产品</span>
                <span>{wp.lastUpdated}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-5xl w-full h-[85vh] overflow-hidden flex flex-col p-0">
          <div className="px-6 py-4 border-b">
             <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {selectedWhitepaper?.name}
                </DialogTitle>
                <DialogDescription className="font-mono">
                  {selectedWhitepaper?.code} - {selectedWhitepaper?.version}
                </DialogDescription>
             </DialogHeader>
          </div>
          
          {selectedWhitepaper && (
            <Tabs key={selectedWhitepaper.id} defaultValue="content" className="flex-1 overflow-hidden flex flex-col">
              <div className="px-6 pt-2">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="content">正文</TabsTrigger>
                  <TabsTrigger value="overview">概览</TabsTrigger>
                  <TabsTrigger value="versions">版本历史</TabsTrigger>
                  <TabsTrigger value="links">关联产品</TabsTrigger>
                </TabsList>
              </div>
              
              <ScrollArea className="flex-1 w-full">
                <div className="p-6">
                <TabsContent value="overview" className="space-y-4 m-0">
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
                
                <TabsContent value="content" className="space-y-4 pb-6 m-0">
                  {!selectedWhitepaper.content ? (
                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                      <p>暂无详细内容</p>
                      <Button variant="link" onClick={() => {
                        setDetailDialogOpen(false);
                        handleEdit(selectedWhitepaper);
                      }}>
                        点击编辑补充信息
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">产品定位</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">服务类别：</span>
                              {selectedWhitepaper.content.productPositioning.serviceCategory}
                            </div>
                            <div>
                              <span className="text-muted-foreground">适用客群：</span>
                              {selectedWhitepaper.content.productPositioning.customerSegment}
                            </div>
                            <div>
                              <span className="text-muted-foreground">适用货品：</span>
                              {selectedWhitepaper.content.productPositioning.goodsType}
                            </div>
                            <div>
                              <span className="text-muted-foreground">运输方式：</span>
                              {selectedWhitepaper.content.productPositioning.transportMode}
                            </div>
                            <div>
                              <span className="text-muted-foreground">拼装方式：</span>
                              {selectedWhitepaper.content.productPositioning.assemblyMode}
                            </div>
                            <div>
                              <span className="text-muted-foreground">交付方式：</span>
                              {selectedWhitepaper.content.productPositioning.deliveryMode}
                            </div>
                            <div>
                              <span className="text-muted-foreground">清关方式：</span>
                              {selectedWhitepaper.content.productPositioning.customsClearance}
                            </div>
                            <div className="col-span-2 border-t pt-2 mt-2">
                              <div className="font-medium mb-1">服务范围</div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <span className="text-muted-foreground">起运地：</span>
                                  {selectedWhitepaper.content.productPositioning.serviceScope.origin}
                                </div>
                                <div>
                                  <span className="text-muted-foreground">目的地：</span>
                                  {selectedWhitepaper.content.productPositioning.serviceScope.destination}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">计费规则</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">计费单位：</span>
                              {selectedWhitepaper.content.billingRules.unit}
                            </div>
                            <div>
                              <span className="text-muted-foreground">材积标准：</span>
                              {selectedWhitepaper.content.billingRules.standard}
                            </div>
                            <div>
                              <span className="text-muted-foreground">体积系数：</span>
                              {selectedWhitepaper.content.billingRules.volumetricWeight}
                            </div>
                            <div>
                              <span className="text-muted-foreground">最低收费：</span>
                              {selectedWhitepaper.content.billingRules.minCharge}
                            </div>
                            <div className="col-span-2">
                              <span className="text-muted-foreground">费用结构：</span>
                              <div className="mt-1 pl-2 border-l-2 text-muted-foreground text-xs space-y-1">
                                <div>基础：{selectedWhitepaper.content.billingRules.feeStructure.basic}</div>
                                <div>附加：{selectedWhitepaper.content.billingRules.feeStructure.surcharges}</div>
                                <div>异常：{selectedWhitepaper.content.billingRules.feeStructure.abnormal}</div>
                                <div>税费：{selectedWhitepaper.content.billingRules.feeStructure.tax}</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">服务承诺 (SLA)</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">考核指标：</span>
                              {selectedWhitepaper.content.serviceCommitment.keyMetrics}
                            </div>
                            <div>
                              <span className="text-muted-foreground">时效标准：</span>
                              {selectedWhitepaper.content.serviceCommitment.standard}
                            </div>
                            <div>
                              <span className="text-muted-foreground">赔付标准：</span>
                              {selectedWhitepaper.content.serviceCommitment.penalty}
                            </div>
                            <div>
                              <span className="text-muted-foreground">免责条款：</span>
                              {selectedWhitepaper.content.serviceCommitment.exemption}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">其他信息</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3 text-sm">
                            <div>
                              <div className="font-medium mb-1">禁运物品</div>
                              <p className="text-muted-foreground">{selectedWhitepaper.content.exclusions}</p>
                            </div>
                            <div>
                              <div className="font-medium mb-1">客商协同</div>
                              <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                                <div>交货：{selectedWhitepaper.content.customerCollaboration.cargoDelivery}</div>
                                <div>单证：{selectedWhitepaper.content.customerCollaboration.docDelivery}</div>
                                <div>操作：{selectedWhitepaper.content.customerCollaboration.operation}</div>
                                <div>异常：{selectedWhitepaper.content.customerCollaboration.exceptionHandling}</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="versions" className="m-0">
                  <div className="space-y-4">
                    {selectedWhitepaper.versions.map((version, index) => (
                      <div key={index} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                        <div className="flex-none w-24 pt-1">
                          <Badge variant="outline">{version.version}</Badge>
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{version.changes}</span>
                            <span className="text-sm text-muted-foreground">{version.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{version.author}</span>
                            <span>•</span>
                            <span className={statusConfig[version.status as keyof typeof statusConfig]?.className || ""}>
                              {statusConfig[version.status as keyof typeof statusConfig]?.label || version.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="links" className="m-0">
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <p>暂无关联的具体产品配置</p>
                  </div>
                </TabsContent>
                </div>
              </ScrollArea>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
